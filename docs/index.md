---
layout: home

hero:
  name: 小熊猫 AI 护士系统
  text: 居家康养智能照护系统产品与技术文档
  tagline: 统一数据后台支撑老人端安卓应用、网页管理端、外部社区采集接口及插件化 IoT 硬件，提供定时语音提醒、隐私脱敏规划与多轮语音陪伴能力。
  image:
    src: /images/nurse/nurse_welcome.png
    alt: 小熊猫 AI 护士
  actions:
    - theme: brand
      text: 查看系统概述
      link: /business/overview
    - theme: alt
      text: 浏览各端界面
      link: /products/showcase
    - theme: alt
      text: 查看二期演进规划
      link: /roadmap/phase2

features:
  - title: 系统级锁屏语音唤醒
    details: 针对国产安卓系统的后台省电与冻结策略，采用原生精确闹钟、前台服务、唤醒锁与闹钟音频通道，确保息屏与断网环境下按时播报并弹出大尺寸确认界面。
  - title: 五层隐私隔离与加密
    details: 业务数据与真实身份信息隔离存储，敏感字段采用 AES-256-GCM 认证加密；外发 AI 模型前执行身份与敏感数字脱敏，上传音频在内存转写后立即销毁。
  - title: 插件化 IoT 设备接入
    details: 内置血压计、智能手环、毫米波跌倒雷达与配置化 JSON 映射驱动；支持按老人个体设置异常阈值，并提供解析失败报文的死信留存与一键重放功能。
  - title: 医嘱校验与家居安全护栏
    details: AI 每日计划生成后经程序核对长期医嘱与人工锁定项，防止遗漏或覆盖；语音控制智能家居内置空调温度限幅（20°C–28°C）与门锁、燃气等高风险操作二次确认。
---

<div class="rm-home-section">

<PandaCallout image="nurse_praise.png" title="阅读说明：支持「业务概览 / 技术详解」双视图切换" tone="warm">
  <p>
    本文档库面向非技术背景的业务合作方及技术评估人员编写，默认处于<strong>「业务概览」</strong>视图，侧重说明系统业务流程、功能边界与核心价值，并在各章节附带「名词释义」表辅助理解专业概念。
    如需查阅底层技术栈、数据库表结构、接口契约与源码路径，可点击页面右上角的 <strong>「技术详解」</strong> 开关展开全部技术规格说明。
  </p>
</PandaCallout>

<h2 style="margin: 34px 0 16px; font-size: 24px; font-weight: 800;">系统模块与实现状态</h2>

<div class="rm-card" style="overflow-x: auto;">
  <table>
    <thead>
      <tr>
        <th>系统模块</th>
        <th>使用角色</th>
        <th>核心职责说明</th>
        <th>当前状态</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>老人端安卓应用</strong><br/><code>rmguardtest</code></td>
        <td>居家老人</td>
        <td>适老化大字号交互界面、四重锁屏语音唤醒、多轮语音陪伴、智能家居安全控制及一键紧急求助</td>
        <td><StatusBadge status="live" /></td>
      </tr>
      <tr>
        <td><strong>统一数据后台</strong><br/><code>rmguard-backend/backend</code></td>
        <td>系统核心服务</td>
        <td>双库身份与业务隔离、AI 脱敏护理计划生成、插件化 IoT 接入与阈值告警、WebSocket 实时事件推送</td>
        <td><StatusBadge status="live" /></td>
      </tr>
      <tr>
        <td><strong>网页管理端</strong><br/><code>rmguard-backend/admin-web</code></td>
        <td>机构与社区运营人员</td>
        <td>长辈健康档案看板、注册二维码及配对码签发、IoT 映射与死信重放、隐私解密审计、联调模拟测试台</td>
        <td><StatusBadge status="live" /></td>
      </tr>
      <tr>
        <td><strong>外部社区采集接入接口</strong><br/><code>/api/v1/external/elder-intake</code></td>
        <td>社区采集团队 / 合作方</td>
        <td>通过 <code>X-Partner-Key</code> 授权上报入户采集数据，按手机号自动开通老人账号并建立脱敏档案</td>
        <td><StatusBadge status="live" /></td>
      </tr>
      <tr>
        <td><strong>家属端微信小程序</strong><br/><code>family-miniprogram</code></td>
        <td>子女 / 监护人</td>
        <td>微信免密登录、扫码绑定监护关系、远程体征看板、添加不可覆盖提醒、接收实时异常告警</td>
        <td><StatusBadge status="dev" /></td>
      </tr>
      <tr>
        <td><strong>家庭边缘中枢（Phase 2）</strong><br/><code>软路由 + Home Assistant</code></td>
        <td>多设备康养家庭 / 机构</td>
        <td>本地化连接 Zigbee、BLE 与毫米波雷达等异构设备，在断网情况下保持低延迟本地联动控制</td>
        <td><StatusBadge status="planned" /></td>
      </tr>
    </tbody>
  </table>
</div>

<h2 style="margin: 36px 0 16px; font-size: 24px; font-weight: 800;">关键系统指标</h2>

<div class="rm-grid-4">
  <div class="rm-card">
    <div style="font-size: 26px; font-weight: 800; color: #ED7A24;">22sp / 64dp</div>
    <div style="font-weight: 700; margin: 6px 0 4px;">适老化尺寸标准</div>
    <div style="font-size: 13.5px; color: var(--vp-c-text-2);">老人端正文最小字号 22sp，常规主要按钮最小高度 64dp，锁屏按钮高度 76dp–80dp，对比度不低于 7:1。</div>
  </div>
  <div class="rm-card">
    <div style="font-size: 26px; font-weight: 800; color: #16A34A;">4 重机制</div>
    <div style="font-weight: 700; margin: 6px 0 4px;">安卓锁屏唤醒保障</div>
    <div style="font-size: 13.5px; color: var(--vp-c-text-2);">精确闹钟、重启重排、唤醒锁前台服务与 4 秒超时自动切换离线闹钟音频通道，降低漏播风险。</div>
  </div>
  <div class="rm-card">
    <div style="font-size: 26px; font-weight: 800; color: #0369A1;">22 + 3 张表</div>
    <div style="font-weight: 700; margin: 6px 0 4px;">双库隔离存储</div>
    <div style="font-size: 13.5px; color: var(--vp-c-text-2);">业务库与账号库物理分离，个人敏感身份字段经 AES-256-GCM 加密后单独存放于隐私保护表。</div>
  </div>
  <div class="rm-card">
    <div style="font-size: 26px; font-weight: 800; color: #C85A11;">4 类 Provider</div>
    <div style="font-weight: 700; margin: 6px 0 4px;">外部服务可插拔切换</div>
    <div style="font-size: 13.5px; color: var(--vp-c-text-2);">大模型、天气、云端语音与智能家居均通过环境变量切换，支持零代码从演示模式切入商用服务。</div>
  </div>
</div>

</div>
