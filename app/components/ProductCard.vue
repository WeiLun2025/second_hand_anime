<!-- app/components/ProductCard.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '~/stores/cart'

const props = defineProps<{
  product: {
    id: string
    title: string
    price: number
    images: string[]
    status: string // 'active' 或 'sold'
    tag: string    // 作品標籤 (例如：妮姬、碧藍航線、芙莉蓮等)
  }
}>()

// 觸發父層 (index.vue) 打開 Modal 的事件
const emit = defineEmits(['open-detail'])
const cartStore = useCartStore()

const isSoldOut = computed(() => props.product.status === 'sold')

// 處理加入喊單車邏輯
const handleAddClick = (e: Event) => {
  e.stopPropagation() // 阻止事件冒泡，避免同時觸發打開卡片彈窗
  if (!isSoldOut.value) {
    cartStore.addToCart(props.product)
    // 這裡後續可以加個 Toast 提示「已加入清單」
  }
}
</script>

<template>
  <div
    class="relative group bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-slate-700 flex flex-col"
    @click="emit('open-detail', product)"
  >
    <div class="relative aspect-[3/4] bg-slate-900 overflow-hidden shrink-0">
      <img
        :src="product.images[0]"
        :alt="product.title"
        class="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />

      <div
        v-if="isSoldOut"
        class="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center z-10"
      >
        <span class="text-white font-black text-2xl tracking-widest border-4 border-white px-5 py-2 -rotate-12 drop-shadow-md">
          SOLD OUT
        </span>
      </div>

      <span class="absolute top-2 left-2 bg-indigo-600/90 text-white text-xs px-2.5 py-1 rounded backdrop-blur-md font-medium z-0">
        {{ product.tag }}
      </span>
    </div>

    <div class="p-4 flex flex-col flex-grow justify-between">
      <h3 class="text-slate-200 font-medium text-sm md:text-base line-clamp-2 leading-snug">
        {{ product.title }}
      </h3>
      
      <div class="mt-4 flex items-center justify-between">
        <span class="text-emerald-400 font-bold tracking-wide text-lg">${{ product.price }}</span>

        <button
          @click="handleAddClick"
          :disabled="isSoldOut"
          :class="[
            'px-3 py-1.5 rounded-lg text-sm font-bold transition-colors focus:outline-none',
            isSoldOut
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : 'bg-indigo-500 text-white hover:bg-indigo-400 active:bg-indigo-600 shadow-md hover:shadow-indigo-500/20'
          ]"
        >
          {{ isSoldOut ? '已售出' : '放入喊單' }}
        </button>
      </div>
    </div>
  </div>
</template>