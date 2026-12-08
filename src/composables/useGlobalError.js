import { ref, readonly } from 'vue'

const globalError = ref(null)

export function useGlobalError() {

  function setGlobalError(error) {
    globalError.value = error
  }

  function clearGlobalError() {
    globalError.value = null
  }

  return {
    globalError: readonly(globalError),
    setGlobalError,
    clearGlobalError
  }
}