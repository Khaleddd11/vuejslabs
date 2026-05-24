<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cartStore'

const router = useRouter()
const cartStore = useCartStore()
const { items, totalPrice } = storeToRefs(cartStore)

// Bonus Challenge States: Form parameters reactive bindings data
const customerName = ref('')
const deliveryAddress = ref('')
const orderCompleted = ref(false)

const isFormValid = computed(() => {
  return customerName.value.trim().length >= 3 && deliveryAddress.value.trim().length >= 10
})

function executeOrderCheckout() {
  if (!isFormValid.value) return
  
  console.log(`[Checkout Engine] Processing order for ${customerName.value} to destination: ${deliveryAddress.value}`)

  cartStore.clearCart()
  orderCompleted.value = true
  
  setTimeout(() => {
    router.push('/')
  }, 2500)
}

onMounted(() => console.log('CartView.vue view container mounted'))
onUnmounted(() => console.log('CartView.vue view container unmounted'))
</script>

<template>
  <div class="space-y-8 max-w-4xl mx-auto">
    <div class="border-b border-base-200 pb-3">
      <h1 class="text-3xl font-black tracking-tight text-base-content">Your Shopping Cart Bag</h1>
      <p class="text-xs text-base-content/60 font-medium mt-1">Review items and fill delivery parameters to verify fulfillment.</p>
    </div>

    <div v-if="orderCompleted" class="alert alert-success shadow-md rounded-xl p-6 text-center flex flex-col gap-2">
      <h3 class="text-lg font-black">Purchase Order Dispatched Successfully!</h3>
      <p class="text-sm opacity-95">Thank you for shopping at ShopDash, {{ customerName }}. Clearing basket items and redirecting to storefront index...</p>
    </div>

    <div v-else-if="items.length === 0" class="text-center py-16 card bg-base-200/50 border border-base-200 rounded-2xl max-w-md mx-auto gap-3">
      <p class="text-base font-bold text-base-content/50">Your shopping basket is completely empty.</p>
      <button @click="router.push('/')" class="btn btn-sm btn-primary w-fit mx-auto font-bold px-6">Go Browse Catalog</button>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
      <div class="md:col-span-2 space-y-4">
        <div v-for="item in items" :key="item.id" class="flex items-center justify-between p-4 bg-base-100 border border-base-200 rounded-xl shadow-sm gap-4">
          <div class="space-y-1">
            <h4 class="font-bold text-base text-base-content leading-tight">{{ item.name }}</h4>
            <p class="text-xs font-semibold text-base-content/60">Unit Price: ${{ item.price }} — Quantity Loop Counter: <span class="badge badge-sm badge-neutral font-bold">{{ item.qty }}</span></p>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-base font-black text-base-content">${{ (item.price * item.qty).toFixed(2) }}</span>
            <button @click="cartStore.removeFromCart(item.id)" class="btn btn-ghost btn-xs text-error font-bold hover:bg-error/10">Remove</button>
          </div>
        </div>
      </div>

      <div class="card bg-base-200 border border-base-300 p-5 rounded-2xl space-y-4 shadow-sm">
        <h3 class="font-black text-md text-base-content border-b border-base-300/60 pb-2">Order Checkout Summary</h3>
        
        <div class="flex justify-between items-center font-bold text-sm">
          <span>Overall Total Balance Due:</span>
          <span class="text-xl font-black text-primary">${{ totalPrice.toFixed(2) }}</span>
        </div>

        <form @submit.prevent="executeOrderCheckout" class="space-y-3 pt-2">
          <div class="form-control">
            <label class="label py-1"><span class="label-text text-xs font-bold text-base-content/70">Customer Full Name:</span></label>
            <input v-model="customerName" type="text" placeholder="Min 3 letters required" class="input input-sm input-bordered rounded-lg text-sm bg-base-100" />
          </div>

          <div class="form-control">
            <label class="label py-1"><span class="label-text text-xs font-bold text-base-content/70">Delivery Destination Address:</span></label>
            <textarea v-model="deliveryAddress" rows="2" placeholder="Min 10 characters required" class="textarea textarea-sm textarea-bordered rounded-lg text-sm bg-base-100 resize-none"></textarea>
          </div>

          <button type="submit" class="btn btn-primary btn-sm w-full font-black mt-2 shadow-sm rounded-lg" :disabled="!isFormValid">
            Submit Complete Order
          </button>
        </form>
      </div>
    </div>
  </div>
</template>