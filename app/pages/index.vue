<script setup lang="ts">
import { ref } from 'vue'
import { useCartStore } from '~/stores/cart'

// 1. 呼叫後端 API 取得商品資料
const { data: products, pending, error } = await useFetch('/api/products')

// 2. 狀態管理
const cartStore = useCartStore()
const isModalOpen = ref(false)
const selectedProduct = ref<any | null>(null)
const isCartOpen = ref(false)

// 3. 處理卡片點擊，打開商品詳細彈窗
const handleOpenDetail = (product: any) => {
  selectedProduct.value = product
  isModalOpen.value = true
}
</script>

<template>
  <div class="bg-slate-900 text-slate-100 min-h-screen flex flex-col">
    
    <header class="bg-slate-800/80 backdrop-blur border-b border-slate-700 sticky top-0 z-40 px-4 lg:px-8 py-4">
      <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div class="flex items-center gap-3">
          <div class="bg-indigo-600 p-2 rounded-lg text-white font-bold tracking-wider shadow-lg shadow-indigo-900/50">
            <i class="fa-solid fa-book-open-reader mr-1"></i> ACG MARKET
          </div>
          <span class="text-sm text-slate-400 hidden md:inline">| 個人二手出清櫥窗</span>
        </div>
        
        <div class="flex items-center gap-4">
          <button 
            @click="isCartOpen = true" 
            class="relative bg-slate-700 hover:bg-slate-600 p-2.5 rounded-full transition focus:outline-none shadow-md"
          >
            <i class="fa-solid fa-clipboard-list text-lg text-slate-200"></i>
            <span 
              v-if="cartStore.items.length > 0" 
              class="absolute -top-1 -right-1 bg-rose-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm"
            >
              {{ cartStore.items.length }}
            </span>
          </button>
        </div>

      </div>
    </header>

    <main class="flex-grow max-w-7xl w-full mx-auto px-4 lg:px-8 py-8">
      
      <div class="bg-indigo-950/40 border border-indigo-800 rounded-xl p-4 mb-8 text-sm text-indigo-200 shadow-inner">
        <p class="font-semibold mb-1">💡 互動提示：</p>
        <p class="text-indigo-300/90">現在可以<strong>點擊任何一張商品卡片</strong>（售罄的也可以點），會跳出詳細的書況彈窗喔！</p>
      </div>

      <div v-if="pending" class="text-center py-20 text-slate-400 flex flex-col items-center">
        <i class="fa-solid fa-circle-notch fa-spin text-4xl mb-4 text-indigo-500"></i>
        <p class="tracking-widest">連線至專屬金庫中...</p>
      </div>

      <div v-else-if="error" class="text-center py-20 text-rose-400 flex flex-col items-center">
        <i class="fa-solid fa-triangle-exclamation text-4xl mb-4"></i>
        <p>讀取商品失敗，請確認 Google Sheets API 狀態。</p>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          @open-detail="handleOpenDetail"
        />
      </div>

    </main>

    <footer class="bg-slate-950 text-slate-600 text-xs text-center py-6 border-t border-slate-800/50 mt-auto">
      <p>© 2026 ACG MARKET. Powered by Nuxt 4 & Google Sheets.</p>
    </footer>

    <ProductModal
      :is-open="isModalOpen"
      :product="selectedProduct"
      @close="isModalOpen = false"
    />
    
    <CartDrawer 
      :is-open="isCartOpen" 
      @close="isCartOpen = false" 
    />
    
  </div>
</template>