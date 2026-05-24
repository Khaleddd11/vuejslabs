<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => console.log('CarouselBanner.vue mounted'))
onUnmounted(() => console.log('CarouselBanner.vue unmounted'))
</script>

<template>
  <div class="carousel w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-md">
    <div id="slide1" class="carousel-item relative w-full bg-black from-primary to-secondary flex items-center p-12 text-neutral-content">
      <div class="max-w-md space-y-2">
        <h2 class="text-4xl font-black tracking-tight">Summer Essentials Out Now</h2>
        <p class="text-sm opacity-90">Grab up to 50% discount on selected sneakers catalog products today.</p>
      </div>
      <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
        <a href="#slide3" class="btn btn-circle btn-xs opacity-50 hover:opacity-100">❮</a> 
        <a href="#slide2" class="btn btn-circle btn-xs opacity-50 hover:opacity-100">❯</a>
      </div>
    </div> 
    <div id="slide2" class="carousel-item relative w-full bg-linear-to-r from-neutral to-base-300 flex items-center p-12 text-neutral-content">
      <div class="max-w-md space-y-2">
        <h2 class="text-4xl font-black tracking-tight">Step into Ultimate Comfort</h2>
        <p class="text-sm opacity-90">Premium items verified by our internal expert quality control team.</p>
      </div>
      <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
        <a href="#slide1" class="btn btn-circle btn-xs opacity-50 hover:opacity-100">❮</a> 
        <a href="#slide3" class="btn btn-circle btn-xs opacity-50 hover:opacity-100">❯</a>
      </div>
    </div>
    <div id="slide3" class="carousel-item relative w-full bg-linear-to-r from-secondary to-accent flex items-center p-12 text-neutral-content">
      <div class="max-w-md space-y-2">
        <h2 class="text-4xl font-black tracking-tight">Built For Any Terrain</h2>
        <p class="text-sm opacity-90">Engineered layout support built for athletic metrics performance.</p>
      </div>
      <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
        <a href="#slide2" class="btn btn-circle btn-xs opacity-50 hover:opacity-100">❮</a> 
        <a href="#slide1" class="btn btn-circle btn-xs opacity-50 hover:opacity-100">❯</a>
      </div>
    </div>
  </div>
</template>