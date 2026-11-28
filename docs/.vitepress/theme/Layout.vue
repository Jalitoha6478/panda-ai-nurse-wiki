<script setup lang="ts">
import { onMounted } from 'vue';
import DefaultTheme from 'vitepress/theme';
import ModeSwitch from './components/ModeSwitch.vue';
import { initWikiMode, setWikiMode, wikiMode } from './mode';

const { Layout } = DefaultTheme;

onMounted(() => {
  initWikiMode();
});
</script>

<template>
  <Layout>
    <template #nav-bar-content-after>
      <div class="rm-nav-mode-wrap">
        <ModeSwitch />
      </div>
    </template>

    <template #doc-before>
      <div v-if="wikiMode === 'tech'" class="rm-tech-banner">
        <div class="rm-tech-banner-left">
          <span class="rm-tech-banner-dot" />
          <span>
            当前处于 <strong>「技术详解」</strong> 视图：已展开全部技术规格、数据表结构、接口契约与源码路径。
          </span>
        </div>
        <button type="button" class="rm-tech-banner-btn" @click="setWikiMode('business')">
          切换至业务概览
        </button>
      </div>
    </template>
  </Layout>
</template>

<style scoped>
.rm-nav-mode-wrap {
  display: flex;
  align-items: center;
  margin-left: 12px;
}
</style>
