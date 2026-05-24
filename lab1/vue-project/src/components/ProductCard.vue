<script setup>
import { onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'

const props = defineProps({
  product: { type: Object, required: true }
})

const cartStore = useCartStore()

onMounted(() => console.log(`ProductCard.vue mounted for: ${props.product.name}`))
onUnmounted(() => console.log('ProductCard.vue unmounted'))
</script>

<template>
  <article class="card bg-base-100 border border-base-200 shadow-sm rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow duration-200">
    <figure class="bg-base-200 relative aspect-video">
      <img :src="product.image" :alt="product.name" class="object-cover w-full h-full" />
      <span v-if="product.badge" class="absolute top-3 left-3 badge badge-sm badge-secondary font-bold">{{ product.badge }}</span>
    </figure>
    <div class="card-body p-4 flex flex-col justify-between flex-grow gap-4">
      <div class="space-y-1">
        <h3 class="card-title text-sm font-bold text-base-content leading-tight">{{ product.name }}</h3>
        <p class="text-xs font-semibold text-base-content/50">Stock Room Balance: {{ product.stock }}</p>
      </div>
      <div class="flex flex-col gap-2 mt-2">
        <span class="text-md font-black text-base-content">${{ product.price }}</span>
        <div class="grid grid-cols-2 gap-2">
          <RouterLink :to="{ name: 'product-detail', params: { id: product.id } }" class="btn btn-outline btn-xs font-bold text-center">
            Details
          </RouterLink>
          <button 
            @click="cartStore.addToCart(product)"
            class="btn btn-primary btn-xs font-black shadow-xs"
            :disabled="product.stock === 0"
          >
            {{ product.stock > 0 ? '+ Add' : 'Empty' }}
          </button>
        </div>
      </div>
    </div>
  </article>
</template>