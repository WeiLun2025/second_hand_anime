// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],

  runtimeConfig: {
    gasApiUrl: process.env.NUXT_GAS_API_URL,
  },

  routeRules: {
    '/': { prerender: true }
  },

  // 👇 新增這段：引入 FontAwesome CDN 與設定全局字體
  app: {
    head: {
      title: '動漫二手商品',
      link: [
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
        }
      ],
      style: [
        {
          innerHTML: "body { font-family: 'PingFang TC', 'Microsoft JhengHei', sans-serif; }"
        }
      ],
    }
  }
})