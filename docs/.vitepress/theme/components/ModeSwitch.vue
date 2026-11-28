<script setup lang="ts">
import { setWikiMode, wikiMode } from '../mode';
</script>

<template>
  <div class="rm-mode-switch" role="group" aria-label="文档视图切换">
    <button
      type="button"
      class="rm-mode-btn"
      :class="{ active: wikiMode === 'business' }"
      title="默认视图：侧重业务流程与产品功能说明"
      @click="setWikiMode('business')"
    >
      业务概览
    </button>
    <button
      type="button"
      class="rm-mode-btn"
      :class="{ active: wikiMode === 'tech' }"
      title="展开全部技术规格、数据表、接口与源码路径"
      @click="setWikiMode('tech')"
    >
      技术详解
    </button>
  </div>
</template>

<style scoped>
.rm-mode-switch {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  gap: 2px;
}

.rm-mode-btn {
  border: none;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.16s ease;
}

.rm-mode-btn:hover {
  color: var(--vp-c-text-1);
}

.rm-mode-btn.active {
  background: var(--vp-c-brand-1);
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(237, 122, 36, 0.28);
}

@media (max-width: 768px) {
  .rm-mode-btn {
    padding: 3px 7px;
    font-size: 11px;
  }
}
</style>
