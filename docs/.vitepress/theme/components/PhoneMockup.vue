<script setup lang="ts">
import { ref } from 'vue';
import { withBase } from 'vitepress';

type ScreenKey = 'pairing' | 'companion' | 'home' | 'lockscreen' | 'verify';

const activeScreen = ref<ScreenKey>('companion');
const pairTab = ref<'qr' | 'phone' | 'code'>('code');
const lockActionMsg = ref('');
const quickAckDone = ref(false);

const screens: Array<{ key: ScreenKey; label: string; sub: string }> = [
  { key: 'companion', label: '① 语音陪伴首页', sub: '日常交互与智能家居控制' },
  { key: 'home', label: '② 今日健康规划', sub: '体征监测与提醒确认' },
  { key: 'lockscreen', label: '③ 锁屏提醒界面', sub: '息屏亮屏与语音播报' },
  { key: 'pairing', label: '④ 登录与设备绑定', sub: '三种适老化接入方式' },
  { key: 'verify', label: '⑤ 锁屏权限自检', sub: '五项权限检测与 15 秒实测' }
];

function triggerLockDemo(action: 'ack' | 'snooze') {
  lockActionMsg.value =
    action === 'ack'
      ? '已记录「我已完成」，并写入本地离线队列，恢复网络后自动同步至后台。'
      : '已设置「10 分钟后再提醒我」，系统级闹钟已重新注册。';
}
</script>

<template>
  <div class="rm-phone-showcase">
    <div class="rm-phone-tabs" role="tablist">
      <button
        v-for="s in screens"
        :key="s.key"
        type="button"
        class="rm-phone-tab"
        :class="{ active: activeScreen === s.key }"
        @click="activeScreen = s.key; lockActionMsg = ''"
      >
        <span class="rm-tab-title">{{ s.label }}</span>
        <span class="rm-tab-sub">{{ s.sub }}</span>
      </button>
    </div>

    <div class="rm-phone-stage">
      <!-- 1:1 仿真安卓机壳 -->
      <div class="rm-device-frame" :class="{ 'dark-screen': activeScreen === 'lockscreen' }">
        <div class="rm-device-notch">
          <span class="rm-speaker" />
          <span class="rm-camera" />
        </div>

        <!-- 屏幕 1：暖阳语音陪伴首页 (VoiceCompanionPage) -->
        <div v-if="activeScreen === 'companion'" class="rm-screen rm-canvas">
          <div class="rm-warm-arc-bg">
            <div class="rm-status-row">
              <span>09:30</span>
              <span>5G · 电量 92%</span>
            </div>
            <div class="rm-hero-greet-row">
              <div>
                <div class="rm-hero-greet">早上好，♡<br />张爷爷</div>
                <div class="rm-weather-pill">北京 · 晴 18°C · 适宜散步</div>
              </div>
            </div>
          </div>

          <div class="rm-hero-float-wrap">
            <img
              class="rm-peek-panda"
              :src="withBase('/images/nurse/nurse_peek_bar.png')"
              alt="小熊猫 AI 护士顶栏形象"
            />
            <div class="rm-hero-float-card">
              <div class="rm-vitals-mini">
                <div class="rm-heart-dot">♥</div>
                <div class="rm-vital-col">
                  <span class="rm-mini-lbl">心率</span>
                  <span class="rm-mini-val">72 <small>次/分</small></span>
                </div>
                <div class="rm-v-sep" />
                <div class="rm-vital-col">
                  <span class="rm-mini-lbl">血压 <span class="rm-badge-warn">偏高</span></span>
                  <span class="rm-mini-val">142/88</span>
                </div>
              </div>
              <div class="rm-card-divider" />
              <div class="rm-next-task-row">
                <span class="rm-time-tag">08:00</span>
                <span class="rm-task-name">服用氨氯地平片 5mg</span>
                <button
                  type="button"
                  class="rm-mini-ack"
                  :class="{ done: quickAckDone }"
                  @click="quickAckDone = !quickAckDone"
                >
                  {{ quickAckDone ? '✓ 已确认' : '✓ 我已完成' }}
                </button>
              </div>
            </div>
          </div>

          <div class="rm-chat-stream">
            <div class="rm-bubble elder">把卧室空调调到16度</div>
            <div class="rm-bubble nurse">
              <div class="rm-bubble-head">
                <img :src="withBase('/images/nurse/nurse_checkup.png')" alt="小熊猫AI护士" />
                <span>小熊猫AI护士</span>
              </div>
              <div class="rm-bubble-text">
                张爷爷，您要求的 16 度偏冷容易着凉，已为您安全调整到 <strong>20 度</strong>。
              </div>
              <div class="rm-sh-card">
                <span>卧室空调 · 温度安全限幅</span>
                <span class="rm-sh-badge">已限幅至 20°C</span>
              </div>
            </div>
            <div class="rm-bubble elder">帮我把门锁打开</div>
            <div class="rm-bubble nurse">
              <div class="rm-bubble-head">
                <img :src="withBase('/images/nurse/nurse_idle.png')" alt="小熊猫AI护士" />
                <span>小熊猫AI护士</span>
              </div>
              <div class="rm-bubble-text">
                该操作涉及入户门锁，为保障您的居家安全，请点击下方按钮二次确认后再执行。
              </div>
              <div class="rm-sh-confirm-btn">点击二次确认开锁</div>
            </div>
          </div>

          <div class="rm-voice-dock">
            <div class="rm-hold-talk">按住说话（支持文字输入与快捷短语）</div>
          </div>
          <div class="rm-bottom-nav">
            <span class="active" @click="activeScreen = 'companion'">首页</span>
            <span @click="activeScreen = 'home'">今日规划 <em>2</em></span>
            <span @click="activeScreen = 'verify'">我的</span>
          </div>
        </div>

        <!-- 屏幕 2：今日健康规划 (ElderHomePage) -->
        <div v-else-if="activeScreen === 'home'" class="rm-screen rm-canvas">
          <div class="rm-warm-header">
            <div class="rm-status-row">
              <span>09:30</span>
              <span>已注册锁屏闹钟 5 项</span>
            </div>
            <div class="rm-plan-head">
              <div>
                <div class="rm-plan-title">今日健康规划</div>
                <div class="rm-plan-sub">已完成 2 / 5 项 · 北京 晴 18°C</div>
                <div class="rm-speak-pill">语音播报今日安排</div>
              </div>
              <img :src="withBase('/images/nurse/nurse_checkup.png')" class="rm-head-panda" alt="巡检形象" />
            </div>
            <div class="rm-progress-track"><div class="rm-progress-fill" style="width: 40%" /></div>
          </div>

          <div class="rm-home-body">
            <div class="rm-vital-grid">
              <div class="rm-vital-box">
                <div class="rm-vb-top"><span>血压</span><em class="warn">偏高</em></div>
                <div class="rm-vb-val">142/88 <small>mmHg</small></div>
              </div>
              <div class="rm-vital-box">
                <div class="rm-vb-top"><span>心率</span><em class="ok">正常</em></div>
                <div class="rm-vb-val">72 <small>次/分</small></div>
              </div>
              <div class="rm-vital-box">
                <div class="rm-vb-top"><span>空腹血糖</span><em class="ok">正常</em></div>
                <div class="rm-vb-val">6.4 <small>mmol/L</small></div>
              </div>
              <div class="rm-vital-box">
                <div class="rm-vb-top"><span>血氧</span><em class="ok">正常</em></div>
                <div class="rm-vb-val">97 <small>%</small></div>
              </div>
            </div>

            <div class="rm-next-card">
              <div class="rm-nc-head">
                <img :src="withBase('/images/nurse/nurse_medicine.png')" alt="用药提醒形象" />
                <div>
                  <div class="rm-nc-time">下一项提醒（12:30）</div>
                  <div class="rm-nc-title">午饭后服用二甲双胍片 0.5g</div>
                </div>
              </div>
              <div class="rm-nc-actions">
                <button type="button" class="rm-btn-green">我已完成</button>
                <button type="button" class="rm-btn-amber">稍后提醒</button>
              </div>
            </div>

            <div class="rm-sos-btn">一键紧急求助（立即通知家人）</div>
          </div>

          <div class="rm-bottom-nav">
            <span @click="activeScreen = 'companion'">首页</span>
            <span class="active" @click="activeScreen = 'home'">今日规划 <em>2</em></span>
            <span @click="activeScreen = 'verify'">我的</span>
          </div>
        </div>

        <!-- 屏幕 3：原生锁屏息屏亮屏强提醒 (LockScreenReminderActivity.kt) -->
        <div v-else-if="activeScreen === 'lockscreen'" class="rm-screen rm-lock-bg">
          <div class="rm-lock-img-box">
            <img :src="withBase('/images/nurse/nurse_alarm_reminder.png')" alt="锁屏提醒形象" />
          </div>
          <div class="rm-lock-badge">小熊猫AI护士 · 贴心提醒</div>
          <div class="rm-lock-title">按医嘱服用氨氯地平片（5mg）</div>
          <div class="rm-lock-body">
            张爷爷您好，现在是早上8点了，请用温开水早饭后服用氨氯地平片5毫克。
          </div>

          <button type="button" class="rm-lock-ack" @click="triggerLockDemo('ack')">
            我已完成
          </button>
          <button type="button" class="rm-lock-snooze" @click="triggerLockDemo('snooze')">
            10 分钟后再提醒我
          </button>

          <div v-if="lockActionMsg" class="rm-lock-toast">{{ lockActionMsg }}</div>
          <div v-else class="rm-lock-foot">
            基于系统精确闹钟与 USAGE_ALARM 音频通道触发
          </div>
        </div>

        <!-- 屏幕 4：扫码与配对登录页 (PairingPage) -->
        <div v-else-if="activeScreen === 'pairing'" class="rm-screen rm-canvas">
          <div class="rm-warm-header center">
            <div class="rm-status-row">
              <span>09:30</span>
              <span class="rm-glass-chip">服务器设置</span>
            </div>
            <img :src="withBase('/images/nurse/nurse_welcome.png')" class="rm-pair-panda" alt="欢迎形象" />
            <div class="rm-plan-title" style="text-align: center">小熊猫AI护士</div>
            <div class="rm-plan-sub" style="text-align: center">
              仅需手机号 + 扫码，即可开通并绑定云端健康档案
            </div>
          </div>

          <div class="rm-pair-card">
            <div class="rm-chip-row">
              <button type="button" :class="{ active: pairTab === 'qr' }" @click="pairTab = 'qr'">
                扫码注册
              </button>
              <button
                type="button"
                :class="{ active: pairTab === 'phone' }"
                @click="pairTab = 'phone'"
              >
                手机号登录
              </button>
              <button
                type="button"
                :class="{ active: pairTab === 'code' }"
                @click="pairTab = 'code'"
              >
                配对码
              </button>
            </div>

            <div v-if="pairTab === 'code'" class="rm-pair-content">
              <div class="rm-pair-tip">请输入家人或管理员提供的 6 位数字配对码</div>
              <div class="rm-code-box">8 8 8 6 6 6</div>
              <div class="rm-btn-orange">绑定并开始使用</div>
              <div class="rm-btn-outline">一键进入演示老人（张爷爷 888666）</div>
            </div>

            <div v-else-if="pairTab === 'qr'" class="rm-pair-content">
              <div class="rm-scan-btn">打开相机扫描注册二维码</div>
              <div class="rm-fake-input">11 位手机号码（必填）</div>
              <div class="rm-fake-input">长辈称呼（选填，如 张爷爷）</div>
              <div class="rm-btn-orange">扫码注册并登录</div>
            </div>

            <div v-else class="rm-pair-content">
              <div class="rm-pair-tip">输入社区采集或管理员提前建档的手机号</div>
              <div class="rm-fake-input">138 1234 5678</div>
              <div class="rm-btn-orange">手机号一键登录</div>
            </div>
          </div>
        </div>

        <!-- 屏幕 5：真机锁屏五项权限自检 (LockscreenVerifyPage) -->
        <div v-else class="rm-screen rm-canvas">
          <div class="rm-verify-bar">真机锁屏语音播报自检</div>
          <div class="rm-verify-body">
            <div class="rm-verify-info">
              当前设备：Xiaomi 14 (Android 14 / HyperOS)<br />
              请确认以下 5 项权限均处于开启状态后进行息屏实测：
            </div>
            <div class="rm-perm-item">1. 通知显示权限（已开启）</div>
            <div class="rm-perm-item">2. 麦克风语音识别权限（已开启）</div>
            <div class="rm-perm-item">3. 精确闹钟唤醒权限 (已开启)</div>
            <div class="rm-perm-item">4. 锁屏全屏弹窗权限 (已开启)</div>
            <div class="rm-perm-item">5. 忽略电池优化白名单 (已开启)</div>

            <div class="rm-btn-orange" style="margin-top: 8px">
              预约 15 秒后锁屏自动播报测试
            </div>
            <div class="rm-verify-log">
              最近实测记录：触发偏差 <strong>142 ms</strong> · 息屏状态下已自动点亮屏幕并完成语音播报。
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧适老化交互规范说明 -->
      <div class="rm-phone-notes">
        <div class="rm-note-card">
          <div class="rm-note-tag">适老化交互规范（基于源码还原）</div>
          <h4>老人端界面设计约束</h4>
          <ul>
            <li><strong>字号与触控区规范</strong>：正文最小字号为 <code>22sp</code>，标题最高 <code>36sp</code>；所有主要操作按钮最小高度为 <code>64dp</code>，锁屏确认按钮高度为 <code>76dp–80dp</code>。</li>
            <li><strong>色彩与对比度</strong>：采用暖奶白背景（<code>#FFF8F2</code>）与高对比深暖棕文字，常规文本对比度不低于 <code>7:1</code>；锁屏提醒页切换至深色背景（<code>#1C1512</code>）配白色与金色文字。</li>
            <li><strong>角色状态联动</strong>：界面内置 11 套小熊猫状态插图，随倾听、思考、提醒、家居控制、表扬及紧急响应等状态自动切换。</li>
            <li><strong>多模式登录接入</strong>：支持二维码扫码注册、已建档手机号免密登录及 6 位数字配对码绑定。</li>
          </ul>
        </div>
        <div class="rm-note-card highlight">
          <div class="rm-note-tag">交互说明</div>
          <p>
            可通过上方标签切换查看 5 个核心页面布局；在 <strong>「③ 锁屏提醒界面」</strong> 可点击操作按钮查看离线队列与延后提醒状态反馈。
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rm-phone-showcase {
  margin: 20px 0 28px;
}

.rm-phone-tabs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 8px;
  margin-bottom: 18px;
}

.rm-phone-tab {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  cursor: pointer;
  text-align: left;
  transition: all 0.16s ease;
}

.rm-phone-tab:hover {
  border-color: var(--vp-c-brand-2);
}

.rm-phone-tab.active {
  background: #FFF4E5;
  border-color: #ED7A24;
  box-shadow: 0 4px 14px rgba(237, 122, 36, 0.14);
}

html.dark .rm-phone-tab.active {
  background: rgba(237, 122, 36, 0.18);
}

.rm-tab-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.rm-tab-sub {
  font-size: 11px;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}

.rm-phone-stage {
  display: grid;
  grid-template-columns: 330px 1fr;
  gap: 24px;
  align-items: start;
}

@media (max-width: 820px) {
  .rm-phone-stage {
    grid-template-columns: 1fr;
    justify-items: center;
  }
}

.rm-device-frame {
  width: 320px;
  height: 640px;
  border-radius: 36px;
  padding: 10px;
  background: #1F1A17;
  box-shadow: 0 22px 48px rgba(31, 26, 23, 0.25), inset 0 0 0 2px #4A3D36;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  user-select: none;
}

.rm-device-notch {
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
}

.rm-speaker {
  width: 44px;
  height: 4px;
  border-radius: 99px;
  background: #3B302A;
}

.rm-camera {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2C221E;
}

.rm-screen {
  flex: 1;
  border-radius: 26px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
  color: #1F1A17;
}

.rm-canvas {
  background: #FFF8F2;
}

.rm-warm-arc-bg {
  background: linear-gradient(135deg, #F28A40 0%, #F6AB4C 56%, #F9D058 100%);
  padding: 8px 14px 36px;
  border-bottom-left-radius: 22px;
  border-bottom-right-radius: 22px;
  color: #fff;
}

.rm-warm-header {
  background: linear-gradient(135deg, #F28A40 0%, #F6AB4C 56%, #F9D058 100%);
  padding: 8px 14px 14px;
  border-bottom-left-radius: 22px;
  border-bottom-right-radius: 22px;
  color: #fff;
}

.rm-status-row {
  display: flex;
  justify-content: space-between;
  font-size: 10.5px;
  font-weight: 600;
  opacity: 0.92;
  margin-bottom: 8px;
}

.rm-hero-greet {
  font-size: 20px;
  font-weight: 800;
  line-height: 1.2;
}

.rm-weather-pill {
  display: inline-block;
  margin-top: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.25);
  font-size: 11px;
  font-weight: 600;
}

.rm-hero-float-wrap {
  position: relative;
  margin: -24px 12px 6px;
}

.rm-peek-panda {
  position: absolute;
  right: 8px;
  top: -50px;
  width: 86px;
  height: 62px;
  object-fit: contain;
  pointer-events: none;
}

.rm-hero-float-card {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 10px 12px;
  border: 1.5px solid #F3E6D8;
  box-shadow: 0 8px 20px rgba(217, 119, 36, 0.16);
}

.rm-vitals-mini {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rm-heart-dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #FFF4E5;
  border: 1.5px solid #F48C42;
  color: #ED7A24;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rm-vital-col {
  display: flex;
  flex-direction: column;
}

.rm-mini-lbl {
  font-size: 10.5px;
  color: #6E5D52;
  font-weight: 600;
}

.rm-mini-val {
  font-size: 16px;
  font-weight: 800;
  color: #1F1A17;
}

.rm-mini-val small {
  font-size: 10px;
  font-weight: 600;
  color: #8C7B70;
}

.rm-badge-warn {
  background: #FEF3C7;
  color: #B45309;
  font-size: 9.5px;
  padding: 0 5px;
  border-radius: 99px;
}

.rm-v-sep {
  width: 1px;
  height: 22px;
  background: #F3E6D8;
  margin: 0 4px;
}

.rm-card-divider {
  height: 1px;
  background: #F3E6D8;
  margin: 8px 0;
}

.rm-next-task-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.rm-time-tag {
  background: #FFEDD5;
  color: #C85A11;
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 99px;
}

.rm-task-name {
  flex: 1;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rm-mini-ack {
  border: none;
  background: #16A34A;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 99px;
  cursor: pointer;
}

.rm-mini-ack.done {
  background: #6E5D52;
}

.rm-chat-stream {
  flex: 1;
  padding: 6px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
}

.rm-bubble {
  max-width: 88%;
  padding: 8px 10px;
  border-radius: 14px;
  font-size: 12px;
  line-height: 1.45;
}

.rm-bubble.elder {
  align-self: flex-end;
  background: #FFE8D2;
  border: 1px solid #F8C89A;
}

.rm-bubble.nurse {
  align-self: flex-start;
  background: #FFFFFF;
  border: 1px solid #F3E6D8;
}

.rm-bubble-head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  font-size: 11.5px;
  color: #C85A11;
  margin-bottom: 4px;
}

.rm-bubble-head img {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #F3E6D8;
}

.rm-sh-card {
  margin-top: 6px;
  padding: 5px 8px;
  border-radius: 8px;
  background: #FFF4E5;
  font-size: 10.5px;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.rm-sh-badge {
  background: #D97706;
  color: #fff;
  padding: 1px 6px;
  border-radius: 99px;
  font-size: 9.5px;
}

.rm-sh-confirm-btn {
  margin-top: 6px;
  padding: 6px 10px;
  border-radius: 10px;
  background: #DC2626;
  color: #fff;
  font-size: 11.5px;
  font-weight: 700;
  text-align: center;
}

.rm-voice-dock {
  padding: 6px 12px 8px;
}

.rm-hold-talk {
  background: linear-gradient(135deg, #F28A40 0%, #ED7A24 100%);
  color: #fff;
  font-size: 12.5px;
  font-weight: 800;
  text-align: center;
  padding: 10px;
  border-radius: 14px;
  box-shadow: 0 6px 14px rgba(237, 122, 36, 0.28);
}

.rm-bottom-nav {
  height: 46px;
  background: #FFFFFF;
  border-top: 1px solid #F3E6D8;
  display: flex;
  align-items: center;
  justify-content: space-around;
  font-size: 11.5px;
  font-weight: 600;
  color: #8C7B70;
}

.rm-bottom-nav span {
  cursor: pointer;
  padding: 4px 6px;
}

.rm-bottom-nav span.active {
  color: #ED7A24;
  font-weight: 800;
}

.rm-bottom-nav em {
  font-style: normal;
  background: #ED7A24;
  color: #fff;
  font-size: 9.5px;
  padding: 0 5px;
  border-radius: 99px;
  margin-left: 2px;
}

.rm-plan-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.rm-plan-title {
  font-size: 19px;
  font-weight: 800;
}

.rm-plan-sub {
  font-size: 11.5px;
  opacity: 0.94;
  margin-top: 2px;
}

.rm-speak-pill {
  display: inline-block;
  margin-top: 8px;
  padding: 4px 10px;
  border-radius: 99px;
  background: #fff;
  color: #ED7A24;
  font-size: 11.5px;
  font-weight: 800;
}

.rm-head-panda {
  width: 64px;
  height: 64px;
  object-fit: contain;
}

.rm-progress-track {
  margin-top: 10px;
  height: 6px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.32);
  overflow: hidden;
}

.rm-progress-fill {
  height: 100%;
  background: #FFFFFF;
  border-radius: 99px;
}

.rm-home-body {
  flex: 1;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
}

.rm-vital-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.rm-vital-box {
  background: #fff;
  border: 1.5px solid #F3E6D8;
  border-radius: 14px;
  padding: 8px 10px;
}

.rm-vb-top {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: #6E5D52;
  font-weight: 600;
}

.rm-vb-top em {
  font-style: normal;
  font-size: 10px;
  font-weight: 700;
  padding: 0 6px;
  border-radius: 99px;
}

.rm-vb-top em.warn {
  background: #FEF3C7;
  color: #B45309;
}

.rm-vb-top em.ok {
  background: #DCFCE7;
  color: #15803D;
}

.rm-vb-val {
  margin-top: 4px;
  font-size: 18px;
  font-weight: 800;
}

.rm-vb-val small {
  font-size: 10px;
  color: #8C7B70;
}

.rm-next-card {
  background: #FFF4E5;
  border: 1.5px solid #F48C42;
  border-radius: 16px;
  padding: 10px;
}

.rm-nc-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rm-nc-head img {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.rm-nc-time {
  font-size: 11px;
  font-weight: 700;
  color: #C85A11;
}

.rm-nc-title {
  font-size: 14px;
  font-weight: 800;
}

.rm-nc-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 8px;
}

.rm-btn-green {
  border: none;
  border-radius: 10px;
  background: #16A34A;
  color: #fff;
  font-weight: 800;
  font-size: 13px;
  padding: 9px 6px;
}

.rm-btn-amber {
  border: none;
  border-radius: 10px;
  background: #D97706;
  color: #fff;
  font-weight: 800;
  font-size: 13px;
  padding: 9px 6px;
}

.rm-sos-btn {
  margin-top: auto;
  background: #DC2626;
  color: #fff;
  text-align: center;
  font-size: 14px;
  font-weight: 800;
  padding: 13px 10px;
  border-radius: 14px;
}

.rm-lock-bg {
  background: #1C1512;
  color: #FFFFFF;
  padding: 28px 18px 20px;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.rm-lock-img-box {
  width: 104px;
  height: 104px;
  border-radius: 22px;
  background: #2B211C;
  border: 2px solid #F48C42;
  padding: 8px;
  margin-bottom: 14px;
}

.rm-lock-img-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.rm-lock-badge {
  color: #FBD66B;
  font-size: 14px;
  font-weight: 700;
}

.rm-lock-title {
  margin-top: 10px;
  font-size: 20px;
  font-weight: 800;
  line-height: 1.3;
}

.rm-lock-body {
  margin-top: 10px;
  margin-bottom: 24px;
  font-size: 14.5px;
  line-height: 1.55;
  color: #E7DDD6;
}

.rm-lock-ack {
  width: 100%;
  height: 56px;
  border: none;
  border-radius: 14px;
  background: #16A34A;
  color: #fff;
  font-size: 18px;
  font-weight: 800;
  cursor: pointer;
  margin-bottom: 12px;
}

.rm-lock-snooze {
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 14px;
  background: #D97706;
  color: #fff;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}

.rm-lock-toast {
  margin-top: 14px;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(22, 163, 74, 0.22);
  border: 1px solid #86EFAC;
  color: #DCFCE7;
  font-size: 11.5px;
  line-height: 1.4;
}

.rm-lock-foot {
  margin-top: 14px;
  font-size: 11px;
  color: #9E8B7E;
}

.rm-glass-chip {
  padding: 2px 8px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.24);
}

.rm-pair-panda {
  width: 78px;
  height: 78px;
  object-fit: contain;
  margin: 0 auto 4px;
}

.rm-pair-card {
  margin: 14px 12px;
  padding: 14px;
  border-radius: 18px;
  background: #fff;
  border: 1.5px solid #F3E6D8;
}

.rm-chip-row {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-bottom: 14px;
}

.rm-chip-row button {
  border: 1px solid #E4D2C1;
  background: #fff;
  padding: 5px 10px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.rm-chip-row button.active {
  background: #FFEDD5;
  border-color: #ED7A24;
  color: #C85A11;
}

.rm-pair-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.rm-pair-tip {
  font-size: 13px;
  color: #6E5D52;
  text-align: center;
}

.rm-code-box {
  border: 1.5px solid #ED7A24;
  border-radius: 12px;
  padding: 12px;
  text-align: center;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 3px;
  background: #FFF8F2;
}

.rm-btn-orange {
  background: #ED7A24;
  color: #fff;
  text-align: center;
  font-size: 14px;
  font-weight: 800;
  padding: 12px;
  border-radius: 12px;
}

.rm-btn-outline {
  border: 1.5px solid #ED7A24;
  background: #FFF4E5;
  color: #C85A11;
  text-align: center;
  font-size: 12.5px;
  font-weight: 700;
  padding: 10px;
  border-radius: 12px;
}

.rm-scan-btn {
  border: 1.5px solid #F48C42;
  background: #FFF4E5;
  color: #C85A11;
  text-align: center;
  font-size: 13.5px;
  font-weight: 800;
  padding: 12px;
  border-radius: 12px;
}

.rm-fake-input {
  border: 1px solid #E4D2C1;
  background: #FFF8F2;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 12.5px;
  color: #6E5D52;
}

.rm-verify-bar {
  background: #ED7A24;
  color: #fff;
  padding: 12px 14px;
  font-size: 15px;
  font-weight: 800;
}

.rm-verify-body {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rm-verify-info {
  background: #DBEAFE;
  color: #1E3A8A;
  padding: 10px;
  border-radius: 10px;
  font-size: 11.5px;
  line-height: 1.45;
}

.rm-perm-item {
  background: #fff;
  border: 1.5px solid #16A34A;
  border-radius: 10px;
  padding: 9px 10px;
  font-size: 12.5px;
  font-weight: 700;
  color: #15803D;
}

.rm-verify-log {
  background: #fff;
  border: 1px solid #F3E6D8;
  border-radius: 10px;
  padding: 10px;
  font-size: 12px;
  line-height: 1.5;
  color: #1F1A17;
}

.rm-phone-notes {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.rm-note-card {
  background: var(--vp-c-bg-elv);
  border: 1.5px solid var(--vp-c-border);
  border-radius: 18px;
  padding: 18px 20px;
  box-shadow: 0 6px 18px rgba(232, 125, 42, 0.06);
}

.rm-note-card.highlight {
  background: var(--vp-c-bg-soft);
  border-color: rgba(237, 122, 36, 0.4);
}

.rm-note-tag {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--vp-c-brand-3);
  background: var(--vp-c-brand-soft);
  padding: 2px 9px;
  border-radius: 99px;
  margin-bottom: 8px;
}

.rm-note-card h4 {
  margin: 0 0 10px;
  font-size: 16px;
}

.rm-note-card ul {
  margin: 0;
  padding-left: 18px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.rm-note-card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}
</style>
