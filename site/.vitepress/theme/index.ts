import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import 'vitepress-theme-flexoki'
import AccentSwitcher from './AccentSwitcher.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(AccentSwitcher),
    })
  },
} satisfies Theme
