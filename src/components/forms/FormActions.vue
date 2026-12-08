<template>
  <BaseButton
    type="button"
    variant="secondary"
    :disabled="currentStep === 0 || isSubmitting"
    @click="$emit('back')"
  >
    Back
  </BaseButton>

  <BaseButton
    v-if="currentStep < totalSteps - 1"
    type="button"
    @click="$emit('next')"
  >
    Next
  </BaseButton>

  <BaseButton
    v-else
    type="submit"
    :disabled="isSubmitting"
  >
    <span class="desktop-submit-text">
      {{ isSubmitting ? 'Submitting...' : 'Submit Registration' }}
    </span>

    <span class="mobile-submit-text">
      {{ isSubmitting ? 'Submitting...' : 'Submit' }}
    </span>
  </BaseButton>
</template>

<script setup>
import BaseButton from './BaseButton.vue'

defineProps({
  currentStep: {
    type: Number,
    required: true
  },

  totalSteps: {
    type: Number,
    required: true
  },

  isSubmitting: {
    type: Boolean,
    default: false
  }
})

defineEmits(['back', 'next'])
</script>

<style scoped lang="scss">
.desktop-submit-text {
  display: inline;

  @include mobile {
    display: none;
  }
}

.mobile-submit-text {
  display: none;

  @include mobile {
    display: inline;
  }
}
</style>