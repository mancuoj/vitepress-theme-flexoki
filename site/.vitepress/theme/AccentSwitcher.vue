<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const ACCENTS = [
  { id: 'cyan', label: 'Cyan' },
  { id: 'blue', label: 'Blue' },
  { id: 'purple', label: 'Purple' },
  { id: 'magenta', label: 'Magenta' },
  { id: 'red', label: 'Red' },
  { id: 'orange', label: 'Orange' },
  { id: 'yellow', label: 'Yellow' },
  { id: 'green', label: 'Green' },
] as const

type AccentId = (typeof ACCENTS)[number]['id']

const STORAGE_KEY = 'flexoki-accent'
const current = ref<AccentId>('cyan')
const open = ref(false)
const rootEl = ref<HTMLElement | null>(null)

function applyAccent(id: AccentId) {
  current.value = id
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.flexokiAccent = id
  }
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, id)
  }
}

function selectAccent(id: AccentId) {
  applyAccent(id)
  open.value = false
}

function onClickOutside(event: MouseEvent) {
  if (rootEl.value && !rootEl.value.contains(event.target as Node)) {
    open.value = false
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    open.value = false
  }
}

onMounted(() => {
  const saved = localStorage.getItem(STORAGE_KEY) as AccentId | null
  if (saved && ACCENTS.some((a) => a.id === saved)) {
    applyAccent(saved)
  }
  document.addEventListener('click', onClickOutside)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onClickOutside)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div ref="rootEl" class="flexoki-accent-switcher">
    <button
      type="button"
      class="flexoki-trigger"
      :aria-expanded="open"
      aria-haspopup="listbox"
      aria-label="Switch Flexoki accent color"
      @click="open = !open"
    >
      <span class="flexoki-dot flexoki-trigger-dot" />
      <span class="flexoki-label">{{ ACCENTS.find((a) => a.id === current)?.label }}</span>
      <svg
        class="flexoki-chevron"
        :class="{ open }"
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

    <div v-show="open" class="flexoki-menu" role="listbox" aria-label="Flexoki accent colors">
      <button
        v-for="accent in ACCENTS"
        :key="accent.id"
        type="button"
        role="option"
        class="flexoki-option"
        :class="{ active: current === accent.id }"
        :aria-selected="current === accent.id"
        @click="selectAccent(accent.id)"
      >
        <span class="flexoki-dot" :style="{ backgroundColor: `var(--flexoki-${accent.id}-400)` }" />
        <span>{{ accent.label }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.flexoki-accent-switcher {
  position: relative;
  display: inline-flex;
  align-items: center;
  margin-left: 12px;
}

.flexoki-accent-switcher::before {
  content: '';
  margin-right: 12px;
  width: 1px;
  height: 24px;
  background-color: var(--vp-c-divider);
}

.flexoki-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
  transition:
    border-color 0.2s,
    color 0.2s;
}

.flexoki-trigger:hover {
  border-color: var(--vp-c-brand-1);
}

.flexoki-dot {
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  flex-shrink: 0;
}

.flexoki-trigger-dot {
  background-color: var(--vp-c-brand-3);
}

.flexoki-chevron {
  color: var(--vp-c-text-2);
  transition: transform 0.2s;
}

.flexoki-chevron.open {
  transform: rotate(180deg);
}

.flexoki-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 60;
  min-width: 136px;
  padding: 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
}

.flexoki-option {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.15s,
    color 0.15s;
}

.flexoki-option:hover {
  background-color: var(--vp-c-default-soft);
}

.flexoki-option.active {
  color: var(--vp-c-brand-1);
  background-color: var(--vp-c-brand-soft);
}
</style>
