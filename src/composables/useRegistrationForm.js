import { computed } from 'vue'
import { useStore } from 'vuex'

import { registrationPages } from '@/config/registration'
import { useFormValidation } from './useFormValidation'

export function useRegistrationForm() {
  const store = useStore()

  // Vuex getters
  const currentStep = computed(
    () => store.getters['registration/currentStep']
  )

  const currentPage = computed(
    () => store.getters['registration/currentPage']
  )

  const totalSteps = computed(
    () => store.getters['registration/totalSteps']
  )

  const formValues = computed(
    () => store.getters['registration/formValues']
  )

  const submitted = computed(
    () => store.getters['registration/isSubmitted']
  )

  const isSubmitting = computed(
    () => store.getters['registration/isSubmitting']
  )

  const registrationId = computed(
    () => store.getters['registration/registrationId']
  )

  const submissionError = computed(
    () => store.getters['registration/submissionError']
  )

  const submissionResponse = computed(
    () => store.getters['registration/submissionResponse']
  )

  // Validation
  const {
    errors,
    validate,
    validateField,
    clearError,
    clearErrors
  } = useFormValidation(formValues)

  // Stepper labels
  const steps = registrationPages.map(
    page => page.stepLabel
  )

  // Current page fields
  const pageFields = computed(() => {
    const fields = currentPage.value.fields || []

    return fields
      .filter(isFieldVisible)
      .map(resolveFieldOptions)
  })

  // Review page sections
  const reviewPages = computed(() => {
    const sections = currentPage.value.sections || []

    return sections
      .map(sectionId =>
        registrationPages.find(page => page.id === sectionId)
      )
      .filter(Boolean)
  })

  // Conditional field visibility
  function isFieldVisible(field) {
    if (!field.visibleWhen) {
      return true
    }

    const {
      field: dependentField,
      value
    } = field.visibleWhen

    return formValues.value[dependentField] === value
  }

  // Resolve API-driven dropdown options
  function resolveFieldOptions(field) {
    if (!field.optionsSource) {
      return field
    }

    return {
      ...field,
      options: (store.getters[field.optionsSource] || [])
        .slice(0, field.optionsLimit ?? Infinity)
    }
  }

  // Update Vuex field
  function updateField(name, value) {
    store.commit('registration/SET_FIELD', {
      name,
      value
    })
  }

  // Update form values
  function updateFormValues(updatedValues) {
    Object.entries(updatedValues).forEach(([name, value]) => {
      if (formValues.value[name] !== value) {
        updateField(name, value)
        revalidateField(name)
      }
    })

    clearHiddenFieldErrors()
  }

  // Revalidate fields with existing errors
  function revalidateField(name) {
    const field = pageFields.value.find(
      field => field.name === name
    )

    if (!field || !errors.value[name]) {
      return
    }

    const error = validateField(field)

    if (error) {
      errors.value[name] = error
    } else {
      clearError(name)
    }
  }

  // Clear errors for hidden fields
  function clearHiddenFieldErrors() {
    const visibleFieldNames = new Set(
      pageFields.value.map(field => field.name)
    )

    Object.keys(errors.value).forEach(name => {
      if (!visibleFieldNames.has(name)) {
        clearError(name)
      }
    })
  }

  // Common navigation function
  function navigateToStep(step) {
    if (isSubmitting.value || submitted.value) {
      return
    }

    if (step < 0 || step >= totalSteps.value) {
      return
    }

    clearErrors()

    store.commit('registration/SET_STEP', step)
  }

  // Next page
  function nextStep() {
    if (isSubmitting.value || submitted.value) {
      return
    }

    if (!validate(pageFields.value)) {
      return
    }

    navigateToStep(currentStep.value + 1)
  }

  // Previous page
  function previousStep() {
    navigateToStep(currentStep.value - 1)
  }

  // Edit review section
  function editStep(pageId) {
    const stepIndex = registrationPages.findIndex(
      page => page.id === pageId
    )

    navigateToStep(stepIndex)
  }

  // Validate all registration pages
  function validateAllPages() {
    for (const [index, page] of registrationPages.entries()) {
      if (page.type !== 'form') {
        continue
      }

      if (!validate(page.fields || [])) {
        store.commit('registration/SET_STEP', index)
        return false
      }
    }

    return true
  }

  // Submit registration
  async function submitEmployee() {
    if (submitted.value || isSubmitting.value) {
      return
    }

    if (currentPage.value.type !== 'review') {
      nextStep()
      return
    }

    if (!validateAllPages()) {
      return
    }

    clearErrors()

    await store.dispatch('registration/submitRegistration')
  }

  // Restart registration
  function restartRegistration() {
    store.commit('registration/RESET_FORM')
    clearErrors()
  }

  return {
    // State
    currentStep,
    currentPage,
    totalSteps,
    formValues,
    submitted,
    isSubmitting,
    registrationId,
    submissionError,
    submissionResponse,

    // Form configuration
    steps,
    pageFields,
    reviewPages,
    errors,

    // Actions
    updateFormValues,
    nextStep,
    previousStep,
    editStep,
    submitEmployee,
    restartRegistration
  }
}