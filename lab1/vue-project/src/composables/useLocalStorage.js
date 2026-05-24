import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue) {
  const storedValue = localStorage.getItem(key)
  
  const initialValue = storedValue ? JSON.parse(storedValue) : defaultValue
  
  const stateRef = ref(initialValue)

  watch(
    stateRef,
    (newValue) => {
      localStorage.setItem(key, JSON.stringify(newValue))
    },
    { deep: true }
  )

  return stateRef
}