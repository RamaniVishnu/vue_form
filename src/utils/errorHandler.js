import { useGlobalError } from '@/composables/useGlobalError'

const { setGlobalError } = useGlobalError()

export function handleGlobalError(error, source = 'Unknown') {

  const normalizedError =
    error instanceof Error
      ? error
      : new Error(String(error ?? 'Unknown error'))

  // Log detailed error information during development
  if (import.meta.env.DEV) {
    console.error('Global Application Error:', {
      message: normalizedError.message,
      stack: normalizedError.stack,
      source
    })
  }

  // Update global error state
  setGlobalError({
    message: 'An unexpected error occurred.',
    source,
    timestamp: new Date().toISOString()
  })
}