<template>
  <div class="review-sections">
    <ReviewSection
      v-for="page in pages"
      :key="page.id"
      :title="page.title"
      :fields="page.fields"
      :review-fields="page.reviewFields || []"
      :values="values"
      @edit="$emit('edit', page.id)"
    />

    <div
      v-if="submissionError"
      class="submission-error"
      role="alert"
    >
      {{ submissionError }}

      <p>Please try submitting your registration again.</p>
    </div>
  </div>
</template>

<script setup>
import ReviewSection from './ReviewSection.vue'

defineProps({
  pages: {
    type: Array,
    default: () => []
  },

  values: {
    type: Object,
    required: true
  },

  submissionError: {
    type: String,
    default: null
  }
})

defineEmits(['edit'])
</script>

<style scoped lang="scss">
.review-sections {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;

  @include mobile {
    gap: $mobile-spacing-lg;
  }
}

.submission-error {
  padding: 12px;
  border: 1px solid $color-error;
  border-radius: $radius-sm;
  color: $color-error;
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;

  p {
    margin: 6px 0 0;
    font-size: 13px;
  }

  @include mobile {
    padding: $mobile-spacing-lg;
    font-size: $mobile-font-sm;

    p {
      font-size: $mobile-font-xs;
    }
  }
}
</style>