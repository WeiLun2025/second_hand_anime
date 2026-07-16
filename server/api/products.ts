// server/api/products.ts
import { defineEventHandler, createError } from 'h3'

export default defineEventHandler(async (event) => {
  // 1. 透過 Runtime Config 取得環境變數中的 GAS Web App URL
  const config = useRuntimeConfig()
  const gasUrl = config.gasApiUrl

  if (!gasUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: 'GAS API URL 未設定，請檢查 .env 檔案'
    })
  }

  try {
    // 2. 向 Google Apps Script 發送 GET 請求
    // 假設 GAS 的 doGet() 會回傳如 { data: [{ id: 1, title: '...', images: 'url1,url2' }] } 的格式
    const response = await $fetch<{ data: any[] }>(gasUrl)

    if (!response || !response.data) {
       return []
    }

    // 3. 資料清洗與格式化 (Data Parsing)
    const products = response.data.map((item: any) => ({
      id: String(item.id),
      title: String(item.title),
      category: String(item.category),
      tag: String(item.tag),
      price: Number(item.price) || 0,
      // 處理 Discord 圖床網址：將 Google Sheets 中的逗號分隔字串轉為 Array
      images: item.images 
        ? String(item.images).split(',').map(url => url.trim()).filter(Boolean)
        : [],
      status: String(item.status), // 'active' 或 'sold'
      desc: String(item.desc),
      can_ship: String(item.can_ship)
    }))

    // 4. 回傳整理好的商品陣列給前端
    return products

  } catch (error) {
    console.error('抓取 Google Sheets 資料時發生錯誤:', error)
    throw createError({
      statusCode: 500,
      statusMessage: '無法取得商品清單，請確認 GAS 服務是否正常'
    })
  }
})