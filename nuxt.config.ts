// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'Kadeel',
      meta: [
        { name: 'description', content: 'Tout ce que vous voulez en un seul endroit' }
      ],
      link: [
        { 
          rel: 'stylesheet', 
          href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap'
        },
        // {
        //   rel: 'icon',
        //   type: 'image/x-icon',
        //   href: '/favicon.ico'
        // },
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/logos/Kadeel_K_logo.svg'
        }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  css: ['~/assets/css/main.css'],
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
  ],
  plugins: [
    '~/plugins/auth.js',
    '~/plugins/scroll-reset.js'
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