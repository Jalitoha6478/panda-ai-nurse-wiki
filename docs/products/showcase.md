<script setup>
const adminScreenshots = [
  {
    src: '/images/admin/02-dashboard.png',
    title: '01 · 运营总览仪表盘',
    badge: '实时监控',
    caption: '汇总展示在管老人总数、当日关怀计划履约率、待处置异常告警数量、外部适配器运行模式及 WebSocket 实时事件流。'
  },
  {
    src: '/images/admin/05-elder-detail.png',
    title: '02 · 老人 360° 档案与 AI 计划详情',
    badge: '核心看板',
    caption: '集成最新 IoT 体征指标、AI 每日关怀计划及决策依据、不可被 AI 篡改的长期医嘱清单、智能家居实体及对话无感采集记录。'
  },
  {
    src: '/images/admin/09-simulator-lab.png',
    title: '03 · IoT & 天气联调实验室',
    badge: '联调测试',
    caption: '支持按城市切换模拟天气场景、向演示档案注入异常体征或跌倒事件，并向老人端立即推送测试语音提醒。'
  },
  {
    src: '/images/admin/03-accounts.png',
    title: '04 · 账号与注册二维码管理',
    badge: '账号体系',
    caption: '管理独立账号库中的手机号账号，生成单次或多次扫码注册二维码，签发及停用外部采集合作方的 X-Partner-Key 凭证。'
  },
  {
    src: '/images/admin/04-elders.png',
    title: '05 · 老人档案列表（默认脱敏）',
    badge: '隐私保护',
    caption: '列表页仅返回掩码字段（如“张*国”“138****5678”）；点击「查看明文」需经权限校验并强制记入审计日志。'
  },
  {
    src: '/images/admin/06-iot-center.png',
    title: '06 · IoT 驱动与边缘网关中心',
    badge: '硬件接入',
    caption: '查看已注册设备驱动、新增配置化 JSON 设备型号映射、管理 Phase 2 家庭边缘网关台账及排查重放死信日志。'
  },
  {
    src: '/images/admin/07-alerts.png',
    title: '07 · 告警处置中心',
    badge: '异常处置',
    caption: '集中展示漏服超时、体征超标、跌倒雷达及语音急症告警，支持筛选未处理项并完成闭环处置。'
  },
  {
    src: '/images/admin/08-audit-privacy.png',
    title: '08 · 隐私保护与审计日志',
    badge: '合规留痕',
    caption: '记录所有明文查看、档案导出、死信重放、无感采集合并与匿名化注销操作，支持合规追溯。'
  },
  {
    src: '/images/admin/01-login.png',
    title: '09 · 管理端登录门户',
    badge: '系统入口',
    caption: '简洁清爽的医疗青绿管理台入口，内置演示管理员账号与演示老人配对码提示。'
  }
];

const nurseGallery = [
  { src: '/images/nurse/nurse_welcome.png', title: '欢迎问候状态', caption: '配对登录页与初次对话欢迎卡片展示形象' },
  { src: '/images/nurse/nurse_peek_bar.png', title: '顶栏陪伴状态', caption: '停靠于语音陪伴首页健康摘要主卡右上边缘' },
  { src: '/images/nurse/nurse_listening.png', title: '语音倾听状态', caption: '老人按住语音输入按钮进行语音识别时自动切换' },
  { src: '/images/nurse/nurse_thinking.png', title: '请求处理状态', caption: '等待后台或大模型返回响应期间的过渡形象' },
  { src: '/images/nurse/nurse_medicine.png', title: '用药提醒状态', caption: '首页下一项用药提醒与健康护理卡片配图' },
  { src: '/images/nurse/nurse_checkup.png', title: '巡检与家居状态', caption: '今日健康规划总览及智能家居控制响应气泡配图' },
  { src: '/images/nurse/nurse_alarm_reminder.png', title: '锁屏提醒状态', caption: 'Android 原生锁屏全屏提醒界面的核心视觉标识' },
  { src: '/images/nurse/nurse_praise.png', title: '打卡鼓励状态', caption: '当日全部计划打卡完成或语音打卡成功时触发' },
  { src: '/images/nurse/nurse_emergency.png', title: '紧急响应状态', caption: '识别急症求救关键词或触发应急流程时高亮切换' }
];
</script>

# 03 · 各端功能与界面展示

> 本章展示系统各终端的实际界面与交互设计规范，包括基于老人端源码还原的交互式手机样机、本地真实运行截取的 9 张网页管理端实景图、后台外部服务配置机制以及家属端微信小程序的规划说明。

---

## 一、老人端安卓应用 <StatusBadge status="live" />

老人端围绕低学习成本、高视觉辨识度与锁屏必达原则进行设计，视觉规范严格对齐跨端设计令牌 `design-tokens/tokens.json`（v2.0 暖阳配色体系）。下方提供 5 个核心界面的交互式预览：

<PhoneMockup />

### 角色状态机视觉资产（官方 11 套状态插图）

老人端内置 `NurseMood` 状态机，界面中的小熊猫护士形象会根据当前交互阶段自动切换，增强老年用户的亲和度与状态感知（点击任意卡片可放大查看）：

<ImageGallery :items="nurseGallery" :columns="3" />

<TechDetail title="老人端页面路由与跨端设计令牌" :tags="['Flutter 3.47', 'tokens.json v2.0', 'NurseMood', 'AppTheme']">

- **设计令牌 (`design-tokens/tokens.json`)**：统一约束主色 `#ED7A24`、暖奶白护眼底色 `#FFF8F2`、锁屏深色背景 `#1C1512` 与金色高亮 `#FBD66B`，并由 `lib/theme/app_theme.dart` 映射至 Flutter 主题。
- **核心页面源码 (`rmguardtest/lib/features/`)**：
  - 底部三 Tab 主框架：`shell/elder_main_shell.dart`（首页 / 今日规划 / 我的）
  - 语音陪伴主页：`companion/voice_companion_page.dart`
  - 今日健康规划与紧急求助：`home/elder_home_page.dart`
  - 三模式接入与扫码：`pairing/pairing_page.dart`、`pairing/qr_scanner_page.dart`
  - 真机锁屏自检：`diagnostics/lockscreen_verify_page.dart`

</TechDetail>

---

## 二、网页管理端（Admin Web） <StatusBadge status="live" />

以下 9 张界面截图均采自本地实际启动的统一数据后台与网页管理端（加载内置演示数据），点击卡片可全屏查看页面细节：

<ImageGallery :items="adminScreenshots" :columns="3" />

<TechDetail title="网页管理端工程结构与技术组件" :tags="['React 19', 'Vite 6.2', 'TypeScript 5.8', 'qrcode', 'WebSocket']">

- 工程位于 `rmguard-backend/admin-web/`，采用 React 19 + Vite 6.2 + TypeScript 构建，使用 `lucide-react` 图标库、`qrcode` 二维码生成库及自研 `useRealtimeEvents` WebSocket Hook。
- 涵盖 8 个独立功能视图：`Login.tsx`、`Dashboard.tsx`、`AccountManagement.tsx`、`ElderList.tsx`、`ElderDetail.tsx`、`IotCenter.tsx`、`AlertCenter.tsx`、`AuditPrivacyPage.tsx`、`SimulatorLab.tsx`。

</TechDetail>

---

## 三、统一数据后台与外部服务切换机制 <StatusBadge status="live" />

统一数据后台对 AI 大模型、天气服务、云端语音与智能家居四项外部依赖进行了 Provider 抽象封装。系统默认全部开启 Mock 模式以支持离线零成本演示；正式部署时仅需修改 `.env` 环境变量即可无缝切换至商用服务，业务代码无需改动：

| 外部能力模块 | 默认演示模式 | 商用切换环境变量 | 已适配的商用接口 / 协议 |
| :--- | :--- | :--- | :--- |
| **AI 护理规划与对话陪伴** | `AI_PROVIDER=mock`（内置规则演示引擎） | `AI_PROVIDER=openai_compat` | DeepSeek、通义千问、OpenAI 及兼容接口（含内网私有化部署） |
| **城市实时天气服务** | `WEATHER_PROVIDER=mock`（支持 5 种模拟天气） | `WEATHER_PROVIDER=qweather` | 和风天气（QWeather v7） |
| **云端语音识别与合成** | `VOICE_PROVIDER=mock` + 端侧离线语音 | `VOICE_PROVIDER=cloud` | OpenAI Whisper/TTS 兼容接口（老人端另支持讯飞 / Azure / 系统引擎） |
| **智能家居控制网关** | `SMARTHOME_PROVIDER=mock`（虚拟家庭设备） | `SMARTHOME_PROVIDER=home_assistant` | Home Assistant REST API（对接家庭软路由或本地主机） |

---

## 四、家属端微信小程序规划 <StatusBadge status="dev" />

> **实现进度说明**：统一数据后台（`rmguard-backend`）已经开发并验证通过家属端所需的全部 REST 接口与 WebSocket 实时事件通道；微信小程序前端工程目前处于规划与待开发状态，暂未包含在现有代码仓库中。

### 后台已就绪的家属端支撑能力
- **微信登录与监护关系建立**：提供 `POST /api/v1/auth/wx-login`（微信登录）、`POST /api/v1/elders/scan-register`（扫码快速建档与知情同意留痕）及 `POST /api/v1/elders/bind-by-code`（绑定码关联已有老人，支持多子女共同看护）。
- **自定义不可覆盖提醒**：支持通过 `POST /api/v1/elders/:id/reminders` 为长辈添加专属日程（默认锁定 `isLocked: true`）。
- **体征查询、信息审核与告警处置**：支持实时接收异常告警、审核 AI 对话采集到的生活习惯建议，以及远程更新告警处理状态。

### 家属端小程序规划功能模块
1. **健康监护看板**：集中展示父母当日计划打卡进度、血压/心率/血糖/血氧最新测量值及异常提示，支持多长辈档案切换。
2. **计划协同与定制提醒**：浏览每日 AI 护理计划及生成依据，支持随时新增不可被覆盖的家庭日程提醒。
3. **告警接收与处置中心**：联动微信订阅消息推送漏服超时、跌倒或语音急症告警，提供一键回拨长辈电话与处置确认入口。
4. **绑定与阈值配置**：支持扫码或配对码邀请其他家庭成员加入监护，并可根据医嘱调整个体化健康报警阈值。

---

## 五、名词释义

| 专业名词 | 面向非技术读者的通俗解释 |
| :--- | :--- |
| **设计令牌（Design Tokens）** | 一份全系统共用的视觉配置文件，把品牌色、护眼背景色、字号大小和按钮高度集中写在一处，保证老人端、管理端与未来小程序界面风格高度统一。 |
| **Mock 模拟模式** | 在不接入真实收费第三方服务（如大模型、和风天气）的情况下，系统自带的一套本地模拟运行引擎，便于无网络或低成本环境下进行功能演示与测试。 |
| **Provider 抽象层** | 一种软件工程架构方法：把“跟外部公司打交道的代码”做成可替换插槽，切换不同厂商的大模型或天气接口时，不需要修改核心业务流程。 |
| **REST API** | 手机应用、网页管理端与后台服务器之间交换数据的标准通信接口规范（例如获取今日计划、提交打卡结果）。 |
