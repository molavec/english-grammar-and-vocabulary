// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    '@nuxt/scripts',
    '@nuxtjs/seo'
  ],
  css: ['./app/css/main.css'],

  // scripts: {
  //   registry: {
  //     googleTagManager: {
  //       id: 'GTM-MH3C2NMF'
  //     }
  //   }
  // },

  $production: {
    scripts: {
      registry: {
        googleTagManager: {
          id: 'GTM-MH3C2NMF',
        }
      }
    }
  },

  googleFonts: {
    families: {
      Inter: [400, 600, 800]
    },
    display: 'swap'
  },

  site: {
    url: 'https://english-cheat-sheets.digitalwriters.art',
    name: 'English Cheat Sheets',
    description: 'Comprehensive English grammar cheat sheets and examples.',
    defaultLocale: 'en',
  },

  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { charset: 'utf-8' },
        { property: 'og:image', content: '/ecs.jpg' },
        { name: 'twitter:image', content: '/ecs.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'google-adsense-account', content: 'ca-pub-3855087497643666' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ],
    }
  }
})