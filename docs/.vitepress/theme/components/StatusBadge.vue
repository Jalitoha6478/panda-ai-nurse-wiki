<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  status: 'live' | 'dev' | 'planned';
  label?: string;
}>();

const text = computed(() => {
  if (props.label) return props.label;
  if (props.status === 'live') return '一期已实现';
  if (props.status === 'dev') return '规划与开发中（后台接口已就绪）';
  return '二期规划';
});
</script>

<template>
  <span class="rm-status-badge" :class="props.status">
    <span class="rm-dot" />
    <span>{{ text }}</span>
  </span>
</template>

<style scoped>
.rm-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
  vertical-align: middle;
}

.rm-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex-shrink: 0;
}

.rm-status-badge.live {
  background: #DCFCE7;
  color: #15803D;
  border: 1px solid #86EFAC;
}

.rm-status-badge.live .rm-dot {
  background: #16A34A;
}

.rm-status-badge.dev {
  background: #FEF3C7;
  color: #B45309;
  border: 1px solid #FCD34D;
}

.rm-status-badge.dev .rm-dot {
  background: #D97706;
}

.rm-status-badge.planned {
  background: #DBEAFE;
  color: #1D4ED8;
  border: 1px solid #93C5FD;
}

.rm-status-badge.planned .rm-dot {
  background: #2563EB;
}

html.dark .rm-status-badge.live {
  background: rgba(22, 163, 74, 0.2);
  color: #86EFAC;
  border-color: rgba(134, 239, 172, 0.35);
}

html.dark .rm-status-badge.dev {
  background: rgba(217, 119, 6, 0.22);
  color: #FCD34D;
  border-color: rgba(252, 211, 77, 0.35);
}

html.dark .rm-status-badge.planned {
  background: rgba(37, 99, 235, 0.22);
  color: #93C5FD;
  border-color: rgba(147, 197, 253, 0.35);
}
</style>
