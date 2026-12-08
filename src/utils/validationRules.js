function isEmpty(value) {
  return (
    value === undefined ||
    value === null ||
    (typeof value === 'string' && value.trim() === '') ||
    (Array.isArray(value) && value.length === 0)
  )
}

function parseDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null
  }

  const date = new Date(`${value}T00:00:00`)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  const [year, month, day] = value.split('-').map(Number)

  if (
    date.getFullYear() !== year ||
    date.getMonth() + 1 !== month ||
    date.getDate() !== day
  ) {
    return null
  }

  return date
}

function getToday() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return today
}

export const validationRules = {

  required(value, rule, field) {
    if (rule && (isEmpty(value) || value === false)) {
      return `${field.label} is required`
    }

    return ''
  },

  email(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    return pattern.test(value)
      ? ''
      : 'Please enter a valid email address'
  },

  pattern(value, rule, field) {
    return new RegExp(rule).test(value)
      ? ''
      : field.helperText || `${field.label} is invalid`
  },

  minAge(value, rule) {
    const birthDate = parseDate(value)
    const today = getToday()

    if (!birthDate || birthDate > today) {
      return 'Please enter a valid date of birth'
    }

    let age = today.getFullYear() - birthDate.getFullYear()

    const monthDifference =
      today.getMonth() - birthDate.getMonth()

    if (
      monthDifference < 0 ||
      (
        monthDifference === 0 &&
        today.getDate() < birthDate.getDate()
      )
    ) {
      age--
    }

    return age >= rule
      ? ''
      : `You must be at least ${rule} years old`
  },

  maxPastYears(value, rule) {
    const selectedDate = parseDate(value)
    const today = getToday()

    if (!selectedDate) {
      return 'Please enter a valid date'
    }

    if (selectedDate > today) {
      return 'Purchase date cannot be in the future'
    }

    const minimumDate = new Date(today)

    minimumDate.setFullYear(
      minimumDate.getFullYear() - rule
    )

    // Handle leap-year date rollover
    if (minimumDate.getMonth() !== today.getMonth()) {
      minimumDate.setDate(0)
    }

    return selectedDate >= minimumDate
      ? ''
      : `Purchase date must be within the last ${rule} years`
  },

  minLength(value, rule, field) {
    return String(value).length >= rule
      ? ''
      : `${field.label} must contain at least ${rule} characters`
  },

  number(value, rule, field) {
    return !rule || Number.isFinite(Number(value))
      ? ''
      : `${field.label} must be a number`
  },

  minValue(value, rule, field) {
    return Number(value) >= rule
      ? ''
      : `${field.label} must be at least ${rule}`
  },

  maxValue(value, rule, field) {
    return Number(value) <= rule
      ? ''
      : `${field.label} must not exceed ${rule}`
  },

  integer(value, rule, field) {
    return !rule || Number.isInteger(Number(value))
      ? ''
      : `${field.label} must be a whole number`
  }
}

export { isEmpty }