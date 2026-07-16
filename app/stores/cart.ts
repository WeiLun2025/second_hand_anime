// app/stores/cart.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // 存放商品物件的陣列
  const items = ref<any[]>([])

  // 加入喊單車
  const addToCart = (product: any) => {
    if (product.status === 'sold') return // 雙重防護，已售出不可加入
    
    // 避免重複加入相同商品
    const exists = items.value.find(item => item.id === product.id)
    if (!exists) {
      items.value.push(product)
    }
  }

  // 移除商品
  const removeFromCart = (productId: string) => {
    items.value = items.value.filter(item => item.id !== productId)
  }

  // 計算總價
  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => total + Number(item.price), 0)
  })

  // [核心業務] 產生一鍵複製的私訊文案
  const generateOrderText = computed(() => {
    if (items.value.length === 0) return '目前喊單清單是空的喔！'

    let text = '您好，我想要收以下商品：\n\n'
    items.value.forEach((item, index) => {
      text += `${index + 1}. [${item.tag}] ${item.title} - $${item.price}\n`
    })
    text += `\n總計金額：$${totalPrice.value}\n`
    text += '再麻煩確認庫存與開立賣貨便賣場，謝謝！'

    return text
  })

  return { 
    items, 
    addToCart, 
    removeFromCart, 
    totalPrice, 
    generateOrderText 
  }
})