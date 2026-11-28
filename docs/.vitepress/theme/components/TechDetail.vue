<script setup lang="ts">
import { computed, ref } from 'vue';
import { wikiMode } from '../mode';

const props = withDefaults(
  defineProps<{
    title?: string;
    tags?: string[];
  }>(),
  {
    title: '技术规格说明',
    tags: () => []
  }
);

const localExpanded = ref(false);
const isOpen = computed(() => wikiMode.value === 'tech' || localExpanded.value);
</script>

<template>
  <div class="rm-tech-detail" :class="{ open: isOpen, 'tech-mode': wikiMode === 'tech' }">
    <button
      type="button"
      class="rm-tech-header"
      @click="localExpanded = !localExpanded"
    >
      <div class="rm-tech-title-row">
        <span class="rm-tech-pill">技术规格</span>
        <span class="rm-tech-title">{{ props.title }}</span>
        <div v-if="props.tags.length > 0" class="rm-tech-tags">
          <span v-for="tag in props.tags" :key="tag" class="rm-tech-tag">{{ tag }}</span>
        </div>
      </div>
      <span v-if="wikiMode !== 'tech'" class="rm-tech-chevron">
        {{ localExpanded ? '收起 ▾' : '展开技术规格 ▸' }}
      </span>
    </button>

    <div v-show="isOpen" class="rm-tech-body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.rm-tech-detail {
  margin: 14px 0 22px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.rm-tech-detail.open {
  border-color: rgba(237, 122, 36, 0.42);
  background: var(--vp-c-bg-elv);
  box-shadow: 0 6px 18px rgba(31, 26, 23, 0.05);
}

.rm-tech-detail.tech-mode {
  border-left: 4px solid var(--vp-c-brand-1);
}

.rm-tech-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: left;
  flex-wrap: wrap;
}

.rm-tech-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.rm-tech-pill {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: #1F1A17;
  color: #FBD66B;
  letter-spacing: 0.3px;
}

html.dark .rm-tech-pill {
  background: #F48C42;
  color: #1C1512;
}

.rm-tech-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.rm-tech-tags {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.rm-tech-tag {
  font-size: 11.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-3);
}

html.dark .rm-tech-tag {
  color: #FBD66B;
}

.rm-tech-chevron {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  white-space: nowrap;
}

.rm-tech-body {
  padding: 4px 16px 14px;
  border-top: 1px dashed var(--vp-c-border);
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.rm-tech-body :deep(p:first-child) {
  margin-top: 10px;
}

.rm-tech-body :deep(p:last-child),
.rm-tech-body :deep(ul:last-child) {
  margin-bottom: 2px;
}
</style>
