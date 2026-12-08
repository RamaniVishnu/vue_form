import { createStore } from 'vuex'

import registration from './modules/registration'
import products from './modules/products'

const store = createStore({
  modules: {
    registration,
    products
  }
})

export default store