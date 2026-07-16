<!-- app/components/ProductModal.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '~/stores/cart'

const props = defineProps<{
  isOpen: boolean
  product: any | null
}>()

const emit = defineEmits(['close'])
const cartStore = useCartStore()

const isSoldOut = computed(() => props.product?.status === 'sold')

const handleAdd = () => {
  if (!isSoldOut.value && props.product) {
    cartStore.addToCart(props.product)
    // 這裡可以選擇加入後是否要自動關閉彈窗，看你的 UX 偏好
    emit('close')
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen && product"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity"
      @click.self="emit('close')"
    >
      <div class="bg-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl border border-slate-700">
        
        <div class="w-full md:w-1/2 bg-slate-900 shrink-0 h-64 md:h-auto overflow-y-auto">
          <img
            v-for="(img, idx) in product.images"
            :key="idx"
            :src="img"
            class="w-full object-cover mb-1 last:mb-0"
            alt="商品實體圖"
          />
        </div>

        <div class="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto custom-scrollbar">
          <div class="flex justify-end mb-2">
            <button @click="emit('close')" class="text-slate-400 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="mb-4">
            <span class="bg-indigo-600/90 text-white text-xs px-2 py-1 rounded">{{ product.tag }}</span>
          </div>

          <h2 class="text-2xl font-bold text-white mb-4 leading-tight">{{ product.title }}</h2>
          <div class="text-3xl font-black text-emerald-400 mb-6">${{ product.price }}</div>

          <div class="flex-grow">
            <h3 class="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">商品狀況 / 說明</h3>
            <p class="text-slate-300 leading-relaxed whitespace-pre-wrap">{{ product.desc || '賣家未提供詳細說明。' }}</p>

            <div class="mt-6 pt-6 border-t border-slate-700">
              <h3 class="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">寄送方式</h3>
              <p class="text-slate-300">{{ product.can_ship || '7-11 賣貨便' }}</p>
            </div>
          </div>

          <div class="mt-8">
            <button
              @click="handleAdd"
              :disabled="isSoldOut"
              :class="[
                'w-full py-3 md:py-4 rounded-xl font-bold text-lg transition-all focus:outline-none',
                isSoldOut
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg hover:shadow-indigo-500/25'
              ]"
            >
              {{ isSoldOut ? '此商品已售出' : '放入預約喊單車' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* 美化彈窗內部的卷軸，避免破壞 Dark Mode 質感 */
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