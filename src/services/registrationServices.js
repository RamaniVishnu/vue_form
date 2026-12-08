import { registrationApi } from './api'

export function submitRegistration(payload) {
  return registrationApi.post('/posts', payload)
}