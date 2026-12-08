import { getCategories } from '@/services/productServices'

export default {
  namespaced: true,

  state: () => ({
    categories: [],
    loading: false,
    error: null,
    isFetched: false
  }),

  getters: {
    categories: state => state.categories,

    categoryOptions: state => {
      return state.categories.map(category => ({
        label: category.name,
        value: category.name
      }))
    },

    isLoading: state => state.loading,

    error: state => state.error
  },

  mutations: {
    SET_CATEGORIES(state, categories) {
      state.categories = categories
    },

    SET_LOADING(state, loading) {
      state.loading = loading
    },

    SET_ERROR(state, error) {
      state.error = error
    },

    SET_FETCHED(state, isFetched) {
      state.isFetched = isFetched
    }
  },

  actions: {
    async fetchCategories({ state, commit }) {

      // Prevent duplicate API calls
      if (state.loading || state.isFetched) {
        return
      }

      commit('SET_LOADING', true)
      commit('SET_ERROR', null)

      try {
        const response = await getCategories()

        commit('SET_CATEGORIES', response.data)
        commit('SET_FETCHED', true)

      } catch (error) {
        commit(
          'SET_ERROR',
          error.response?.data?.message ||
          error.message ||
          'Unable to fetch categories'
        )

      } finally {
        commit('SET_LOADING', false)
      }
    }
  }
}