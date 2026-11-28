# 04 · 核心技术机制

> 居家康养系统在实际运行环境中面临国产手机后台管控严格、医疗隐私合规要求高、硬件厂商协议分散及大模型输出不可控等挑战。本章系统阐述针对上述四类核心问题所构建的工程技术机制。

---

## 一、Android 锁屏与息屏四重语音唤醒机制

<ArchDiagram
  name="lockscreen-engine"
  caption="图 4：面向国产安卓定制系统的四重锁屏唤醒与音频兜底架构"
/>

### 工程背景
主流国产 Android 定制系统（如华为 HarmonyOS、小米 HyperOS、OPPO ColorOS、vivo OriginOS、荣耀 MagicOS）为了优化续航，会在息屏后限制普通应用的后台定时任务与网络唤醒，导致常规提醒无法在锁屏状态下及时发声。

### 四重保障实现机制
本系统在老人端通过 Android 原生 Kotlin 实现了独立于界面生命周期的锁屏唤醒引擎：

1. **第一重 · 系统级精确闹钟与重启自恢复**：调用 `AlarmManager.setAlarmClock(...)` 注册系统最高优先级闹钟（与手机自带闹钟同等调度权重），绕过 Doze 深度休眠限制；同时将闹钟参数持久化至本地存储，注册 `BOOT_COMPLETED` 广播接收器，在设备重启后自动重排全部未执行提醒。
2. **第二重 · CPU 唤醒锁与前台服务保活**：闹钟触发瞬间申请带有 90 秒超时保护的 `PARTIAL_WAKE_LOCK`，确保 CPU 在拉起 `VoiceReminderForegroundService`（声明为 `mediaPlayback` 类型前台服务）的过程中不被挂起。
3. **第三重 · 云端音色超时降级与闹钟音频通道**：若配置了云端高品质语音，后台在 4 秒超时窗口内拉取音频；一旦网络异常或超时，立即无缝降级为本地原生 `TextToSpeech` 引擎，并统一指定 `AudioAttributes.USAGE_ALARM` 与短暂音频焦点。即使设备处于媒体静音或无网状态，仍可通过扬声器清晰播报（间隔 8 秒重复提醒，最长 45 秒自动停止）。
4. **第四重 · 锁屏全屏亮屏界面与真机自检工具**：通过 `FullScreenIntent` 关联配置了 `setShowWhenLocked` 与 `setTurnScreenOn` 的原生界面，在息屏状态下自动点亮屏幕并展示超大确认按钮。同时，应用内集成「锁屏语音自检页」，支持一键检测 5 项系统权限状态及预约 15 秒锁屏实测（记录实际触发延迟毫秒数），并配套整理了五大主流国产 ROM 的真机交付配置核验表。

<TechDetail title="Kotlin 原生引擎核心类与国产 ROM 交付规范" :tags="['ReminderAlarmScheduler.kt', 'VoiceReminderForegroundService.kt', 'LockScreenReminderActivity.kt', 'BootCompletedReceiver.kt']">

- **原生代码路径 (`rmguardtest/android/app/src/main/kotlin/com/rmguard/elderly_app/`)**：
  - `alarm/ReminderAlarmScheduler.kt`：基于 `AlarmManager.setAlarmClock` 调度闹钟并同步写入 `AlarmStore`。
  - `alarm/BootCompletedReceiver.kt`：监听系统开机广播自动恢复待播闹钟。
  - `alarm/ReminderAlarmReceiver.kt`：触发时获取 90 秒 `PARTIAL_WAKE_LOCK` 并启动前台服务。
  - `service/VoiceReminderForegroundService.kt`：协调 `RemoteTtsSynthesizer`（4 秒超时降级）、`NativeAudioPlayer`、系统 `TextToSpeech(USAGE_ALARM)` 及 15 秒 `ScreenWakeLock`。
  - `ui/LockScreenReminderActivity.kt`：锁屏免解锁全屏展示「我已完成」与「10 分钟后再提醒我」。
- **真机验收手册 (`docs/android-lockscreen-verify.md`)**：明确列出了华为 HarmonyOS/EMUI、小米 HyperOS/MIUI（需开启后台弹出界面）、OPPO ColorOS、vivo OriginOS 及荣耀 MagicOS 的交付核验流程与记录表。

</TechDetail>

---

## 二、五层纵深老人隐私保护架构

<ArchDiagram
  name="privacy-layers"
  caption="图 5：覆盖存储隔离、字段加密、操作审计与语音即焚的五层隐私防护体系"
/>

为满足医疗康养数据的安全合规要求，消除个人隐私泄露与电话骚扰顾虑，后台在架构层面落实了五层防护：

1. **匿名化与库表逻辑隔离**：所有 IoT 监测记录、护理计划、提醒、告警与语音对话记录仅关联匿名编号（如 `eld_demo_001`）；真实姓名、手机号、住址及紧急联系人拆分至独立的隐私保护表，账号认证体系另设独立数据库文件。
2. **字段级 AES-256-GCM 认证加密 + 默认掩码**：隐私保护表内的敏感字段全部采用 AES-256-GCM 密文落盘，防止数据库文件被直接读取还原明文；常规列表查询接口默认仅返回掩码（如 `张*国`、`138****5678`）。
3. **强制操作审计与知情同意留痕**：任何查询明文隐私、导出档案、无感采集合并、死信重放及匿名化注销操作，均强制记录操作者身份、动作、目标及 IP 至审计日志表；建档必须签署知情同意版本并留痕，支持管理端一键匿名化擦除隐私数据。
4. **AI 外发隐私脱敏网关**：向第三方大模型或云端语音服务发送请求前，统一通过脱敏网关剥离真实姓名（仅保留去标识称呼）、联系方式与住址，并对用户语音转写文本中可能含有的 11 位手机号、18 位身份证号及长数字串自动替换为 `[已脱敏]`。
5. **语音音频最小留存原则**：语音识别接口接收的音频流仅在服务器内存缓冲区内完成转写后立即销毁，硬盘不持久化任何原始音频文件，仅保留脱敏后的对话文本摘要。

<TechDetail title="加解密工具、脱敏网关与合规接口" :tags="['AES-256-GCM', 'crypto.ts', 'ai-sanitizer.ts', 'audit_logs']">

- **加解密实现 (`backend/src/security/crypto.ts`)**：采用 Node.js 原生 `crypto` 提供的 AES-256-GCM 算法（12 字节随机 IV + AuthTag 校验），密文格式为 `v1:<iv>:<tag>:<cipher>`；手机号唯一检索采用 HMAC-SHA256 哈希。
- **外发脱敏网关 (`backend/src/security/ai-sanitizer.ts`)**：`AiPrivacySanitizer.sanitizeTranscript` 支持基于已知敏感词列表与多组正则规则的双重过滤。
- **核心合规接口**：`GET /api/v1/elders/:id/pii`（审计化明文读取）、`GET /api/v1/elders/:id/export`（合规档案导出）、`POST /api/v1/elders/:id/anonymize`（擦除 `elder_pii_vault` 完成匿名注销）。

</TechDetail>

---

## 三、插件化 IoT 驱动与死信容错机制

为应对居家医疗设备品牌多、通信格式不统一的问题，后台建立了标准化物模型与驱动插拔体系：

1. **核心业务与硬件解耦**：所有硬件上报均进入统一的驱动注册表，翻译为标准观测对象后再交由阈值引擎与看板消费，新增硬件不影响核心业务表和三端界面。
2. **配置化 JSON 接入**：符合标准 JSON 结构的第三方硬件，无需编写后端代码，管理员直接在管理端填写字段路径与倍率映射（采用 `declarative_json` 驱动）即可启用。
3. **死信日志与重放机制**：设备报文解析失败时自动进入死信日志表保留原始报文，修复映射配置或驱动规则后可一键重新解析入库，确保监测数据可追溯、不丢失。

<TechDetail title="IoT 驱动接口与扩展规范" :tags="['IotDeviceDriver', 'declarative.driver.ts', 'iot_device_models']">

- 驱动目录：`backend/src/providers/iot/drivers/`（包含 `generic.driver.ts`、`omron-bp.driver.ts`、`band.driver.ts`、`fall-radar.driver.ts`、`declarative.driver.ts`）。
- 如需接入带私有签名校验或二进制解包协议的定制硬件，仅需新增一个实现 `IotDeviceDriver` 接口的文件并在 `DeviceDriverRegistry` 注册，即可完成扩展。

</TechDetail>

---

## 四、面向适老医疗场景的 AI 工程约束机制

区别于直接调用通用聊天接口，系统针对医疗康养的高严谨性要求，对大模型施加了四重工程约束：

1. **结构化 JSON 契约**：系统内全部 4 套正式 AI 提示词均强制要求输出预定义的 JSON 结构，将对话回复、意图枚举、匹配任务 ID、智能家居指令及画像补充信息精确分离，便于前端渲染卡片与后端执行动作。
2. **医嘱红线不可篡改**：AI 在生成计划后须经由代码层核对长期医嘱，确保药名、剂量和频次无遗漏；对话中提及的用药变动信息也仅作为待人工核对建议记录，禁止模型直接改写医嘱表。
3. **不确定性显式标注**：在归纳社区入户采集的杂乱访谈文本时，提示词严格禁止模型猜测未提及的病史或药名，并将存在口音歧义或逻辑矛盾的内容显式归入 `uncertainties` 列表，交由人工复核。
4. **语音多引擎容灾**：老人端语音引擎同时集成讯飞、Azure、OpenAI 兼容接口及 Android 系统原生引擎，当主用云端服务异常时自动回退至本地离线引擎。

<TechDetail title="正式 AI 提示词资产与多语音引擎架构" :tags="['prompts.ts', 'app_config.dart', 'VoiceEngine', 'Azure / iFlytek / Cloud / System']">

- 提示词归档文档：`rmguard-backend/docs/ai-prompts.md`，涵盖 `AI_CARE_PLAN_SYSTEM_PROMPT`、`AI_VOICE_COMPANION_SYSTEM_PROMPT`、`AI_COLLECTOR_EXTRACTION_SYSTEM_PROMPT` 及端侧直连提示词 `AppConfig.defaultLlmSystemPrompt`。
- 端侧语音调度：`rmguardtest/lib/core/voice_engine.dart` 与 `lib/core/speech/` 统一抽象 `TtsProvider` 与 `AsrProvider`，保证异常状态下即时回退至 `SystemTtsProvider` / `SystemAsrProvider`。

</TechDetail>

---

## 五、名词释义

| 专业名词 | 面向非技术读者的通俗解释 |
| :--- | :--- |
| **Doze 休眠机制** | Android 系统自带的深度省电模式。当手机长时间静置黑屏时，系统会暂停普通应用的网络与后台定时任务，从而容易导致常规吃药提醒漏响。 |
| **WakeLock（唤醒锁）** | 向手机操作系统申请的临时权限，用于在闹钟触发后的几十秒内阻止 CPU 休眠或屏幕熄灭，保证语音提醒完整播报出来。 |
| **FullScreenIntent** | Android 系统提供的一种高优先级全屏通知机制，类似来电界面，允许在手机锁屏状态下直接弹出大按钮交互页面。 |
| **AES-256-GCM** | 目前国际通用的高强度银行与政企级对称加密算法，支持对敏感数据进行加密存储并校验内容是否遭到篡改。 |
| **ASR / TTS** | ASR 指“语音识别”（把人说的话转成文字）；TTS 指“语音合成”（把文字转成语音朗读出来）。 |
| **隐私脱敏网关** | 在系统把数据发往外部人工智能大模型之前设立的一道“过滤站”，自动把真实姓名、身份证号和手机号等个人隐私抹掉或替换掉。 |
