<script setup>
import { onMounted, onUnmounted } from 'vue'
import { RouterView } from 'vue-router'
import NavBar from '@/components/NavBar.vue'

onMounted(() => console.log('App.vue root mounted — Prop and Emit communication paths disabled.'))
onUnmounted(() => console.log('App.vue root unmounted'))
</script>

<template>
  <div class="min-h-screen bg-base-100 font-sans flex flex-col justify-between antialiased">
    <NavBar />
    
    <main class="grow container mx-auto max-w-6xl px-4 py-8">
      <RouterView />
    </main>

    <footer class="bg-base-200 border-t border-base-300 py-4 text-center text-xs text-base-content/60">
      ShopDash 
    </footer>
  </div>
</template>