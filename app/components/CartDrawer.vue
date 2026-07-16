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
      class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm transition-opacity"
      @click="emit('close')"
    ></div>

    <div
      class="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-slate-800 border-l border-slate-700 flex flex-col shadow-2xl transform transition-transform duration-300 ease-in-out"
      :class="isOpen ? 'translate-x-0' : 'translate-x-full'"
    >
      <div class="p-6 border-b border-slate-700 flex items-center justify-between">
        <h2 class="text-lg font-bold text-slate-100 flex items-center gap-2">
          <i class="fa-solid fa-clipboard-list text-indigo-400"></i> 我的預約喊單車
        </h2>
        <button @click="emit('close')" class="text-slate-400 hover:text-slate-200 text-xl transition-colors focus:outline-none">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="flex-grow overflow-y-auto p-6 space-y-4 custom-scrollbar">
        <div v-if="cartStore.items.length === 0" class="text-center py-12 text-slate-500 h-full flex flex-col items-center justify-center">
          <i class="fa-solid fa-basket-shopping text-4xl mb-3 opacity-50 block"></i>
          <p class="text-sm">喊單車空空的！</p>
        </div>

        <template v-else>
          <div 
            v-for="item in cartStore.items" 
            :key="item.id" 
            class="bg-slate-900 border border-slate-700/60 rounded-xl p-3 flex items-center gap-3"
          >
            <div class="w-12 h-16 shrink-0 bg-slate-950 rounded overflow-hidden flex items-center justify-center">
              <img v-if="item.images && item.images.length > 0" :src="item.images[0]" :alt="item.title" class="w-full h-full object-cover" />
              <i v-else class="fa-solid text-slate-700" :class="item.category === '輕小說' ? 'fa-book' : 'fa-image'"></i>
            </div>
            
            <div class="flex-grow">
              <h4 class="text-sm font-medium text-slate-200 line-clamp-1">{{ item.title }}</h4>
              <p class="text-xs text-amber-400 font-semibold mt-1">$ {{ item.price }}</p>
            </div>

            <button 
              @click="cartStore.removeFromCart(item.id)" 
              class="text-slate-500 hover:text-rose-400 transition p-2 text-sm focus:outline-none"
              title="移除商品"
            >
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </template>
      </div>

      <div v-if="cartStore.items.length > 0" class="p-6 border-t border-slate-700 bg-slate-800/50">
        <div class="flex items-center justify-between mb-4">
          <span class="text-sm text-slate-400">預估小計金額</span>
          <span class="text-2xl font-bold text-amber-400">${{ cartStore.totalPrice }}</span>
        </div>
        
        <button
          @click="handleCheckout"
          :class="[
            'w-full py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 shadow-lg',
            isCopied 
              ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-emerald-500/20' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20'
          ]"
        >
          <i class="fa-solid" :class="isCopied ? 'fa-check' : 'fa-copy'"></i>
          {{ isCopied ? '已複製！準備跳轉...' : '一鍵複製並前往私訊喊單' }}
        </button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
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