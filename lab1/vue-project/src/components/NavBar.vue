<script setup>
import { onMounted, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()


const { totalItems } = storeToRefs(cartStore)

onMounted(() => console.log('NavBar.vue mounted'))
onUnmounted(() => console.log('NavBar.vue unmounted'))
</script>

<template>
  <nav class="navbar bg-base-200 border-b border-base-300 px-6 shadow-sm sticky top-0 z-50">
    <div class="flex-1">
      <RouterLink to="/" class="text-xl font-black tracking-wider text-primary">ShopDash</RouterLink>
    </div>
    <div class="flex-none gap-4">
      <ul class="menu menu-horizontal px-1 font-semibold gap-1">
        <li><RouterLink to="/" active-class="bg-primary text-primary-content">Catalog</RouterLink></li>
        <li><RouterLink to="/about" active-class="bg-primary text-primary-content">About</RouterLink></li>
      </ul>
      <RouterLink to="/cart" class="btn btn-neutral btn-sm font-black gap-2 rounded-xl shadow-sm">
        Shopping Bag
        <span class="badge badge-primary font-black text-xs px-2 shadow-inner">{{ totalItems }}</span>
      </RouterLink>
    </div>
  </nav>
</template>