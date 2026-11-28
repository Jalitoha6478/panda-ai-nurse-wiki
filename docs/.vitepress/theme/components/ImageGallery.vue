<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { withBase } from 'vitepress';

export interface GalleryItem {
  src: string;
  title: string;
  caption: string;
  badge?: string;
}

const props = defineProps<{
  items: GalleryItem[];
  columns?: 2 | 3;
}>();

const activeIndex = ref<number | null>(null);

const activeItem = computed(() => {
  if (activeIndex.value === null) return null;
  return props.items[activeIndex.value] ?? null;
});

function open(idx: number) {
  activeIndex.value = idx;
}

function close() {
  activeIndex.value = null;
}

function prev() {
  if (activeIndex.value === null) return;
  activeIndex.value = (activeIndex.value - 1 + props.items.length) % props.items.length;
}

function next() {
  if (activeIndex.value === null) return;
  activeIndex.value = (activeIndex.value + 1) % props.items.length;
}

function onKeydown(e: KeyboardEvent) {
  if (activeIndex.value === null) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') prev();
  if (e.key === 'ArrowRight') next();
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', onKeydown);
  }
});

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeydown);
  }
});
</script>

<template>
  <div class="rm-gallery" :class="`cols-${props.columns ?? 3}`">
    <button
      v-for="(item, idx) in props.items"
      :key="item.src"
      type="button"
      class="rm-gallery-card"
      @click="open(idx)"
    >
      <div class="rm-gallery-thumb">
        <img :src="withBase(item.src)" :alt="item.title" loading="lazy" />
        <span class="rm-gallery-zoom">点击放大</span>
        <span v-if="item.badge" class="rm-gallery-badge">{{ item.badge }}</span>
      </div>
      <div class="rm-gallery-meta">
        <div class="rm-gallery-title">{{ item.title }}</div>
        <div class="rm-gallery-caption">{{ item.caption }}</div>
      </div>
    </button>
  </div>

  <Teleport to="body" v-if="activeItem">
    <div class="rm-lightbox" role="dialog" aria-modal="true" @click.self="close">
      <button type="button" class="rm-lb-close" aria-label="关闭大图" @click="close">✕</button>
      <button type="button" class="rm-lb-nav prev" aria-label="上一张" @click="prev">‹</button>
      <div class="rm-lb-stage">
        <img :src="withBase(activeItem.src)" :alt="activeItem.title" />
        <div class="rm-lb-info">
          <div class="rm-lb-title">
            {{ activeItem.title }}
            <span class="rm-lb-count">({{ (activeIndex ?? 0) + 1 }} / {{ props.items.length }})</span>
          </div>
          <div class="rm-lb-caption">{{ activeItem.caption }}</div>
        </div>
      </div>
      <button type="button" class="rm-lb-nav next" aria-label="下一张" @click="next">›</button>
    </div>
  </Teleport>
</template>

<style scoped>
.rm-gallery {
  display: grid;
  gap: 16px;
  margin: 18px 0 26px;
}

.rm-gallery.cols-3 {
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}

.rm-gallery.cols-2 {
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}

.rm-gallery-card {
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 0;
  border-radius: 16px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(232, 125, 42, 0.06);
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}

.rm-gallery-card:hover {
  transform: translateY(-3px);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 12px 26px rgba(232, 125, 42, 0.14);
}

.rm-gallery-thumb {
  position: relative;
  aspect-ratio: 16 / 10;
  background: #FBF1E6;
  overflow: hidden;
  border-bottom: 1px solid var(--vp-c-border);
}

.rm-gallery-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}

.rm-gallery-zoom {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  background: rgba(31, 26, 23, 0.72);
  color: #fff;
  opacity: 0;
  transition: opacity 0.18s ease;
}

.rm-gallery-card:hover .rm-gallery-zoom {
  opacity: 1;
}

.rm-gallery-badge {
  position: absolute;
  left: 10px;
  top: 10px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  background: rgba(237, 122, 36, 0.92);
  color: #fff;
}

.rm-gallery-meta {
  padding: 12px 14px 14px;
}

.rm-gallery-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 4px;
}

.rm-gallery-caption {
  font-size: 13px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.rm-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(15, 11, 9, 0.88);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.rm-lb-stage {
  max-width: 1120px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.rm-lb-stage img {
  max-width: 100%;
  max-height: 76vh;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  background: #fff;
}

.rm-lb-info {
  text-align: center;
  color: #fff;
  max-width: 780px;
}

.rm-lb-title {
  font-size: 17px;
  font-weight: 700;
}

.rm-lb-count {
  font-size: 13px;
  color: #FBD66B;
  margin-left: 6px;
}

.rm-lb-caption {
  margin-top: 4px;
  font-size: 14px;
  color: #E7DDD6;
}

.rm-lb-close,
.rm-lb-nav {
  position: fixed;
  border: none;
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
  cursor: pointer;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s ease;
}

.rm-lb-close:hover,
.rm-lb-nav:hover {
  background: rgba(237, 122, 36, 0.9);
}

.rm-lb-close {
  top: 20px;
  right: 24px;
  width: 42px;
  height: 42px;
  font-size: 18px;
}

.rm-lb-nav {
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
  font-size: 28px;
}

.rm-lb-nav.prev {
  left: 20px;
}

.rm-lb-nav.next {
  right: 20px;
}
</style>
