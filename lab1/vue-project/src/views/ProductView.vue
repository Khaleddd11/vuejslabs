<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useProductStore } from '@/stores/productStore'
import ProductDetails from '@/components/ProductDetails.vue'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const productStore = useProductStore()
const { products } = storeToRefs(productStore)

const targetProductId = computed(() => Number(route.params.id))

const featuredProduct = computed(() => {
  return productStore.getProductById(targetProductId.value)
})

const relatedProducts = computed(() => {

  return products.value.filter(p => Number(p.id) !== targetProductId.value)
})

onMounted(async () => {
  console.log(`ProductView mounted for routing sequence target parameter ID: ${route.params.id}`)
  await productStore.fetchProducts()
})

onUnmounted(() => console.log('ProductView unmounted'))
</script>

<template>
  <div v-if="featuredProduct" class="space-y-12">
    <ProductDetails :product="featuredProduct" />

    <section class="space-y-6">
      <h2 class="text-2xl font-black text-base-content border-b border-base-200 pb-2 tracking-tight">Related Products</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <ProductCard v-for="related in relatedProducts" :key="related.id" :product="related" />
      </div>
    </section>
  </div>

  <div v-else class="text-center py-12 card bg-base-200 border border-base-300 rounded-xl max-w-md mx-auto">
    <h2 class="text-xl font-bold text-error">Unresolved Data Profile</h2>
    <p class="text-sm text-base-content/70 mt-1">The product profile sequence parameter requested is not loaded in backend storage states.</p>
  </div>
</template>