import { ref } from 'vue'

import {
  validationRules,
  isEmpty
} from '@/utils/validationRules'

export function useFormValidation(formValues) {

  const errors = ref({})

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

  function validateField(field) {

    // Ignore hidden fields
    if (!isFieldVisible(field)) {
      return ''
    }

    const value = formValues.value[field.name]

    const rules = {
      ...(field.required ? { required: true } : {}),
      ...field.rules
    }

    // Validate required fields first
    if (rules.required) {
      const error = validationRules.required(
        value,
        rules.required,
        field
      )

      if (error) {
        return error
      }
    }

    // Ignore empty optional fields
    if (isEmpty(value)) {
      return ''
    }

    // Execute configured validation rules
    for (const [ruleName, ruleValue] of Object.entries(rules)) {

      if (ruleName === 'required' || ruleValue === false) {
        continue
      }

      const validator = validationRules[ruleName]

      if (!validator) {
        console.warn(
          `Unknown validation rule: ${ruleName}`
        )
        continue
      }

      const error = validator(
        value,
        ruleValue,
        field
      )

      if (error) {
        return error
      }
    }

    return ''
  }

  function validate(fields) {

    const newErrors = {}

    fields.forEach(field => {
      const error = validateField(field)

      if (error) {
        newErrors[field.name] = error
      }
    })

    errors.value = newErrors

    return Object.keys(newErrors).length === 0
  }

  function clearError(fieldName) {
    delete errors.value[fieldName]
  }

  function clearErrors() {
    errors.value = {}
  }

  return {
    errors,
    validate,
    validateField,
    clearError,
    clearErrors
  }
}