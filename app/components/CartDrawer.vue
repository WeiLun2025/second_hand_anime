<!-- app/components/CartDrawer.vue -->
<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import { useCopyToClipboard } from '~/composables/useCopyToClipboard'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits(['close'])

const cartStore = useCartStore()
const { copy, isCopied } = useCopyToClipboard()

// 賣家的社群連結 (請替換成你的實際網址)
// 例如噗浪私訊網址、Threads 個人頁面等
const SELLER_CONTACT_URL = 'https://www.plurk.com/你的噗浪帳號' 

const handleCheckout = async () => {
  // 1. 取得 Pinia 中組裝好的喊單文案
  const orderText = cartStore.generateOrderText
  
  // 2. 寫入剪貼簿
  const success = await copy(orderText)
  
  if (success) {
    // 3. 延遲一小段時間讓使用者看到「複製成功」的視覺回饋，然後另開視窗跳轉
    setTimeout(() => {
      window.open(SELLER_CONTACT_URL, '_blank')
    }, 800)
  } else {
    alert('自動複製失敗，請手動截圖或複製清單後私訊！')
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity"
      @click="emit('close')"
    ></div>

    <div
      class="fixed top-0 right-0 z-50 h-full w-full md:w-96 bg-slate-900 border-l border-slate-700 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col"
      :class="isOpen ? 'translate-x-0' : 'translate-x-full'"
    >
      <div class="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-800/50">
        <h2 class="text-lg font-bold text-white flex items-center gap-2">
          <span>📝</span> 預約喊單車
        </h2>
        <button @click="emit('close')" class="text-slate-400 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="flex-grow overflow-y-auto p-6 custom-scrollbar">
        <div v-if="cartStore.items.length === 0" class="h-full flex flex-col items-center justify-center text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <p>目前還沒有放入任何商品喔！</p>
        </div>

        <ul v-else class="space-y-4">
          <li v-for="item in cartStore.items" :key="item.id" class="flex gap-4 bg-slate-800 p-3 rounded-xl border border-slate-700">
            <img :src="item.images[0]" :alt="item.title" class="w-16 h-20 object-cover rounded-lg bg-slate-900 shrink-0" />
            
            <div class="flex-grow flex flex-col justify-between">
              <div>
                <span class="text-[10px] bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded mb-1 inline-block">{{ item.tag }}</span>
                <h4 class="text-sm font-medium text-slate-200 line-clamp-2 leading-snug">{{ item.title }}</h4>
              </div>
              <div class="flex items-center justify-between mt-2">
                <span class="text-emerald-400 font-bold">${{ item.price }}</span>
                <button @click="cartStore.removeFromCart(item.id)" class="text-red-400 hover:text-red-300 text-xs flex items-center gap-1 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  移除
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>

      <div v-if="cartStore.items.length > 0" class="border-t border-slate-800 p-6 bg-slate-900">
        <div class="flex items-center justify-between mb-4">
          <span class="text-slate-400 font-medium">總計金額</span>
          <span class="text-2xl font-black text-emerald-400">${{ cartStore.totalPrice }}</span>
        </div>
        
        <button
          @click="handleCheckout"
          :class="[
            'w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg',
            isCopied 
              ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
              : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-500/25'
          ]"
        >
          <svg v-if="isCopied" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          {{ isCopied ? '已複製！準備跳轉...' : '一鍵複製並私訊賣家' }}
        </button>
        <p class="text-xs text-slate-500 mt-3 text-center">點擊後將自動複製清單，並為您開啟社群私訊視窗</p>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* 沿用原本的自訂卷軸樣式 */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #475569;
  border-radius: 10px;
}
</style>