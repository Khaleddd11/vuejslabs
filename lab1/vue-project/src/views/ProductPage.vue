<script setup>
import { ref, computed } from 'vue'

const mainProduct = ref({
  id: 1,
  name: "Cozy Sneakers",
  description: "High-quality sneakers that go with everything you wear.",
  image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600", 
  badge: "NEW", 
  price: 120,
  discount: 20, 
  tags: ["Fashion", "Casual", "Sport"],
  isAvailable: true 
})


const relatedProducts = ref([
  {
    id: 2,
    name: "Running Shoes",
    price: 90,
    discount: 10,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=300"
  },
  {
    id: 3,
    name: "Casual Boots",
    price: 150,
    discount: 0,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=300"
  },
  {
    id: 4,
    name: "Flip Flops",
    price: 30,
    discount: 50,
    image: "https://images.unsplash.com/photo-1534653299134-96a171b61581?q=80&w=300"
  }
])

const discountedPrice = computed(() => {
  if (mainProduct.value.discount > 0) {
    const savings = (mainProduct.value.price * mainProduct.value.discount) / 100
    return (mainProduct.value.price - savings).toFixed(2)
  }
  return mainProduct.value.price.toFixed(2)
})

function getRelatedDiscountedPrice(product) {
  if (product.discount > 0) {
    return (product.price - (product.price * product.discount) / 100).toFixed(2)
  }
  return product.price.toFixed(2)
}
</script>

<template>
  <div class="min-h-screen bg-base-100 flex flex-col justify-between font-sans antialiased">
    
    <header class="w-full bg-base-200 border-b border-base-300 py-4 text-center font-semibold text-lg tracking-wide text-base-content shadow-sm">
      Header Section
    </header>

    <main class="container mx-auto max-w-4xl px-4 py-8 grow">
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-base-100 p-6 rounded-2xl border border-base-200 shadow-sm mb-12">
        
        <div class="relative bg-base-200 rounded-xl overflow-hidden aspect-square flex items-center justify-center group">
          <img 
            :src="mainProduct.image" 
            :alt="mainProduct.name" 
            class="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
          <div class="absolute top-4 left-4 flex flex-col gap-2">
            <span 
              v-if="mainProduct.badge" 
              class="badge font-bold px-3 py-2 text-xs"
              :class="mainProduct.discount > 0 ? 'badge-secondary' : 'badge-primary'"
            >
              {{ mainProduct.badge }}
            </span>
            <span 
              v-if="!mainProduct.isAvailable" 
              class="badge badge-error text-white font-bold px-3 py-2 text-xs"
            >
              OUT OF STOCK
            </span>
          </div>
        </div>

        <div class="space-y-4">
          <div>
            <h1 class="text-3xl font-bold tracking-tight text-base-content">{{ mainProduct.name }}</h1>
            
            <div class="flex flex-wrap gap-2 mt-2">
              <span 
                v-for="(tag, index) in mainProduct.tags" 
                :key="index"
                class="badge badge-outline badge-sm text-base-content/70 font-medium"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <p class="text-base-content/80 leading-relaxed">{{ mainProduct.description }}</p>

          <div class="flex items-baseline gap-3">
            <span class="text-3xl font-extrabold text-base-content">
              ${{ discountedPrice }}
            </span>

            <span 
              v-if="mainProduct.discount > 0" 
              class="text-sm line-through text-base-content/40 font-medium"
            >
              ${{ mainProduct.price }}
            </span>
            
            <span v-if="mainProduct.discount > 0" class="badge badge-sm badge-success font-semibold">
              Save {{ mainProduct.discount }}%
            </span>
          </div>

          <div class="pt-2">
            <button 
              class="btn btn-primary w-full md:w-auto md:px-8 font-bold"
              :disabled="!mainProduct.isAvailable"
            >
              {{ mainProduct.isAvailable ? 'Add to Cart' : 'Unavailable' }}
            </button>
          </div>
        </div>
      </div>

      <section class="space-y-6">
        <h2 class="text-2xl font-bold tracking-tight text-base-content border-b border-base-200 pb-2">Related Products</h2>
        
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div 
            v-for="product in relatedProducts" 
            :key="product.id"
            class="card bg-base-100 border border-base-200 shadow-sm rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-200"
          >
            <figure class="h-40 bg-base-200 relative">
              <img 
                :src="product.image" 
                :alt="product.name" 
                class="object-cover w-full h-full"
              />
              <span v-if="product.discount > 0" class="absolute bottom-2 right-2 badge badge-sm badge-secondary font-bold">
                -{{ product.discount }}%
              </span>
            </figure>
            
            <div class="card-body p-4 justify-between gap-3">
              <h3 class="card-title text-base font-semibold text-base-content leading-snug">{{ product.name }}</h3>
              
              <div class="flex items-baseline gap-2">
                <span class="text-md font-bold text-base-content">
                  ${{ getRelatedDiscountedPrice(product) }}
                </span>
                <span 
                  v-if="product.discount > 0" 
                  class="text-xs line-through text-base-content/40 font-medium"
                >
                  ${{ product.price }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>

    <footer class="w-full bg-base-200 border-t border-base-300 py-4 text-center font-medium text-sm text-base-content/60 shadow-inner">
      Footer Section
    </footer>

  </div>
</template>

