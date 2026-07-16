<!-- app/components/ProductModal.vue -->
<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useCartStore } from '~/stores/cart'

// 補上完整的型別定義，取代原本的 any
const props = defineProps<{
  isOpen: boolean
  product: {
    id: string
    title: string
    category: string
    tag: string
    price: number
    images: string[]
    status: string
    desc: string
    can_ship: string
  } | null
}>()

const emit = defineEmits(['close'])
const cartStore = useCartStore()

// 追蹤當前顯示的圖片索引 (畫廊輪播用)
const activeImg = ref(0)

// 當打開不同商品時，自動重置圖片索引為 0，確保顯示第一張圖
watch(() => props.product?.id, () => {
  activeImg.value = 0
})

// 狀態判斷
const isSoldOut = computed(() => props.product?.status === 'sold')
const isInCart = computed(() => {
  if (!props.product) return false
  return cartStore.items.some(item => item.id === props.product!.id)
})

const handleAdd = () => {
  if (!isSoldOut.value && !isInCart.value && props.product) {
    cartStore.addToCart(props.product)
    emit('close') 
  }
}
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen && product" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      
      <div 
        class="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity" 
        @click="emit('close')"
      ></div>

      <div class="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row relative z-10">

        <button 
          @click="emit('close')" 
          class="absolute top-4 right-4 z-30 bg-slate-900/60 hover:bg-slate-900 text-slate-400 hover:text-slate-200 w-8 h-8 rounded-full flex items-center justify-center transition focus:outline-none"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>

        <div class="w-full md:w-1/2 bg-slate-950 relative aspect-[4/3] md:aspect-auto flex flex-col p-4 shrink-0">
          
          <div class="flex-grow flex items-center justify-center text-slate-700 text-7xl relative rounded-xl overflow-hidden bg-slate-900 shadow-inner">
            <div v-if="isSoldOut" class="absolute bg-rose-600/90 text-white font-bold text-xs tracking-widest px-3 py-1 rounded uppercase top-4 left-4 z-20 shadow-md">
              SOLD OUT
            </div>

            <img 
              v-if="product.images && product.images.length > 0"
              :src="product.images[activeImg]"
              class="w-full h-full object-contain absolute inset-0"
              alt="商品展示圖" 
            />
            <i v-else class="fa-solid" :class="product.category === '輕小說' ? 'fa-book' : 'fa-image'"></i>
          </div>

          <div v-if="product.images && product.images.length > 1" class="flex justify-center gap-2 mt-4 overflow-x-auto custom-scrollbar pb-2">
            <button 
              v-for="(img, idx) in product.images" 
              :key="idx"
              @click="activeImg = idx"
              :class="activeImg === idx ? 'border-indigo-500 opacity-100' : 'border-slate-700 opacity-50 hover:opacity-100'"
              class="w-16 h-16 shrink-0 border-2 rounded-lg overflow-hidden transition focus:outline-none"
            >
              <img :src="img" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>

        <div class="w-full md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto custom-scrollbar border-t md:border-t-0 md:border-l border-slate-700">
          <div>
            <div class="flex items-center gap-2 mb-3">
              <span class="bg-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded font-medium">{{ product.category }}</span>
              <span class="text-xs text-indigo-400 font-semibold">#{{ product.tag }}</span>
            </div>

            <h2 class="text-xl font-bold text-slate-100 mb-2 leading-snug">{{ product.title }}</h2>

            <div class="flex items-baseline gap-2 mb-4 bg-slate-900/50 p-3 rounded-xl border border-slate-700/40">
              <span class="text-xs text-slate-400">出清價：</span>
              <span class="text-2xl font-extrabold text-amber-400">${{ product.price }}</span>
            </div>

            <div class="space-y-3 mb-6">
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-700 pb-1">珍藏狀況說明</h4>
              <p class="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{{ product.desc || '賣家未提供詳細說明。' }}</p>

              <div class="bg-slate-900/30 p-3 rounded-lg text-xs text-slate-400 space-y-2 mt-4">
                <p class="flex items-center"><i class="fa-solid fa-box-open w-5 text-slate-500"></i> 商品狀態：{{ isSoldOut ? '已售出' : '現貨在庫' }}</p>
                <p class="flex items-center"><i class="fa-solid fa-truck w-5 text-slate-500"></i> 物流支援：{{ product.can_ship || '7-11 賣貨便' }}</p>
              </div>
            </div>
          </div>

          <div class="pt-4 border-t border-slate-700 mt-auto">
            <button 
              @click="handleAdd"
              :disabled="isSoldOut || isInCart"
              :class="[
                'w-full py-3 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2',
                isSoldOut 
                  ? 'bg-slate-800 text-slate-600 border border-slate-700 cursor-not-allowed' 
                  : isInCart 
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg hover:shadow-indigo-500/20'
              ]"
            >
              <i class="fa-solid" :class="isSoldOut ? '' : (isInCart ? 'fa-check' : 'fa-plus')"></i>
              <span>{{ isSoldOut ? '此收藏已售出' : (isInCart ? '已在喊單車中' : '放入預約喊單清單') }}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* 自訂暗色卷軸 */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #475569;
  border-radius: 10px;
}
</style>