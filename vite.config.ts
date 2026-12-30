import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import { featuredItems } from './src/data/featured'
import { buildRssFeed } from './src/utils/rss'

const SITE_URL = 'https://kristian4res.github.io/portfolio/'

function rssFeedPlugin(): Plugin {
  return {
    name: 'portfolio-rss-feed',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'rss.xml',
        source: buildRssFeed(featuredItems, SITE_URL),
      })
    },
  }
}

export default defineConfig({
  plugins: [vue(), vueJsx(), vueDevTools(), rssFeedPlugin()],
  base: '/portfolio/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
