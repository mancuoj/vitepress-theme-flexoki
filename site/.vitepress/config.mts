import { defineConfig } from 'vitepress'

const ACCENT_INIT_SCRIPT = `(() => {
  try {
    const accent = localStorage.getItem('flexoki-accent')
    if (accent) document.documentElement.dataset.flexokiAccent = accent
  } catch {}
})()`

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'Flexoki',
  description: 'A Flexoki-inspired theme for VitePress',
  head: [['script', {}, ACCENT_INIT_SCRIPT]],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' },
    ],

    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' },
        ],
      },
    ],

    socialLinks: [{ icon: 'github', link: 'https://github.com/mancuoj/vitepress-theme-flexoki' }],
  },
})
