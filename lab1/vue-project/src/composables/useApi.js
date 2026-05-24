import { ref } from 'vue'

export function useApi(baseUrl = 'http://localhost:3000') {
  const data = ref(null)
  const error = ref(null)
  const loading = ref(false)

  async function request(endpoint, options = {}) {
    loading.value = true
    error.value = null
    try {
      const response = await fetch(`${baseUrl}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        ...options
      })

      if (!response.ok) {
        throw new Error(`HTTP Error Status: ${response.status} — ${response.statusText}`)
      }

      return await response.json()
    } catch (err) {
      error.value = err.message || 'An unhandled exception occurred during transit.'
      console.error(`[API Engine Failure]: ${err.message}`)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function getAll(resource) {
    const result = await request(resource)
    data.value = result
    return result
  }

  async function getOne(resource, id) {
    const result = await request(`${resource}/${id}`)
    data.value = result
    return result
  }

  async function update(resource, id, payload) {
    const result = await request(`${resource}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    })
    data.value = result
    return result
  }

  return {
    data,
    error,
    loading,
    getAll,
    getOne,
    update
  }
}