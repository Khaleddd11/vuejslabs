<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => console.log('AboutView mounted'))
onUnmounted(() => console.log('AboutView unmounted'))
</script>

<template>
  <div class="max-w-xl mx-auto bg-base-100 rounded-2xl border border-base-200 p-8 shadow-sm space-y-4 text-center">
    <h1 class="text-2xl font-black text-base-content tracking-tight">ShopDash Suite Architecture</h1>
    <p class="text-sm text-base-content/80 leading-relaxed">
      Lab 3 implementation demonstrating unified app-wide architecture state tracking routines through standard decoupled global Pinia database configurations.
    </p>
    <div class="badge badge-primary font-bold p-3 text-xs tracking-wider">ITI INTAKE 46 • KHALED CHERIF</div>
  </div>
</template>