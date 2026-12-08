<template>
  <div class="page-heading">
    <h2>{{ title }}</h2>

    <p>{{ description }}</p>

    <p
      v-if="loading"
      class="api-loading"
      role="status"
    >
      {{ loadingText }}
    </p>

    <div
      v-else-if="error"
      class="api-error"
      role="alert"
    >
      <span>{{ error }}</span>

      <button
        type="button"
        class="retry-button"
        @click="$emit('retry')"
      >
        Retry
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,

  description: String,

  loading: {
    type: Boolean,
    default: false
  },

  loadingText: {
    type: String,
    default: 'Loading...'
  },

  error: {
    type: String,
    default: null
  }
})

defineEmits(['retry'])
</script>

<style scoped lang="scss">
.page-heading {
  margin-bottom: 24px;

  h2 {
    font-size: 18px;
    font-weight: 600;
    color: $color-text-primary;
    margin: 0 0 6px;
  }

  p {
    font-size: 14px;
    color: $color-text-secondary;
    margin: 0;
    line-height: 1.5;
  }

  .api-loading {
    font-size: 13px;
    color: $color-text-secondary;
    margin-top: 10px;
  }

  .api-error {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    font-size: 13px;
    color: $color-error;
    margin-top: 10px;
  }

  .retry-button {
    border: none;
    background: transparent;
    color: $color-primary;
    font-size: inherit;
    font-weight: 600;
    cursor: pointer;
    padding: 0;
    text-decoration: underline;

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 3px;
    }
  }

  @include mobile {
    margin-bottom: $mobile-spacing-md;

    h2 {
      font-size: $mobile-font-xl;
      line-height: 1.3;
      margin: 0 0 5px;
    }

    p {
      font-size: $mobile-font-sm;
      line-height: 1.5;
    }

    .api-loading,
    .api-error {
      font-size: $mobile-font-sm;
    }
  }
}
</style>