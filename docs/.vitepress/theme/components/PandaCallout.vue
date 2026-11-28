<script setup lang="ts">
import { withBase } from 'vitepress';

const props = withDefaults(
  defineProps<{
    image?: string;
    title: string;
    tone?: 'warm' | 'success' | 'warning' | 'danger';
  }>(),
  {
    image: 'nurse_welcome.png',
    tone: 'warm'
  }
);
</script>

<template>
  <div class="rm-panda-callout" :class="props.tone">
    <div class="rm-panda-avatar-box">
      <img :src="withBase(`/images/nurse/${props.image}`)" :alt="props.title" loading="lazy" />
    </div>
    <div class="rm-panda-content">
      <div class="rm-panda-title">{{ props.title }}</div>
      <div class="rm-panda-body">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.rm-panda-callout {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px 18px;
  margin: 18px 0;
  border-radius: 18px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  box-shadow: 0 8px 22px rgba(232, 125, 42, 0.07);
}

.rm-panda-callout.warm {
  background: #FFF9F2;
  border-color: #F8C89A;
}

.rm-panda-callout.success {
  background: #F0FDF4;
  border-color: #86EFAC;
}

.rm-panda-callout.warning {
  background: #FFFBEB;
  border-color: #FCD34D;
}

.rm-panda-callout.danger {
  background: #FEF2F2;
  border-color: #FCA5A5;
}

html.dark .rm-panda-callout {
  background: #2B211C;
  border-color: #4D3B31;
}

.rm-panda-avatar-box {
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  border-radius: 16px;
  background: #FFFFFF;
  border: 1.5px solid #F3E6D8;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}

.rm-panda-avatar-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.rm-panda-content {
  flex: 1;
  min-width: 0;
}

.rm-panda-title {
  font-size: 16px;
  font-weight: 800;
  color: var(--vp-c-text-1);
  margin-bottom: 6px;
}

.rm-panda-body {
  font-size: 14.5px;
  line-height: 1.68;
  color: var(--vp-c-text-2);
}

.rm-panda-body :deep(p:first-child) {
  margin-top: 0;
}

.rm-panda-body :deep(p:last-child) {
  margin-bottom: 0;
}

@media (max-width: 600px) {
  .rm-panda-callout {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>
