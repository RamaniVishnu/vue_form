import { registrationPages } from '@/config/registration'

import { submitRegistration } from '@/services/registrationServices'

import { createRegistrationPayload } from '@/utils/registrationPayload'


function createInitialValues() {
  return Object.fromEntries(
    registrationPages
      .flatMap(page => page.fields || [])
      .map(field => [
        field.name,
        field.defaultValue ?? ''
      ])
  )
}


export default {
  namespaced: true,

  state: () => ({
    currentStep: 0,
    values: createInitialValues(),

    // Submission state
    isSubmitting: false,
    submissionError: null,
    submissionResponse: null
  }),

  getters: {
    formValues: state => state.values,

    currentStep: state => state.currentStep,

    currentPage: state => {
      return registrationPages[state.currentStep]
    },

    totalSteps: () => registrationPages.length,

    // Submission getters
    isSubmitting: state => state.isSubmitting,

    submissionError: state => state.submissionError,

    submissionResponse: state => state.submissionResponse,

    isSubmitted: state => {
      return state.submissionResponse !== null
    },

    registrationId: state => {
      return state.submissionResponse?.id ?? null
    }
  },

  mutations: {
    SET_FIELD(state, { name, value }) {
      if (Object.hasOwn(state.values, name)) {
        state.values[name] = value
      }
    },

    SET_STEP(state, step) {
      if (
        Number.isInteger(step) &&
        step >= 0 &&
        step < registrationPages.length
      ) {
        state.currentStep = step
      }
    },

    SET_SUBMITTING(state, status) {
      state.isSubmitting = status
    },

    SET_SUBMISSION_ERROR(state, error) {
      state.submissionError = error
    },

    SET_SUBMISSION_RESPONSE(state, response) {
      state.submissionResponse = response
    },

    RESET_FORM_VALUES(state) {
      state.values = createInitialValues()
      state.currentStep = 0
    },

    RESET_FORM(state) {
      state.values = createInitialValues()
      state.currentStep = 0

      state.isSubmitting = false
      state.submissionError = null
      state.submissionResponse = null
    }
  },

  actions: {
    async submitRegistration({ state, commit }) {

      // Prevent duplicate submissions
      if (state.isSubmitting || state.submissionResponse) {
        return
      }

      commit('SET_SUBMITTING', true)
      commit('SET_SUBMISSION_ERROR', null)

      try {

         const payload = createRegistrationPayload(state.values)

  console.log('Registration Request Payload:', payload)

  // Execute POST request
  const response = await submitRegistration(payload)

  // Log API response
  console.log('Registration API Response:', response.data)
  console.log('Registration API Status:', response.status)

  // Verify registration ID
  if (response.data?.id == null) {
    throw new Error('Registration ID was not returned')
  }

  // Store response in Vuex
  commit('SET_SUBMISSION_RESPONSE', response.data)
  commit('RESET_FORM_VALUES')

      } catch (error) {
console.error('Registration API Error:', error)
        commit(
          'SET_SUBMISSION_ERROR',
          error.response?.data?.message ||
          error.message ||
          'Unable to submit registration. Please try again.'
        )

      } finally {
        commit('SET_SUBMITTING', false)
      }
    }
  }
}