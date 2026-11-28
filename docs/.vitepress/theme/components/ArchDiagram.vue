<script setup lang="ts">
const props = defineProps<{
  name:
    | 'business-loop'
    | 'ai-plan-pipeline'
    | 'lockscreen-engine'
    | 'privacy-layers'
    | 'iot-pipeline'
    | 'phase2-edge';
  caption?: string;
}>();
</script>

<template>
  <figure class="rm-diagram-box">
    <!-- 1. 四角色商业协同全景闭环图 -->
    <svg
      v-if="props.name === 'business-loop'"
      viewBox="0 0 880 390"
      role="img"
      aria-label="小熊猫 AI 护士系统四角色商业协同闭环"
    >
      <defs>
        <linearGradient id="g-warm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F28A40" />
          <stop offset="100%" stop-color="#ED7A24" />
        </linearGradient>
        <marker id="arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#ED7A24" />
        </marker>
        <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0369A1" />
        </marker>
      </defs>

      <!-- 中心统一后台 -->
      <rect x="300" y="120" width="280" height="150" rx="20" fill="url(#g-warm)" />
      <text x="440" y="156" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="800">
        统一数据中枢（一期已落地）
      </text>
      <text x="440" y="182" text-anchor="middle" fill="#FFF8F2" font-size="13">
        AI 脱敏护理计划 · 15秒定时调度引擎
      </text>
      <text x="440" y="204" text-anchor="middle" fill="#FFF8F2" font-size="13">
        五层隐私加密库 · 插件化 IoT 阈值告警
      </text>
      <text x="440" y="226" text-anchor="middle" fill="#FFF8F2" font-size="13">
        WebSocket 全端秒级实时事件广播
      </text>
      <rect x="348" y="238" width="184" height="22" rx="11" fill="rgba(255,255,255,0.22)" />
      <text x="440" y="253" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700">
        双库隔离 · 外部云能力一键切换
      </text>

      <!-- 左上：老人端 App -->
      <rect x="24" y="26" width="218" height="136" rx="16" fill="#FFFFFF" stroke="#ED7A24" stroke-width="2" />
      <rect x="38" y="38" width="90" height="20" rx="10" fill="#DCFCE7" />
      <text x="83" y="52" text-anchor="middle" fill="#15803D" font-size="11" font-weight="700">一期已落地</text>
      <text x="40" y="80" fill="#1F1A17" font-size="16" font-weight="800">老人端安卓 App</text>
      <text x="40" y="102" fill="#6E5D52" font-size="12.5">• 锁屏息屏自动亮屏语音提醒</text>
      <text x="40" y="122" fill="#6E5D52" font-size="12.5">• 语音陪聊 + 智能家居安全控制</text>
      <text x="40" y="142" fill="#6E5D52" font-size="12.5">• 一键 SOS 紧急呼救家人</text>

      <!-- 左下：智能硬件 & 社区采集 -->
      <rect x="24" y="228" width="218" height="136" rx="16" fill="#FFFFFF" stroke="#0369A1" stroke-width="2" />
      <rect x="38" y="240" width="90" height="20" rx="10" fill="#DCFCE7" />
      <text x="83" y="254" text-anchor="middle" fill="#15803D" font-size="11" font-weight="700">接口已就绪</text>
      <text x="40" y="282" fill="#1F1A17" font-size="16" font-weight="800">IoT 硬件 &amp; 社区采集</text>
      <text x="40" y="304" fill="#6E5D52" font-size="12.5">• 血压计 / 手环 / 跌倒毫米波雷达</text>
      <text x="40" y="324" fill="#6E5D52" font-size="12.5">• 第三方采集小程序自动开户</text>
      <text x="40" y="344" fill="#6E5D52" font-size="12.5">• 实时天气 + 室内环境感知</text>

      <!-- 右上：网页管理端 -->
      <rect x="638" y="26" width="218" height="136" rx="16" fill="#FFFFFF" stroke="#ED7A24" stroke-width="2" />
      <rect x="652" y="38" width="90" height="20" rx="10" fill="#DCFCE7" />
      <text x="697" y="52" text-anchor="middle" fill="#15803D" font-size="11" font-weight="700">一期已落地</text>
      <text x="654" y="80" fill="#1F1A17" font-size="16" font-weight="800">机构 / 运营网页管理端</text>
      <text x="654" y="102" fill="#6E5D52" font-size="12.5">• 360° 档案看板与扫码发码</text>
      <text x="654" y="122" fill="#6E5D52" font-size="12.5">• 零代码配置 IoT 设备与告警阈值</text>
      <text x="654" y="142" fill="#6E5D52" font-size="12.5">• 隐私解密审计 + 联调模拟测试台</text>

      <!-- 右下：家属端小程序 -->
      <rect x="638" y="228" width="218" height="136" rx="16" fill="#FFFFFF" stroke="#D97706" stroke-width="2" stroke-dasharray="6 4" />
      <rect x="652" y="240" width="128" height="20" rx="10" fill="#FEF3C7" />
      <text x="716" y="254" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">开发中·接口已就绪</text>
      <text x="654" y="282" fill="#1F1A17" font-size="16" font-weight="800">家属端微信小程序</text>
      <text x="654" y="304" fill="#6E5D52" font-size="12.5">• 远程查看长辈体征与打卡进度</text>
      <text x="654" y="324" fill="#6E5D52" font-size="12.5">• 自定义新增「不可覆盖」锁定提醒</text>
      <text x="654" y="344" fill="#6E5D52" font-size="12.5">• 秒级接收漏服 / 跌倒 / 急症告警</text>

      <!-- 连线 -->
      <path d="M 244 104 L 298 158" stroke="#ED7A24" stroke-width="2.5" marker-end="url(#arr-o)" marker-start="url(#arr-o)" />
      <path d="M 244 282 L 298 228" stroke="#0369A1" stroke-width="2.5" marker-end="url(#arr-b)" />
      <path d="M 582 158 L 636 104" stroke="#ED7A24" stroke-width="2.5" marker-end="url(#arr-o)" marker-start="url(#arr-o)" />
      <path d="M 582 228 L 636 282" stroke="#ED7A24" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr-o)" marker-start="url(#arr-o)" />
    </svg>

    <!-- 2. AI 计划生成与医嘱硬校验流水线 -->
    <svg
      v-else-if="props.name === 'ai-plan-pipeline'"
      viewBox="0 0 880 300"
      role="img"
      aria-label="AI 每日关怀计划生成与医嘱硬校验流水线"
    >
      <defs>
        <marker id="arr-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#ED7A24" />
        </marker>
      </defs>
      <!-- Step 1 -->
      <rect x="16" y="36" width="180" height="224" rx="16" fill="#FFFFFF" stroke="#E4D2C1" stroke-width="2" />
      <text x="106" y="64" text-anchor="middle" fill="#C85A11" font-size="14" font-weight="800">① 五维输入聚合</text>
      <text x="32" y="96" fill="#1F1A17" font-size="12.5">• 去标识档案（称呼/慢病）</text>
      <text x="32" y="122" fill="#1F1A17" font-size="12.5">• 固定长期医嘱（不可篡改）</text>
      <text x="32" y="148" fill="#1F1A17" font-size="12.5">• 近 24h IoT 体征趋势</text>
      <text x="32" y="174" fill="#1F1A17" font-size="12.5">• 实时城市天气与出行风险</text>
      <text x="32" y="200" fill="#1F1A17" font-size="12.5">• 室内空调/环境传感器状态</text>
      <rect x="30" y="218" width="152" height="26" rx="8" fill="#FFF4E5" />
      <text x="106" y="235" text-anchor="middle" fill="#C85A11" font-size="11" font-weight="700">全程剥离真实姓名/手机</text>

      <!-- Step 2 -->
      <rect x="234" y="56" width="176" height="184" rx="16" fill="#FFF4E5" stroke="#ED7A24" stroke-width="2" />
      <text x="322" y="88" text-anchor="middle" fill="#C85A11" font-size="14" font-weight="800">② AI 大模型规划师</text>
      <text x="322" y="118" text-anchor="middle" fill="#6E5D52" font-size="12.5">避开深夜 21:30–06:30</text>
      <text x="322" y="142" text-anchor="middle" fill="#6E5D52" font-size="12.5">雨雪天取消户外改室内</text>
      <text x="322" y="166" text-anchor="middle" fill="#6E5D52" font-size="12.5">血压偏高自动加复测提醒</text>
      <text x="322" y="190" text-anchor="middle" fill="#6E5D52" font-size="12.5">输出纯口语中文播报短句</text>
      <text x="322" y="218" text-anchor="middle" fill="#ED7A24" font-size="11.5" font-weight="700">DeepSeek / 通义 / Mock</text>

      <!-- Step 3 -->
      <rect x="448" y="36" width="196" height="224" rx="16" fill="#F0FDF4" stroke="#16A34A" stroke-width="2" />
      <text x="546" y="66" text-anchor="middle" fill="#15803D" font-size="14" font-weight="800">③ 工程防幻觉硬校验</text>
      <rect x="464" y="84" width="164" height="44" rx="10" fill="#FFFFFF" stroke="#86EFAC" />
      <text x="546" y="103" text-anchor="middle" fill="#15803D" font-size="12" font-weight="700">医嘱零遗漏核对</text>
      <text x="546" y="120" text-anchor="middle" fill="#6E5D52" font-size="11">缺失药名/时段自动补全</text>
      <rect x="464" y="140" width="164" height="44" rx="10" fill="#FFFFFF" stroke="#86EFAC" />
      <text x="546" y="159" text-anchor="middle" fill="#15803D" font-size="12" font-weight="700">家属锁定项保护</text>
      <text x="546" y="176" text-anchor="middle" fill="#6E5D52" font-size="11">is_locked=1 与已完成项不覆盖</text>
      <rect x="464" y="196" width="164" height="44" rx="10" fill="#FFFFFF" stroke="#86EFAC" />
      <text x="546" y="215" text-anchor="middle" fill="#15803D" font-size="12" font-weight="700">TTS 纯净洗稿</text>
      <text x="546" y="232" text-anchor="middle" fill="#6E5D52" font-size="11">剥离 * # - 等符号防误读</text>

      <!-- Step 4 -->
      <rect x="682" y="68" width="182" height="160" rx="16" fill="#1F1A17" />
      <text x="773" y="102" text-anchor="middle" fill="#FBD66B" font-size="14" font-weight="800">④ 全端实时同步</text>
      <text x="773" y="132" text-anchor="middle" fill="#FFFFFF" font-size="12.5">WS 广播 plan.updated</text>
      <text x="773" y="156" text-anchor="middle" fill="#E7DDD6" font-size="12.5">老人端自动注册系统级闹钟</text>
      <text x="773" y="180" text-anchor="middle" fill="#E7DDD6" font-size="12.5">管理端/家属端同步日程表</text>
      <text x="773" y="206" text-anchor="middle" fill="#F48C42" font-size="11.5" font-weight="700">15 秒调度巡检 + 漏服告警</text>

      <line x1="198" y1="148" x2="230" y2="148" stroke="#ED7A24" stroke-width="2.5" marker-end="url(#arr-2)" />
      <line x1="412" y1="148" x2="444" y2="148" stroke="#ED7A24" stroke-width="2.5" marker-end="url(#arr-2)" />
      <line x1="646" y1="148" x2="678" y2="148" stroke="#ED7A24" stroke-width="2.5" marker-end="url(#arr-2)" />
    </svg>

    <!-- 3. 国产安卓四重锁屏防杀唤醒图 -->
    <svg
      v-else-if="props.name === 'lockscreen-engine'"
      viewBox="0 0 880 310"
      role="img"
      aria-label="国产安卓四重锁屏防杀播报架构"
    >
      <defs>
        <marker id="arr-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#ED7A24" />
        </marker>
      </defs>
      <rect x="14" y="42" width="190" height="216" rx="16" fill="#FFFFFF" stroke="#ED7A24" stroke-width="2" />
      <text x="109" y="74" text-anchor="middle" fill="#C85A11" font-size="14" font-weight="800">第1重 · 绕过深度休眠</text>
      <text x="109" y="106" text-anchor="middle" fill="#1F1A17" font-size="12.5" font-weight="700">setAlarmClock 精确闹钟</text>
      <text x="109" y="130" text-anchor="middle" fill="#6E5D52" font-size="12">与系统自带闹钟同等权限</text>
      <text x="109" y="152" text-anchor="middle" fill="#6E5D52" font-size="12">无视 Doze 深度省电休眠</text>
      <rect x="28" y="176" width="162" height="58" rx="10" fill="#FFF4E5" />
      <text x="109" y="198" text-anchor="middle" fill="#C85A11" font-size="11.5" font-weight="700">重启自动恢复</text>
      <text x="109" y="218" text-anchor="middle" fill="#6E5D52" font-size="11">BootCompletedReceiver 自动重排</text>

      <rect x="234" y="42" width="190" height="216" rx="16" fill="#FFFFFF" stroke="#ED7A24" stroke-width="2" />
      <text x="329" y="74" text-anchor="middle" fill="#C85A11" font-size="14" font-weight="800">第2重 · CPU锁与前台保活</text>
      <text x="329" y="106" text-anchor="middle" fill="#1F1A17" font-size="12.5" font-weight="700">90秒 PARTIAL_WAKE_LOCK</text>
      <text x="329" y="130" text-anchor="middle" fill="#6E5D52" font-size="12">闹钟触发瞬间锁定 CPU</text>
      <text x="329" y="152" text-anchor="middle" fill="#6E5D52" font-size="12">拉起 mediaPlayback 前台服务</text>
      <rect x="248" y="176" width="162" height="58" rx="10" fill="#FFF4E5" />
      <text x="329" y="198" text-anchor="middle" fill="#C85A11" font-size="11.5" font-weight="700">亮屏防熄</text>
      <text x="329" y="218" text-anchor="middle" fill="#6E5D52" font-size="11">15秒 ScreenWakeLock 点亮屏幕</text>

      <rect x="454" y="42" width="196" height="216" rx="16" fill="#1C1512" stroke="#F48C42" stroke-width="2" />
      <text x="552" y="74" text-anchor="middle" fill="#FBD66B" font-size="14" font-weight="800">第3重 · 强音与亮屏界面</text>
      <text x="552" y="106" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="700">4秒云端音色 → 离线兜底</text>
      <text x="552" y="130" text-anchor="middle" fill="#E7DDD6" font-size="12">断网/超时自动切本地 TTS</text>
      <text x="552" y="152" text-anchor="middle" fill="#E7DDD6" font-size="12">走 USAGE_ALARM 闹钟通道</text>
      <rect x="468" y="176" width="168" height="58" rx="10" fill="#2B211C" />
      <text x="552" y="198" text-anchor="middle" fill="#FBD66B" font-size="11.5" font-weight="700">FullScreenIntent 全屏弹出</text>
      <text x="552" y="218" text-anchor="middle" fill="#E7DDD6" font-size="11">隔8秒重复播报 · 45秒自动收尾</text>

      <rect x="680" y="42" width="186" height="216" rx="16" fill="#F0FDF4" stroke="#16A34A" stroke-width="2" />
      <text x="773" y="74" text-anchor="middle" fill="#15803D" font-size="14" font-weight="800">第4重 · 自检与离线队列</text>
      <text x="773" y="106" text-anchor="middle" fill="#1F1A17" font-size="12.5" font-weight="700">5 项权限一键绿灯自检</text>
      <text x="773" y="130" text-anchor="middle" fill="#6E5D52" font-size="12">支持 15 秒熄屏实测测偏差</text>
      <text x="773" y="152" text-anchor="middle" fill="#6E5D52" font-size="12">覆盖华米OV荣耀 5 大 ROM</text>
      <rect x="694" y="176" width="158" height="58" rx="10" fill="#FFFFFF" stroke="#86EFAC" />
      <text x="773" y="198" text-anchor="middle" fill="#15803D" font-size="11.5" font-weight="700">断网点击不丢失</text>
      <text x="773" y="218" text-anchor="middle" fill="#6E5D52" font-size="11">写入 AlarmStore 回网即同步</text>

      <line x1="206" y1="150" x2="230" y2="150" stroke="#ED7A24" stroke-width="2.5" marker-end="url(#arr-3)" />
      <line x1="426" y1="150" x2="450" y2="150" stroke="#ED7A24" stroke-width="2.5" marker-end="url(#arr-3)" />
      <line x1="652" y1="150" x2="676" y2="150" stroke="#ED7A24" stroke-width="2.5" marker-end="url(#arr-3)" />
    </svg>

    <!-- 4. 五层纵深隐私保护盾牌图 -->
    <svg
      v-else-if="props.name === 'privacy-layers'"
      viewBox="0 0 880 330"
      role="img"
      aria-label="五层纵深老人隐私保护架构"
    >
      <rect x="20" y="16" width="840" height="50" rx="12" fill="#1F1A17" />
      <text x="44" y="46" fill="#FBD66B" font-size="14" font-weight="800">第 1 层 · 假名化与物理/逻辑双隔离</text>
      <text x="360" y="46" fill="#E7DDD6" font-size="13">所有体征/计划只认匿名编号 eld_xxx；敏感身份拆至 elder_pii_vault，账号独立成库</text>

      <rect x="20" y="78" width="840" height="50" rx="12" fill="#C85A11" />
      <text x="44" y="108" fill="#FFFFFF" font-size="14" font-weight="800">第 2 层 · 字段级 AES-256-GCM 密文</text>
      <text x="360" y="108" fill="#FFF8F2" font-size="13">姓名/手机/住址密文落盘防拖库；日常列表接口永远只吐「张*国」「138****5678」掩码</text>

      <rect x="20" y="140" width="840" height="50" rx="12" fill="#ED7A24" />
      <text x="44" y="170" fill="#FFFFFF" font-size="14" font-weight="800">第 3 层 · 强审计留痕与知情同意</text>
      <text x="360" y="170" fill="#FFF8F2" font-size="13">任何解密看明文、导出、注销都强制记入 audit_logs；建档必签知情同意，支持一键匿名注销</text>

      <rect x="20" y="202" width="840" height="50" rx="12" fill="#0369A1" />
      <text x="44" y="232" fill="#FFFFFF" font-size="14" font-weight="800">第 4 层 · AI 外发隐私脱敏网关</text>
      <text x="360" y="232" fill="#E0F2FE" font-size="13">发给云端大模型前剥离真实身份，对话中的身份证/手机号/银行卡自动替换为 [已脱敏]</text>

      <rect x="20" y="264" width="840" height="50" rx="12" fill="#15803D" />
      <text x="44" y="294" fill="#FFFFFF" font-size="14" font-weight="800">第 5 层 · 原始语音内存转写即焚</text>
      <text x="360" y="294" fill="#DCFCE7" font-size="13">老人说话录音仅在内存完成转写并立即销毁，服务器硬盘绝不保存任何原始声音文件</text>
    </svg>

    <!-- 5. 插件化 IoT 驱动与死信重放图 -->
    <svg
      v-else-if="props.name === 'iot-pipeline'"
      viewBox="0 0 880 300"
      role="img"
      aria-label="插件化 IoT 接入与死信重放体系"
    >
      <defs>
        <marker id="arr-5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0369A1" />
        </marker>
      </defs>
      <rect x="16" y="40" width="170" height="216" rx="16" fill="#FFFFFF" stroke="#0369A1" stroke-width="2" />
      <text x="101" y="72" text-anchor="middle" fill="#0369A1" font-size="14" font-weight="800">异构设备与通道</text>
      <text x="32" y="106" fill="#1F1A17" font-size="12.5">• 欧姆龙血压计 (含kPa)</text>
      <text x="32" y="132" fill="#1F1A17" font-size="12.5">• 智能手环 (心率/血氧)</text>
      <text x="32" y="158" fill="#1F1A17" font-size="12.5">• 毫米波跌倒雷达</text>
      <text x="32" y="184" fill="#1F1A17" font-size="12.5">• 手机 BLE / 云 Webhook</text>
      <text x="32" y="210" fill="#1F1A17" font-size="12.5">• 任意第三方标准 JSON</text>

      <rect x="220" y="24" width="214" height="248" rx="16" fill="#F0F9FF" stroke="#0369A1" stroke-width="2" />
      <text x="327" y="54" text-anchor="middle" fill="#0369A1" font-size="14" font-weight="800">DeviceDriverRegistry</text>
      <text x="327" y="74" text-anchor="middle" fill="#6E5D52" font-size="11.5">统一接口 /api/v1/iot/ingest/:driverKey</text>
      <rect x="236" y="90" width="182" height="28" rx="8" fill="#FFFFFF" stroke="#BAE6FD" />
      <text x="327" y="108" text-anchor="middle" fill="#1F1A17" font-size="12">generic_v1 / band_v1</text>
      <rect x="236" y="126" width="182" height="28" rx="8" fill="#FFFFFF" stroke="#BAE6FD" />
      <text x="327" y="144" text-anchor="middle" fill="#1F1A17" font-size="12">omron_bp (自动 kPa→mmHg)</text>
      <rect x="236" y="162" width="182" height="28" rx="8" fill="#FFFFFF" stroke="#BAE6FD" />
      <text x="327" y="180" text-anchor="middle" fill="#1F1A17" font-size="12">fall_radar (跌倒/滞留告警)</text>
      <rect x="236" y="198" width="182" height="54" rx="8" fill="#FFF4E5" stroke="#ED7A24" />
      <text x="327" y="220" text-anchor="middle" fill="#C85A11" font-size="12" font-weight="800">declarative_json (配置化接入)</text>
      <text x="327" y="238" text-anchor="middle" fill="#6E5D52" font-size="11">后台配好字段映射与倍率即上线</text>

      <!-- 成功分支 -->
      <rect x="476" y="24" width="386" height="114" rx="16" fill="#F0FDF4" stroke="#16A34A" stroke-width="2" />
      <text x="496" y="54" fill="#15803D" font-size="14" font-weight="800">解析成功 → 个体化医学阈值引擎</text>
      <text x="496" y="80" fill="#1F1A17" font-size="12.5">• 默认医学参考线 + 支持为每位老人单独调整报警线</text>
      <text x="496" y="102" fill="#1F1A17" font-size="12.5">• 写入标准化 iot_readings → 异常自动生成告警 + WS 秒推</text>
      <text x="496" y="124" fill="#15803D" font-size="11.5" font-weight="700">核心业务表与前端页面零改动即可接入全新品牌硬件</text>

      <!-- 死信重放分支 -->
      <rect x="476" y="158" width="386" height="114" rx="16" fill="#FEF2F2" stroke="#DC2626" stroke-width="2" />
      <text x="496" y="188" fill="#B91C1C" font-size="14" font-weight="800">解析失败 → 死信日志一键重放（数据零丢失）</text>
      <text x="496" y="214" fill="#1F1A17" font-size="12.5">• 厂商改字段导致失败时，原始报文完整留存 iot_ingest_logs</text>
      <text x="496" y="236" fill="#1F1A17" font-size="12.5">• 管理员在管理端修正映射规则后，点击「一键重放」补录入库</text>
      <text x="496" y="258" fill="#B91C1C" font-size="11.5" font-weight="700">杜绝硬件协议升级或字段拼写差异导致的体征丢失</text>

      <line x1="188" y1="148" x2="216" y2="148" stroke="#0369A1" stroke-width="2.5" marker-end="url(#arr-5)" />
      <line x1="436" y1="96" x2="472" y2="82" stroke="#16A34A" stroke-width="2.5" marker-end="url(#arr-5)" />
      <line x1="436" y1="198" x2="472" y2="214" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr-5)" />
    </svg>

    <!-- 6. 二期家庭边缘中枢演进图 -->
    <svg
      v-else
      viewBox="0 0 880 310"
      role="img"
      aria-label="二期软路由与 Home Assistant 家庭边缘中枢演进蓝图"
    >
      <defs>
        <marker id="arr-6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
        </marker>
      </defs>
      <!-- 家庭局域网大框 -->
      <rect x="18" y="20" width="540" height="270" rx="20" fill="#EFF6FF" stroke="#2563EB" stroke-width="2" stroke-dasharray="7 5" />
      <text x="38" y="48" fill="#1D4ED8" font-size="14.5" font-weight="800">
        老人家庭局域网（软路由 / 低功耗 ARM 盒子 Docker）
      </text>

      <rect x="38" y="72" width="150" height="196" rx="14" fill="#FFFFFF" stroke="#93C5FD" stroke-width="1.5" />
      <text x="113" y="102" text-anchor="middle" fill="#1F1A17" font-size="13.5" font-weight="800">居家多协议硬件</text>
      <text x="52" y="132" fill="#6E5D52" font-size="12">• Zigbee 门磁/水浸</text>
      <text x="52" y="156" fill="#6E5D52" font-size="12">• 蓝牙 BLE 血压/药盒</text>
      <text x="52" y="180" fill="#6E5D52" font-size="12">• 毫米波跌倒雷达</text>
      <text x="52" y="204" fill="#6E5D52" font-size="12">• Matter 空调/灯光</text>
      <text x="52" y="238" fill="#2563EB" font-size="11.5" font-weight="700">单户 5~20 台设备</text>

      <rect x="216" y="72" width="166" height="196" rx="14" fill="#FFFFFF" stroke="#2563EB" stroke-width="2" />
      <text x="299" y="102" text-anchor="middle" fill="#1D4ED8" font-size="13.5" font-weight="800">家庭边缘中枢</text>
      <rect x="230" y="118" width="138" height="54" rx="10" fill="#DBEAFE" />
      <text x="299" y="140" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">Home Assistant</text>
      <text x="299" y="158" text-anchor="middle" fill="#1E40AF" font-size="10.5">+ Zigbee2MQTT / BLE Proxy</text>
      <rect x="230" y="186" width="138" height="62" rx="10" fill="#FFF4E5" stroke="#ED7A24" />
      <text x="299" y="210" text-anchor="middle" fill="#C85A11" font-size="12" font-weight="800">AI-Nurse Edge Bridge</text>
      <text x="299" y="230" text-anchor="middle" fill="#6E5D52" font-size="10.5">断网状态下维持本地控制</text>

      <rect x="404" y="96" width="136" height="148" rx="14" fill="#FFFFFF" stroke="#ED7A24" stroke-width="2" />
      <text x="472" y="128" text-anchor="middle" fill="#C85A11" font-size="13.5" font-weight="800">老人端 App</text>
      <text x="472" y="156" text-anchor="middle" fill="#6E5D52" font-size="11.5">局域网低延迟直连</text>
      <text x="472" y="178" text-anchor="middle" fill="#6E5D52" font-size="11.5">毫秒级开关灯/空调</text>
      <text x="472" y="202" text-anchor="middle" fill="#16A34A" font-size="11.5" font-weight="700">支持断网本地运行</text>

      <!-- 右侧云端一期预留接口 -->
      <rect x="616" y="42" width="246" height="226" rx="18" fill="#1F1A17" />
      <text x="739" y="76" text-anchor="middle" fill="#FBD66B" font-size="14.5" font-weight="800">云端统一后台（一期已预留接口）</text>
      <rect x="634" y="96" width="210" height="44" rx="10" fill="#2B211C" />
      <text x="739" y="116" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">1. edge_hubs 边缘网关注册表</text>
      <text x="739" y="132" text-anchor="middle" fill="#D4C3B6" font-size="10.5">心跳过期与版本远程巡检</text>
      <rect x="634" y="150" width="210" height="44" rx="10" fill="#2B211C" />
      <text x="739" y="170" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">2. source_channel='edge_ha_hub'</text>
      <text x="739" y="186" text-anchor="middle" fill="#D4C3B6" font-size="10.5">无缝兼容局域网设备统一入库</text>
      <rect x="634" y="204" width="210" height="44" rx="10" fill="#2B211C" />
      <text x="739" y="224" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">3. HomeAssistantProvider 骨架</text>
      <text x="739" y="240" text-anchor="middle" fill="#D4C3B6" font-size="10.5">填 HA_URL &amp; TOKEN 零改即切</text>

      <line x1="190" y1="170" x2="212" y2="170" stroke="#2563EB" stroke-width="2" marker-end="url(#arr-6)" />
      <line x1="384" y1="170" x2="400" y2="170" stroke="#ED7A24" stroke-width="2" marker-end="url(#arr-6)" />
      <line x1="560" y1="155" x2="612" y2="155" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#arr-6)" />
      <text x="586" y="142" text-anchor="middle" fill="#1D4ED8" font-size="10.5" font-weight="700">脱敏上云</text>
    </svg>

    <figcaption v-if="props.caption" class="rm-diagram-cap">{{ props.caption }}</figcaption>
  </figure>
</template>

<style scoped>
.rm-diagram-box {
  margin: 20px 0 26px;
  padding: 16px;
  border-radius: 18px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  box-shadow: 0 8px 22px rgba(232, 125, 42, 0.06);
}

.rm-diagram-box svg {
  width: 100%;
  height: auto;
  display: block;
}

.rm-diagram-cap {
  margin-top: 10px;
  text-align: center;
  font-size: 13px;
  color: var(--vp-c-text-2);
  font-weight: 600;
}
</style>
