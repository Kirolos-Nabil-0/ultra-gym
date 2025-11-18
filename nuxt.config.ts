// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Pinia module
  modules: ['@pinia/nuxt'],

  // Vuetify configuration
  build: {
    transpile: ['vuetify'],
  },

  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
    ssr: {
      noExternal: ['vuetify'],
    },
  },

  hooks: {
    'vite:extendConfig'(config) {
      config.plugins ||= []
      config.plugins.push(vuetify({ autoImport: true }))
    },
  },

  css: ['@mdi/font/css/materialdesignicons.css'],
})
