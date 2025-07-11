
// This configuration file sets up Vite to use Vue.js with the necessary plugins.
// It includes the Vue plugin to handle `.vue` files and compiles them correctly.

import { fileURLToPath, URL } from 'url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
