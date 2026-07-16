<!-- app/components/ProductCard.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '~/stores/cart'

const props = defineProps<{
  product: {
    id: string
    title: string
    category: string
    tag: string
    price: number
    images: string[]
    status: string
    desc: string       // 'active' 或 'sold'
    can_ship: string   // 作品標籤 (例如：妮姬、碧藍航線、芙莉蓮等)
  }
}>()

const emit = defineEmits(['open-detail'])
const cartStore = useCartStore()

// 狀態判斷
const isSoldOut = computed(() => props.product.status === 'sold')
// 檢查商品是否已經在購物車內
const isInCart = computed(() => cartStore.items.some(item => item.id === props.product.id))

const handleAddClick = (e: Event) => {
  e.stopPropagation() // 阻止點擊按鈕時觸發卡片的開啟彈窗事件
  if (!isSoldOut.value && !isInCart.value) {
    cartStore.addToCart(props.product)
  }
}
</script>

<template>
  <div 
    class="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-xl flex flex-col relative group cursor-pointer transition hover:border-slate-500"
    @click="emit('open-detail', product)"
  >
    <div v-if="isSoldOut" class="absolute inset-0 bg-slate-950/70 z-20 flex items-center justify-center backdrop-blur-[1px]">
      <div class="border-2 border-rose-500 text-rose-500 font-extrabold text-sm px-3 py-1 tracking-widest rounded uppercase transform -rotate-12 shadow-lg">
        SOLD OUT
      </div>
    </div>
    
    <div class="relative aspect-[3/4] bg-slate-950 overflow-hidden flex items-center justify-center shrink-0">
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent z-10"></div>
      
      <img 
        v-if="product.images && product.images.length > 0"
        :src="product.images[0]" 
        :alt="product.title" 
        class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500" 
        loading="lazy" 
      />
      <div v-else class="text-slate-700 text-5xl group-hover:scale-105 transition duration-300">
        <i class="fa-solid" :class="product.category === '輕小說' ? 'fa-book' : 'fa-image'"></i>
      </div>

      <span 
        :class="product.category === '輕小說' ? 'bg-indigo-600/90' : 'bg-purple-600/90'" 
        class="absolute top-3 left-3 z-10 text-white text-xs px-2.5 py-1 rounded-md font-medium"
      >
        {{ product.category }}
      </span>
    </div>

    <div class="p-4 flex-grow flex flex-col justify-between">
      <div>
        <div class="flex flex-wrap gap-1 mb-2">
          <span class="text-[11px] bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded">#{{ product.tag }}</span>
        </div>
        
        <h3 class="font-semibold text-slate-100 line-clamp-2 mb-1 group-hover:text-indigo-400 transition-colors duration-200">
          {{ product.title }}
        </h3>
        
        <p class="text-xs text-slate-400 line-clamp-2 mb-4">{{ product.desc }}</p>
      </div>

      <div>
        <div class="flex items-baseline justify-between mb-3">
          <span class="text-xs text-slate-400">售價</span>
          <span class="text-xl font-bold text-amber-400">${{ product.price }}</span>
        </div>
        
        <button 
          @click="handleAddClick"
          :disabled="isSoldOut || isInCart"
          :class="[
            'w-full py-2 rounded-lg font-medium text-sm transition flex items-center justify-center gap-2',
            isSoldOut 
              ? 'bg-slate-800 text-slate-600 border border-slate-700 cursor-not-allowed' 
              : isInCart 
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md hover:shadow-indigo-500/20'
          ]"
        >
          <i class="fa-solid" :class="isSoldOut ? '' : (isInCart ? 'fa-check' : 'fa-plus')"></i>
          <span>{{ isSoldOut ? '已售罄' : (isInCart ? '已在喊單車中' : '放入喊單清單') }}</span>
        </button>
      </div>
    </div>
  </div>
</template>