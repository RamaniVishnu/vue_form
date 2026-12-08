import { createApp } from 'vue'

import App from './App.vue'
import store from './store'

import { handleGlobalError } from '@/utils/errorHandler'

const app = createApp(App)

// Vuex integration
app.use(store)

if (import.meta.env.DEV && window.Cypress) {
  window.__APP_STORE__ = store
}
// Vue global error handler
app.config.errorHandler = (error, instance, info) => {

  handleGlobalError(error, `Vue: ${info}`)

}

// Browser JavaScript error handler
window.addEventListener('error', event => {

  handleGlobalError(
    event.error || event.message,
    'Browser Runtime Error'
  )

})

// Unhandled async error handler
window.addEventListener('unhandledrejection', event => {

  handleGlobalError(
    event.reason,
    'Unhandled Promise Rejection'
  )

})

// Mount application
app.mount('#app')