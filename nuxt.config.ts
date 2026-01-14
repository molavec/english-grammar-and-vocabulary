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
  }
})