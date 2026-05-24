<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useCartStore } from '@/stores/cartStore'

const props = defineProps({
  product: { type: Object, required: true }
})

const cartStore = useCartStore()

const computedFinalPrice = computed(() => {
  if (props.product.discount > 0) {
    return (props.product.price - (props.product.price * props.product.discount) / 100).toFixed(2)
  }
  return props.product.price.toFixed(2)
})

onMounted(() => console.log(`ProductDetails.vue mounted for detailed layout component display: ${props.product.name}`))
onUnmounted(() => console.log('ProductDetails.vue unmounted'))
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-base-100 p-6 rounded-2xl border border-base-200 shadow-sm">
    <figure class="relative bg-base-200 rounded-xl overflow-hidden aspect-square flex items-center justify-center">
      <img :src="product.image" :alt="product.name" class="object-cover w-full h-full" />
      <span v-if="product.badge" class="absolute top-4 left-4 badge badge-secondary font-bold px-3 py-2 text-xs shadow-sm">{{ product.badge }}</span>
    </figure>

    <div class="space-y-5">
      <div class="space-y-2">
        <h1 class="text-2xl font-black text-base-content leading-none">{{ product.name }}</h1>
        <div class="flex flex-wrap gap-1">
          <span v-for="(tag, idx) in product.tags" :key="idx" class="badge badge-outline badge-xs text-base-content/70 font-bold">{{ tag }}</span>
        </div>
      </div>

      <p class="text-base-content/80 text-xs leading-relaxed">{{ product.description }}</p>

      <div class="flex items-baseline gap-3 border-y border-base-200/60 py-3">
        <span class="text-2xl font-black text-base-content">${{ computedFinalPrice }}</span>
        <span v-if="product.discount > 0" class="text-xs line-through text-base-content/40 font-bold">${{ props.product.price }}</span>
        <span v-if="product.stock > 0" class="badge badge-success badge-sm font-bold ml-auto text-xs">Stock Level: {{ product.stock }}</span>
        <span v-else class="badge badge-error text-white badge-sm font-bold ml-auto text-xs">OUT OF STOCK</span>
      </div>

      <div>
        <button 
          class="btn btn-primary w-full md:w-auto md:px-12 font-black shadow-sm"
          :disabled="product.stock === 0"
          @click="cartStore.addToCart(product)"
        >
          {{ product.stock > 0 ? 'Buy Now to Shopping Bag' : 'Out of Stock' }}
        </button>
      </div>
    </div>
  </div>
</template>