// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
  ],
  future: {
    compatibilityVersion: 4,
  },
  
  // Runtime Config 讓 server API 可以讀取到 .env 的值
  runtimeConfig: {
    gasApiUrl: process.env.NUXT_GAS_API_URL,
  },

  // 強制設定為 SSG 模式
  routeRules: {
    '/': { prerender: true }
  },

  app: {
    head: {
      title: '動漫二手商品',
    }
  }
  
})