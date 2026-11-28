# 02 · 核心业务流程说明

> 本章按数据流转顺序拆解系统已经实现的 **7 条核心业务流程**。每条流程均先阐述业务逻辑与功能规则，如需了解接口路径、数据表及源码实现，可展开对应的 **「技术规格」** 面板或切换至顶栏 **「技术详解」** 视图。

---

## 1. 账号注册、设备绑定与外部采集接入

系统针对居家老人操作门槛高、社区批量建档需求大的特点，提供三种终端接入方式及一套面向合作方的自动开户协议：

1. **扫码注册**：运营人员在管理端生成一次性专属二维码或社区活动通用二维码。老人或家属使用老人端扫描二维码并填写 11 位手机号，即可完成账号注册与社区归属绑定。
2. **手机号免密登录**：若老人手机号已由管理员提前录入，或已通过社区采集接口建档，老人在安卓端输入该手机号即可直接登录并同步名下健康档案。
3. **6 位数字配对码绑定**：管理端或家属端可为指定老人生成 6 位数字配对码（如示例码 `888666`），用于快速关联老人端设备或绑定新的家庭监护成员。
4. **外部社区采集自动开户**：合作医疗团队或社区采集小程序持有管理员签发的 `X-Partner-Key` 密钥后，上报入户采集数据时只需提供老人手机号。后台会自动判重，若账号不存在则自动开通老人账号并创建脱敏档案，避免重复建档。

<TechDetail title="账号分库结构、二维码凭据与外部采集接口" :tags="['accounts.sqlite', 'qr_registration_tokens', 'HMAC-SHA256', 'X-Partner-Key']">

- **独立账号库 (`backend/src/db/accounts-schema.sql`)**：账号管理独立存储于 `accounts.sqlite`（包含 `accounts`、`qr_registration_tokens`、`account_login_logs` 三张表）。手机号通过 **HMAC-SHA256 哈希 (`phone_hash`)** 作为唯一检索键，原号码采用 AES-256-GCM 密文存储并生成掩码。
- **二维码凭据控制**：`qr_registration_tokens` 支持设置最大使用次数 `max_uses`（单次码或活动多次码）、失效时间 `expires_at` 及随时吊销标记 `revoked_at`。
- **外部采集接口**：`POST /api/v1/external/elder-intake`（Header 传 `X-Partner-Key: rmg_ext_...`，数据库仅存 SHA-256 摘要 `api_key_hash`），除 `phone` 必填外，其余病史、习惯、手测体征与自定义键值均可选。
- **终端鉴权接口**：`POST /api/v1/auth/elder-pair`、`POST /api/v1/accounts/qr-register`、`POST /api/v1/accounts/phone-login`。

</TechDetail>

---

## 2. AI 每日护理计划生成与医嘱校验机制

<ArchDiagram
  name="ai-plan-pipeline"
  caption="图 2：AI 每日护理计划的五维输入聚合、医嘱校验与多端同步流程"
/>

每日计划生成（支持定时或人工触发重算）严格遵循“数据脱敏—模型规划—规则校验—语音格式化”四步流程：

1. **五维上下文聚合**：系统采集老人的去标识档案、长期医嘱、近 24 小时 IoT 体征、当前城市天气与室内设备状态，剔除真实姓名、电话与地址后输入模型。
2. **场景化日程调整**：模型依据天气与体征趋势调整运动、饮水与复测安排（例如雨雪或重度雾霾天取消户外运动，血压偏高时增加午后静坐复测），并自动避开 21:30 至次日 06:30 的休息时段。
3. **长期医嘱零遗漏校验**：为防止大模型遗漏或擅自修改用药时间，后台代码在模型输出后，会拿正式长期医嘱表逐条核对。如发现缺失项，程序自动补全标准用药提醒；**AI 无权修改长期医嘱表**。
4. **人工锁定项保护**：家属或管理员手工新增的提醒默认标记为“锁定状态”。当日后续重新生成 AI 计划时，已锁定的提醒与已完成打卡的记录均会被完整保留，不被覆盖。
5. **播报文本清洗**：输出给老人的 `spokenText` 会过滤 `*`、`#`、`-` 等排版符号，确保语音合成引擎朗读自然流畅。

<TechDetail title="计划生成服务与医嘱兜底逻辑" :tags="['plans/service.ts', 'is_locked', 'stripMarkdownForTts', 'AI_CARE_PLAN_SYSTEM_PROMPT']">

- 核心服务位于 `backend/src/modules/plans/service.ts`（`generateDailyCarePlan`）：
  1. 通过 `buildSanitizedAiContext` 构造脱敏上下文；
  2. 调用 `ctx.aiProvider.generateCarePlan`（支持 `mock` 与 `openai_compat` 模式）；
  3. 遍历 `context.medications` 的每个 `scheduleTimes`，若模型返回中缺少对应的 `medicationId + timeHHmm`，自动追加标准服药提醒；
  4. 执行 `DELETE FROM reminders WHERE plan_id = ? AND is_locked = 0 AND status != 'completed'`，保障手工提醒（`POST /api/v1/elders/:id/reminders` 默认 `isLocked: true`）与已完成项不被覆写；
  5. 调用 `AiPrivacySanitizer.stripMarkdownForTts()` 处理全部播报文案，并通过 WebSocket 广播 `plan.updated`。

</TechDetail>

---

## 3. 定时提醒调度、离线打卡同步与超时告警

提醒下发后，系统通过双端协同与超时升级机制保证事件闭环：

1. **双通道准时触发**：后台调度器每隔 15 秒扫描到期提醒并通过 WebSocket 下发；同时，老人端应用已预先将当日计划同步注册至 Android 系统级精确闹钟，即使发生临时断网，手机仍能准时亮屏播报。
2. **离线操作防丢失**：当老人在锁屏界面点击 **「我已完成」** 或 **「10 分钟后再提醒我」** 时，操作优先写入手机原生离线队列，在恢复网络或回到应用前台时自动同步至服务端，避免因网络波动造成重复提醒或误报漏服。
3. **宽限期超时升级告警**：每条提醒设有宽限期（默认 15 分钟）。超过宽限期仍未收到确认时，系统自动将该提醒标记为「超时未确认」并生成异常告警。其中，**用药类提醒超时将直接定级为最高危急（critical）告警**，通知家属与管理员及时电话核实。

<TechDetail title="调度器状态机与端侧离线动作队列" :tags="['reminder-cron.ts', 'AlarmStore.kt', 'POST /reminders/:id/ack', 'alerts']">

- **后台调度器 (`backend/src/scheduler/reminder-cron.ts`)**：按 `SCHEDULER_INTERVAL_MS`（默认 `15000ms`）运行 `runSchedulerTick`：
  - 将到期的 `pending` 或 `snoozed` 记录流转为 `triggered`，向老人、绑定家属及管理员广播 `reminder.trigger` 与 `reminder.updated`；
  - 对超过 `baseTime + grace_minutes` 仍未确认的 `triggered` 记录流转为 `missed`，写入 `alerts` 表（`alert_type = 'reminder_missed'`，`category === 'medication'` 时 `severity = 'critical'`，其余为 `warning'`）并广播 `alert.created`。
- **端侧离线队列 (`AlarmStore.kt` & `ElderHomeController.syncNativePendingActions`)**：锁屏页面操作先持久化至原生 `SharedPreferences`，应用恢复前台时按序调用 `/api/v1/reminders/:id/ack` 或 `/snooze`。

</TechDetail>

---

## 4. 多轮语音陪伴与对话画像采集流程

老人端语音陪伴功能将自然语言对话与业务意图执行相结合，在交互中识别 4 类明确意图并支持后台画像补充：

- **提醒打卡 (`ack_reminder`)**：识别老人表达“早上的药吃完了”等语义，自动匹配当前待办提醒并完成状态确认。
- **紧急症状识别 (`emergency_symptom`)**：识别“胸痛、胸闷、心慌、剧烈头晕、呼吸困难、摔倒”等关键词，即时切换为紧急安抚状态，引导联系家属或拨打 120，并在后台创建红色急症告警。
- **智能家居控制 (`smarthome_control`)**：解析开关灯、调节空调温度、开关窗帘或门锁操作请求，随后进入分级安全护栏校验。
- **日常陪伴与无感信息采集 (`general_companion` + `collectedProfileInfo`)**：在普通闲聊过程中，若老人主动提及作息规律、饮食偏好、运动习惯或自测血糖血压等新信息，模型会将其提取为结构化补充建议，存入待审核列表。管理员或家属核对后可一键合并进正式档案，无需强迫老人填写表单。

<TechDetail title="双对话路由与 AI 采集信息审核接口" :tags="['RoutingChatService', 'voice/routes.ts', 'ai_collected_infos', '4类意图']">

- **双对话路由 (`rmguardtest/lib/core/chat_service.dart`)**：
  - `BackendChatService`（项目后台模式）：调用 `POST /api/v1/voice/chat`，自动串联隐私脱敏、提醒打卡、告警落库、家居控制与对话历史持久化；
  - `DirectOpenAiChatService`（直连大模型模式）：支持填写 OpenAI 兼容接口直接测试，端侧本地执行 JSON 解析、急症关键词正则兜底与智能家居本地护栏，并在连接后台后同步采集信息。
- **无感采集审核流**：提取内容写入 `ai_collected_infos`（初始状态 `auto_saved`），管理员或家属可调用 `POST /api/v1/elders/:id/ai-collected-info/:infoId/merge` 合并作息、慢病与过敏史；若提及用药变化，仅作为人工核对建议返回，绝不自动篡改 `medications` 表。

</TechDetail>

---

## 5. 智能家居分级安全护栏机制

针对老年群体语音误识别或误操作风险，系统对全部智能家居控制指令实施三级安全校验：

| 风险等级 | 涉及设备与指令 | 系统执行策略 | 适用场景说明 |
| :--- | :--- | :--- | :--- |
| **低风险** | 室内照明开关、窗帘开合 | 直接执行并返回语音反馈 | 满足日常起居便利性，降低夜间起身摸黑风险 |
| **中风险** | 空调温度设定 | **强制将设定温度限幅在 `20°C – 28°C` 区间内**；若语音要求过低或过高（如 16°C），自动修正为边界值并说明原因 | 防止设定极寒或极热温度诱发老人受凉、中暑或心血管波动 |
| **高风险** | 入户门锁解锁、大功率取暖器、燃气阀门 | **禁止单句语音直接执行**；首次请求返回待确认状态，必须在界面点击确认按钮或二次口头确认后才放行 | 防止电视音频、旁人交谈或语音识别偏差导致门锁误开等安全隐患 |

<TechDetail title="安全护栏规则与执行审计" :tags="['guardrails.ts', 'smarthome_action_logs', 'Home Assistant 协议']">

- 护栏逻辑位于 `backend/src/providers/smarthome/guardrails.ts`（常量 `ELDER_AC_MIN_TEMP = 20`、`ELDER_AC_MAX_TEMP = 28`）。
- 每次调用结果（`executed`、`clamped`、`requires_confirmation`、`denied`、`failed`）均记录至 `smarthome_action_logs` 审计表，并通过 WebSocket 广播 `smarthome.updated`。
- 控制协议直接采用 Home Assistant 的 `domain / entity_id / service / params` 结构，默认运行 Mock 模拟环境，配置 `SMARTHOME_PROVIDER=home_assistant` 即可对接真实家庭网关。

</TechDetail>

---

## 6. 插件化 IoT 数据接入、死信重放与个体化阈值

<ArchDiagram
  name="iot-pipeline"
  caption="图 3：多协议 IoT 报文解析、死信重放与个体化阈值评估流程"
/>

系统通过统一物模型与驱动注册机制，解决多品牌康养设备协议碎片化问题：

1. **五大内置驱动**：开箱支持 `generic_v1`（标准统一格式）、`omron_bp`（欧姆龙血压计，自动兼容将 `kPa` 单位换算为 `mmHg`）、`band_v1`（手环心率/血氧/步数/睡眠）、`fall_radar`（毫米波跌倒/滞留雷达）以及 `declarative_json`（配置化 JSON 路径映射驱动）。
2. **标准设备配置化上线**：对于采用常规 JSON 协议的新硬件，管理员可在网页管理端直接配置字段路径映射与换算倍率，无需修改后台代码即可完成接入。
3. **死信日志与一键重放**：当设备固件升级或字段命名异常导致解析失败时，原始报文会被完整保留在「死信日志」中。管理员修正映射规则后，可执行「一键重放」，补录未入库的监测数据。
4. **个体化阈值覆盖**：系统内置通用的临床参考阈值（如收缩压 ≥140 提示异常、≥160 提示危急），同时允许为每位老人单独配置差异化阈值，降低个体基础指标差异带来的误报率。

<TechDetail title="驱动注册表、默认阈值与接入接口" :tags="['DeviceDriverRegistry', 'ThresholdRuleEngine', 'iot_ingest_logs', 'declarative_json']">

- **驱动注册表 (`backend/src/providers/iot/registry.ts`)**：统一管理上述 5 类驱动，接入入口为 `POST /api/v1/iot/ingest/:driverKey`。
- **全球默认参考阈值 (`DEFAULT_THRESHOLDS`)**：
  - 血压：`warningSystolic=140, criticalSystolic=160, warningDiastolic=90, criticalDiastolic=100, criticalLowSystolic=85`
  - 心率：`warningHigh=100, criticalHigh=120, warningLow=55, criticalLow=45`
  - 血糖：`warningHigh=10.0, criticalHigh=13.9, warningLow=3.9, criticalLow=3.5`
  - 血氧：`warningLow=94, criticalLow=90`
  - 个体化覆盖配置存储于 `elder_metric_thresholds` 表。
- **管理接口**：`GET/POST /api/v1/iot/models`、`GET /api/v1/iot/ingest-logs`、`POST /api/v1/iot/ingest-logs/:logId/replay`。

</TechDetail>

---

## 7. 实时事件同步与系统模拟联调功能

为了方便业务演示、设备联调与极端天气测试，系统在服务端集成了全量实时事件广播与模拟测试台：

- **WebSocket 按域推送**：老人端打卡、新体征入库、异常告警产生、智能家居状态变更及对话采集事件，均按账号权限作用域实时推送至关联客户端。
- **IoT 与天气联调实验室**：管理员可在管理台一键模拟多种天气场景（晴朗、暴雨降温、寒潮、高温热浪、重度雾霾）与 IoT 异常事件（高血压、高心率、高血糖、雷达跌倒告警），或向指定老人端立即下发测试语音提醒，用于快速验证全链路联动效果。

<TechDetail title="WebSocket 事件枚举与模拟联调接口" :tags="['WsHub', 'WS /ws', '/admin/simulator']">

- **WebSocket 通道 (`WS /ws?token=<JWT>`)**：由 `backend/src/realtime/ws-hub.ts` 维护连接并分发 `plan.updated`、`reminder.trigger`、`reminder.updated`、`iot.reading`、`alert.created`、`alert.resolved`、`smarthome.updated`、`elder.info_collected`。
- **模拟联调接口 (`backend/src/modules/admin/routes.ts`)**：
  - `POST /api/v1/admin/simulator/weather`
  - `POST /api/v1/admin/simulator/iot`
  - `POST /api/v1/admin/simulator/trigger-reminder`

</TechDetail>

---

## 八、名词释义

| 专业名词 | 面向非技术读者的通俗解释 |
| :--- | :--- |
| **HMAC-SHA256 / SHA-256 摘要** | 一种单向加密指纹算法。系统把手机号或合作方密钥转换成固定长度的指纹进行比对检索，既能判断是不是同一人，又无法从指纹反推出原始号码。 |
| **死信日志与重放** | 当外部硬件传来的数据因格式变化而解析失败时，系统先把原始数据存入“待修补暂存区”（死信日志）；修好规则后再重新跑一遍（重放），保证历史体检数据不丢失。 |
| **宽限期（Grace Minutes）** | 提醒到达规定时间后允许老人延迟确认的缓冲时间（默认 15 分钟）。超过该时间仍未打卡，系统才会判定为“超时未确认”并触发告警。 |
| **安全钳位（Clamping）** | 在智能家居控制中，当用户指令超出安全范围时，系统自动将其修正到安全上限或下限（例如空调温度强制保持在 20°C–28°C 之间）。 |
| **JSON 路径映射** | 一套字段翻译配置表。无需程序员改代码，运营人员只需在后台填好“厂家数据的哪个字段对应系统的收缩压”，系统即可自动读取新品牌硬件的数据。 |
| **X-Partner-Key** | 分配给外部社区采集合作方的身份通行证，用于验证数据上报来源的合法性，管理员可随时在后台停用该凭证。 |
