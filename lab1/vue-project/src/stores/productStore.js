import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useApi } from '@/composables/useApi'

export const useProductStore = defineStore('product', () => {
  const api = useApi()
  
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      products.value = await api.getAll('/products')
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function decreaseStock(productId) {
    const targetProduct = products.value.find(p => p.id === productId)
    if (targetProduct && targetProduct.stock > 0) {
      targetProduct.stock--
      
      try {
        await api.update('/products', productId, targetProduct)
      } catch (err) {
        console.error('[Rollback Engine Activation] Sync failed, restoring inventory state counter.')
        targetProduct.stock++
        error.value = `Failed to sync inventory item to server database: ${err.message}`
      }
    }
  }

  async function increaseStock(productId) {
  const targetProduct = products.value.find(
    p => p.id === productId
  )

  if (targetProduct) {
    targetProduct.stock++

    try {
      await api.update('/products', productId, targetProduct)
    } catch (err) {
      targetProduct.stock--
      error.value = err.message
    }
  }
}

  function getProductById(id) {

    return products.value.find(p => Number(p.id) === Number(id))
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
    increaseStock,
    decreaseStock,
    getProductById
  }
})