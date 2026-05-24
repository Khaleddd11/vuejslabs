<script setup>
import { onMounted, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductStore } from '@/stores/productStore'
import CarouselBanner from '@/components/CarouselBanner.vue'
import ProductCard from '@/components/ProductCard.vue'

const productStore = useProductStore()

const { products, loading, error } = storeToRefs(productStore)

onMounted(() => {
  console.log('HomeView mounted — Fetching products database payload via Pinia action')
  productStore.fetchProducts()
})

onUnmounted(() => console.log('HomeView unmounted'))
</script>

<template>
  <div class="space-y-10">
    <CarouselBanner />
    
    <div v-if="loading" class="flex flex-col items-center justify-center py-16 gap-4 text-center">
      <span class="loading loading-spinner loading-lg text-primary"></span>
      <p class="text-sm font-semibold text-base-content/60 tracking-wide animate-pulse">Syncing catalog data from database backend stores...</p>
    </div>

    <div v-else-if="error" class="alert alert-error shadow-md max-w-xl mx-auto rounded-xl border border-error/20">
      <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      <div class="flex flex-col text-left">
        <span class="font-bold text-sm">Catalog Integration Fault</span>
        <span class="text-xs opacity-90">{{ error }}</span>
      </div>
    </div>

    <section v-else class="space-y-6">
      <h2 class="text-2xl font-black text-base-content border-b border-base-200 pb-2 tracking-tight">Catalog Inventory Shelf</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <ProductCard v-for="item in products" :key="item.id" :product="item" />
      </div>
    </section>
  </div>
</template>