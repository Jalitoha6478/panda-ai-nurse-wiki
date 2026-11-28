# 05 · 技术栈与组件清单

> 本章按系统架构层级，完整梳理两个代码仓库（`rmguardtest` 与 `rmguard-backend`）中所使用的全部技术组件与工程工具。页面末尾附有面向非技术读者的「核心技术名词释义表」。

---

## 一、全栈技术架构总览

| 技术层级 | 职责范围 | 核心技术选型 | 架构价值 |
| :--- | :--- | :--- | :--- |
| **1. 老人端应用层** | 适老化交互界面、扫码、语音状态渲染与实时通讯 | Flutter + Dart + Material 3 | 跨平台规范统一，视觉样式由设计令牌集中控制 |
| **2. Android 原生保活层** | 锁屏闹钟调度、重启恢复、唤醒锁与强音频通道 | Android Kotlin 原生服务与广播 | 绕过系统深度省电冻结，保障锁屏准时亮屏发声 |
| **3. 语音识别与合成层** | 多引擎 ASR 语音转文字与 TTS 语音朗读 | 讯飞 / Azure / OpenAI TTS / 系统离线引擎 | 兼顾云端自然音色与断网离线本地兜底播报 |
| **4. 统一数据后台** | 业务逻辑处理、AI 调度、IoT 解析与实时事件广播 | Node.js + TypeScript + Fastify 5 + WebSocket | 高并发异步响应，接口入参与环境配置强类型校验 |
| **5. 数据存储层** | 业务数据与账号身份信息的物理隔离持久化 | Node.js 内置 `node:sqlite` 双数据库 | 无独立数据库运维门槛，数据备份与隔离边界清晰 |
| **6. 安全与隐私层** | 敏感信息加密、脱敏过滤、密码哈希与权限校验 | AES-256-GCM + HMAC-SHA256 + JWT + bcrypt | 满足敏感康养数据的防拖库、审计及接口防越权要求 |
| **7. 网页管理后台** | 运营看板、档案管理、二维码签发与模拟联调台 | React 19 + Vite 6 + TypeScript | 首屏响应迅速，实时接收后台告警事件并渲染二维码 |
| **8. 外部网关与工程化** | 大模型、天气与家居协议适配及自动化质检 | OpenAI 兼容 / 和风天气 / HA / GitHub Actions | 外部服务支持配置切换，代码提交自动执行测试与构建 |

---

## 二、分层技术组件详解

### 1. 老人端跨端框架与适老界面

老人端基于 Flutter 构建适老化界面，内置本地配置持久化、实时 WebSocket 监听、相机扫码以及系统权限申请管理，所有字号与触控尺寸均由主题层强制约束。

<TechDetail title="Flutter 依赖包与主题配置" :tags="['Flutter 3.47', 'Dart ^3.13.7', 'Material 3', 'pubspec.yaml']">

- **核心框架**：Flutter（Material 3）+ Dart SDK `^3.13.7`（见 `rmguardtest/pubspec.yaml`）。
- **主要依赖**：
  - `http: ^1.3.0`：REST API 请求与大模型直连通信；
  - `web_socket_channel: ^3.0.2`：监听后台 `reminder.trigger`、`plan.updated` 等实时事件；
  - `shared_preferences: ^2.5.2`：本地服务器地址、配对状态及直连历史缓存；
  - `mobile_scanner: ^6.0.2`：相机扫码识别注册二维码；
  - `permission_handler: ^11.4.0`：运行时通知与麦克风权限检测；
  - `intl: ^0.20.2` & `crypto: ^3.0.8`：时间格式化及语音平台鉴权签名计算。
- **设计令牌映射**：`lib/theme/app_theme.dart` 映射根目录 `design-tokens/tokens.json`（v2.0），定义 `elderBodySize = 22`、`minTouchHeight = 64`。

</TechDetail>

---

### 2. Android 原生锁屏唤醒与音频桥接

针对锁屏及应用退至后台场景，通过 Kotlin 编写独立的原生闹钟、广播接收器、前台服务及全屏提示 Activity，并与 Flutter 层通过原生通道通信。

<TechDetail title="Kotlin 原生组件清单" :tags="['Kotlin', 'AlarmManager.setAlarmClock', 'FullScreenIntent', 'USAGE_ALARM', 'WakeLock']">

- **原生代码目录 (`rmguardtest/android/app/src/main/kotlin/com/rmguard/elderly_app/`)**：
  - `MainActivity.kt`：Flutter `MethodChannel` 桥接入口；
  - `alarm/ReminderAlarmScheduler.kt`：调用 `AlarmManager.setAlarmClock()` 注册精确闹钟；
  - `alarm/BootCompletedReceiver.kt`：响应 `BOOT_COMPLETED` 重启自动重排闹钟；
  - `alarm/ReminderAlarmReceiver.kt`：唤醒瞬间申请 90 秒 `PARTIAL_WAKE_LOCK`；
  - `alarm/AlarmStore.kt`：原生 `SharedPreferences` 存储闹钟配置及锁屏离线动作队列；
  - `service/VoiceReminderForegroundService.kt`：`FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK` 前台服务 + `SCREEN_BRIGHT_WAKE_LOCK` + `AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK` + 原生 `TextToSpeech`（`USAGE_ALARM`）；
  - `audio/RemoteTtsSynthesizer.kt` & `audio/NativeAudioPlayer.kt`：远程语音合成（4 秒超时保护）与底层音频播放；
  - `ui/LockScreenReminderActivity.kt`：锁屏免解锁全屏提醒界面。

</TechDetail>

---

### 3. 多引擎语音识别（ASR）与合成（TTS）

老人端提供统一的语音引擎抽象，支持切换多家云端语音服务，并始终保留系统本地离线引擎作为容灾降级链路；后台侧支持音频流内存转写并即时释放。

<TechDetail title="端侧与后台语音组件清单" :tags="['iFlytek', 'Azure Speech', 'OpenAI TTS', 'flutter_tts', 'speech_to_text']">

- **端侧引擎 (`rmguardtest/lib/core/voice_engine.dart` & `lib/core/speech/`)**：
  - TTS 支持 `cloudOpenAi`、`azureSpeech`、`iflytek` 及 `system`（基于 `flutter_tts: ^4.2.2`）；
  - ASR 支持 `iflytek` 及 `system`（基于 `speech_to_text: ^7.0.0`）；
  - 云端通道异常时自动回退至本地 `SystemTtsProvider` / `SystemAsrProvider`。
- **后台云语音适配器 (`backend/src/providers/voice/`)**：支持 `mock` 与 `cloud`（OpenAI `/audio/transcriptions` 及 `/audio/speech` 兼容接口），音频 Buffer 转写后立即丢弃不落盘。

</TechDetail>

---

### 4. 统一数据后台与实时通讯

统一后台承担全部业务逻辑处理、接口校验及权限域控制，采用高性能异步 HTTP 框架搭配 WebSocket 实时通道与自动化集成测试体系。

<TechDetail title="Fastify 5 服务端与模块清单" :tags="['Node.js 24', 'TypeScript 5.8', 'Fastify 5', '@fastify/websocket', 'Zod 3.24']">

- **核心技术栈 (`rmguard-backend/backend/package.json`)**：Node.js LTS（当前验证版本 v24.16.0）、TypeScript `^5.8.2`、`tsx ^4.19.3`、`fastify ^5.2.1`、`@fastify/cors ^10.0.2`、`@fastify/multipart ^9.0.3`、`@fastify/websocket ^11.0.1`、`zod ^3.24.2`。
- **12 个业务模块 (`backend/src/modules/`)**：`auth`、`accounts`、`collector`、`elders`、`iot`、`weather`、`plans`、`reminders`、`voice`、`smarthome`、`alerts`、`admin`。
- **测试体系**：基于 Node.js 原生测试框架 `node --import tsx --test tests/*.test.ts` 的全链路集成测试（`tests/integration.test.ts`）。

</TechDetail>

---

### 5. 双数据库物理隔离存储

系统采用 Node.js 内置 SQLite 引擎，将“健康业务数据”与“账号身份体系”分库存储，省去第三方数据库运维部署步骤，同时保留独立的敏感数据隔离边界。

<TechDetail title="node:sqlite 双库表清单（22 + 3 张表）" :tags="['node:sqlite', 'rmguard.sqlite (22表)', 'accounts.sqlite (3表)']">

- **存储引擎**：Node.js 原生 `node:sqlite`（`DatabaseSync`），无 C++ 原生编译依赖。
- **主业务库 `rmguard.sqlite`（22 张表，`backend/src/db/schema.sql`）**：
  - 身份、监护与审计：`users`、`elders`、`elder_pii_vault`、`elder_guardians`、`consent_records`、`pairing_codes`、`audit_logs`
  - 医嘱、天气与计划：`medications`、`weather_snapshots`、`care_plans`、`reminders`、`alerts`
  - IoT 与家居控制：`edge_hubs`、`iot_device_models`、`iot_devices`、`iot_readings`、`iot_ingest_logs`、`elder_metric_thresholds`、`smarthome_action_logs`
  - 对话与采集：`voice_conversations`、`field_collection_records`、`ai_collected_infos`
- **独立账号库 `accounts.sqlite`（3 张表，`backend/src/db/accounts-schema.sql`）**：`accounts`、`qr_registration_tokens`、`account_login_logs`。

</TechDetail>

---

### 6. 安全与隐私加密体系

围绕静态数据存储、内部接口访问控制、合作伙伴密钥验证及外部大模型外发四个节点设置密码学防护与鉴权中间件。

<TechDetail title="安全算法与鉴权组件清单" :tags="['AES-256-GCM', 'HMAC-SHA256', 'SHA-256', 'bcryptjs', 'jsonwebtoken']">

- `crypto.ts`：
  - `AES-256-GCM`：加密存储 `elder_pii_vault` 敏感字段及 `accounts.phone_enc`；
  - `HMAC-SHA256`：`hashPhone` 用于账号库手机号防碰撞索引；
  - `SHA-256`：`hashApiKey` 用于存储外部合作伙伴 `X-Partner-Key` 摘要。
- `bcryptjs ^2.4.3`：账号登录密码加盐哈希校验。
- `jsonwebtoken ^9.0.2`：颁发无状态 JWT 身份令牌并在 `middleware/auth.ts` 执行角色与老人访问域隔离校验（`assertCanAccessElder`）。

</TechDetail>

---

### 7. 网页管理端（Admin Web）

面向机构与社区运营人员的单页管理台，具备实时消息监听、二维码本地生成及设备与隐私审计管理能力。

<TechDetail title="Admin Web 依赖与工程特性" :tags="['React 19', 'Vite 6.2', 'lucide-react', 'qrcode', 'CSS Tokens']">

- **技术选型 (`rmguard-backend/admin-web/package.json`)**：`react ^19.0.0`、`react-dom ^19.0.0`、`vite ^6.2.0`、`typescript ^5.8.2`、`lucide-react ^0.475.0`、`qrcode ^1.5.4`。
- **工程特性**：通过 `vite.config.ts` 代理 `/api`、`/health` 与 `/ws` 至后端端口 `3000`；通过 `src/theme/tokens.css` 同步跨端设计令牌；通过 `useRealtimeEvents` 维护 WebSocket 断线重连。

</TechDetail>

---

### 8. 外部云网关与 CI/CD 工程化

后台通过标准化协议适配主流外部云平台，并在两个仓库内配置了持续集成与自动化构建流水线。

<TechDetail title="Provider 适配与 CI/CD 流水线" :tags="['OpenAI-Compat', 'QWeather', 'Home Assistant', 'GitHub Actions', 'PowerShell']">

- **Provider 实现 (`backend/src/providers/`)**：
  - `ai/openai-compat.provider.ts`：标准 Chat Completions 协议，兼容 DeepSeek、通义千问等；
  - `weather/qweather.provider.ts`：和风天气 v7 数据接口；
  - `smarthome/home-assistant.provider.ts`：对接 Home Assistant REST 服务。
- **CI/CD 流水线**：`rmguard-backend/.github/workflows/`（类型检查、全链路集成测试与管理端打包）与 `rmguardtest/.github/workflows/`（`flutter analyze`、`flutter test` 与 APK 打包）；另提供 `build-release-apk.ps1` 与 `optimize-nurse-assets.ps1` 本地工程脚本。

</TechDetail>

---

## 三、核心技术名词释义表

| 技术名词 | 面向非技术读者的通俗解释 |
| :--- | :--- |
| **Flutter / Dart** | Google 推出的跨平台应用开发框架与编程语言，用于构建老人端安卓应用，界面绘制流畅且便于统一字体和色彩规范。 |
| **Kotlin 原生桥接** | Android 官方主推的原生开发语言。通过它调用手机底层闹钟与全屏通知能力，再把结果传给上层的 Flutter 界面。 |
| **Node.js / TypeScript** | 服务器端运行环境及带“类型检查”的 JavaScript 语言，能在代码运行前提前拦截大量拼写和数据类型错误，提升后台稳定性。 |
| **Fastify** | 一款轻量、高并发的 Node.js 后端服务框架，负责接收处理来自老人端、管理端与健康硬件的各类请求。 |
| **SQLite (`node:sqlite`)** | 一种把整个数据库保存为单个本地文件的轻量级数据库，无需额外安装大型数据库软件，部署和备份极其简便。 |
| **Zod** | 接口入参“安检工具”，用于严格检查前端或第三方传来的数据字段格式是否正确，不合规范的请求会在入口处直接被拦截。 |
| **JWT（JSON Web Token）** | 用户登录后服务器签发的一张“加密数字通行证”，后续每次请求带上该凭证即可验证身份权限，无需反复登录。 |
| **bcrypt** | 专用于用户密码存储的单向加盐加密算法，即使内部人员也无法还原出用户的原始登录密码。 |
| **React / Vite** | 当前业界主流的网页界面构建框架与高速打包工具，用于开发网页管理后台。 |
| **CI/CD 自动化流水线** | 代码托管平台（GitHub）上的自动质检与打包机器人：每当研发提交新代码，系统自动运行检查、测试并生成安装包，减少人工发布失误。 |
