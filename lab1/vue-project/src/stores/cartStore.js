import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { useProductStore } from './productStore'

export const useCartStore = defineStore('cart', () => {
  const productStore = useProductStore()
  
  const items = useLocalStorage('cart', [])

  const totalItems = computed(() => {
    return items.value.reduce((total, entry) => total + entry.qty, 0)
  })

  const totalPrice = computed(() => {
    return items.value.reduce((total, entry) => total + (entry.price * entry.qty), 0)
  })

  function addToCart(product) {

    if (product.stock <= 0) return

    const existingMatch = items.value.find(item => item.id === product.id)
    if (existingMatch) {
      existingMatch.qty++
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        qty: 1
      })
    }

    productStore.decreaseStock(product.id)
  }

  function removeFromCart(id) {
    const itemIndex = items.value.findIndex(item => item.id === id)
    if (itemIndex !== -1) {
      productStore.increaseStock(id)
      items.value.splice(itemIndex, 1)
    }
  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    clearCart
  }
})