// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'Katchall',
      meta: [
        { name: 'description', content: 'Tout ce que vous voulez en un seul endroit' }
      ]
    }
  },
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
  ],
  plugins: [
    '~/plugins/auth.js'
  ],
  compatibilityDate: '2024-04-03',
  runtimeConfig: {
    public: {
      apiBase: process.env.API_BASE || 'http://localhost:3000'
    }
  },
  devtools: {
    enabled: true,

    timeline: {
      enabled: true
    }
  }
})