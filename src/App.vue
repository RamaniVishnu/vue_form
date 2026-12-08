<template>

  <GlobalErrorPage
    v-if="globalError"
    @retry="retryApplication"
  />

  <EmployeeForm
    v-else
  />

</template>

<script setup>
import EmployeeForm from '@/views/EmployeeForm.vue'

import GlobalErrorPage from
  '@/components/common/GlobalErrorPage.vue'

import { useGlobalError } from
  '@/composables/useGlobalError'

const {
  globalError,
  clearGlobalError
} = useGlobalError()

function retryApplication() {
  clearGlobalError()
}
</script>