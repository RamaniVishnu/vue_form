import { computed, watch } from 'vue'
import { useStore } from 'vuex'

export function useCategories(currentPage) {
  const store = useStore()

  const isCategoriesLoading = computed(
    () => store.getters['products/isLoading']
  )

  const categoriesError = computed(
    () => store.getters['products/error']
  )

  function fetchCategoryOptions() {
    return store.dispatch('products/fetchCategories')
  }

  watch(
    () => currentPage.value.id,
    (pageId) => {
      if (pageId === 'productDetails') {
        fetchCategoryOptions()
      }
    },
    { immediate: true }
  )

  return {
    isCategoriesLoading,
    categoriesError,
    fetchCategoryOptions
  }
}