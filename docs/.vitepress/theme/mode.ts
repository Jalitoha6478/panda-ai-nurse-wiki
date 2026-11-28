import { ref } from 'vue';

export type WikiMode = 'business' | 'tech';

const STORAGE_KEY = 'rmguard_wiki_view_mode';

export const wikiMode = ref<WikiMode>('business');

let initialized = false;

export function initWikiMode(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'business' || saved === 'tech') {
      wikiMode.value = saved;
    }
  } catch {
    // ignore storage errors
  }
}

export function setWikiMode(mode: WikiMode): void {
  wikiMode.value = mode;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // ignore
    }
  }
}

export function toggleWikiMode(): void {
  setWikiMode(wikiMode.value === 'business' ? 'tech' : 'business');
}
