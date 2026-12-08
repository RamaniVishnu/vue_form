import axios from 'axios'

const commonConfig = {
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json; charset=UTF-8'
  }
}

// Category API
const api = axios.create({
  ...commonConfig,
  baseURL: 'https://dummyjson.com'
})

// Registration API
export const registrationApi = axios.create({
  ...commonConfig,
  baseURL: 'https://jsonplaceholder.typicode.com'
})

export default api