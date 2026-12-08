<template>
  <DynamicForm
    title="Register your product"
    description="Register your product to get support, updates and extended warranty."
    :fields="pageFields"
    :model-value="formValues"
    :errors="errors"
    :hide-footer="submitted"
    @update:model-value="updateFormValues"
    @submit="submitEmployee"
  >

    <!-- Stepper -->
    <template #navigation>
      <FormStepper
        :steps="steps"
        :current-step="currentStep"
        :is-completed="submitted"
      />
    </template>

    <!-- Page heading -->
    <template #body-heading>
      <FormPageHeading
        v-if="!submitted"
        :title="currentPage.title"
        :description="currentPage.description"
        :loading="isProductPage && isCategoriesLoading"
        :error="isProductPage ? categoriesError : null"
        loading-text="Loading categories..."
        @retry="fetchCategoryOptions"
      />
    </template>

    <!-- Review and success pages -->
    <template
  v-if="submitted || currentPage.type === 'review'"
  #body-content
>
  <ComponentLoader
    v-if="isSubmitting"
    message="Submitting your registration..."
  />

  <RegistrationSuccess
    v-else-if="submitted"
    :registration-id="registrationId"
    :email="submissionResponse.personal.email"
    @restart="restartRegistration"
  />

  <RegistrationReview
    v-else
    :pages="reviewPages"
    :values="formValues"
    :submission-error="submissionError"
    @edit="editStep"
  />
</template>

    <!-- Footer page number -->
    <template #footer-left>
      <span>
        Step {{ currentStep + 1 }} of {{ totalSteps }}
      </span>
    </template>

    <!-- Footer buttons -->
    <template #actions>
      <FormActions
        :current-step="currentStep"
        :total-steps="totalSteps"
        :is-submitting="isSubmitting"
        @back="previousStep"
        @next="nextStep"
      />
    </template>

  </DynamicForm>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
// Components
import ComponentLoader from '@/components/common/ComponentLoader.vue'
import DynamicForm from '@/components/forms/DynamicForm.vue'
import FormStepper from '@/components/forms/FormStepper.vue'
import FormPageHeading from '@/components/forms/FormPageHeading.vue'
import FormActions from '@/components/forms/FormActions.vue'

//lazy loading

const RegistrationReview = defineAsyncComponent({
  loader: () =>
    import('@/components/forms/RegistrationReview.vue'),

  loadingComponent: ComponentLoader,

  delay: 200,

  timeout: 10000
})

const RegistrationSuccess = defineAsyncComponent({
  loader: () =>
    import('@/components/forms/RegistrationSuccess.vue'),

  loadingComponent: ComponentLoader,

  delay: 200,

  timeout: 10000
})

// Composables
import { useRegistrationForm } from '@/composables/useRegistrationForm'
import { useCategories } from '@/composables/useCategories'

const {
  currentStep,
  currentPage,
  totalSteps,
  formValues,
  submitted,
  isSubmitting,
  registrationId,
  submissionError,
  submissionResponse,
  steps,
  pageFields,
  reviewPages,
  errors,
  updateFormValues,
  nextStep,
  previousStep,
  editStep,
  submitEmployee,
  restartRegistration
} = useRegistrationForm()

const {
  isCategoriesLoading,
  categoriesError,
  fetchCategoryOptions
} = useCategories(currentPage)

const isProductPage = computed(
  () => currentPage.value.id === 'productDetails'
)
</script>