<template>
  <main class="global-error-page">

    <div class="error-container">

      <div
        class="error-icon"
        aria-hidden="true"
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path
            d="M10.29 3.86 1.82 18a2 2 0 0 0
               1.71 3h16.94a2 2 0 0 0
               1.71-3L13.71 3.86a2 2 0 0 0
               -3.42 0Z"
          />

          <line x1="12" y1="9" x2="12" y2="13" />

          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </div>

      <h1
        ref="errorHeading"
        tabindex="-1"
      >
        Something went wrong
      </h1>

      <p class="error-description">
        An unexpected error occurred.
        Please try again or reload the application.
      </p>

      <div class="error-actions">

        <BaseButton
          type="button"
          @click="$emit('retry')"
        >
          Try Again
        </BaseButton>

        <BaseButton
          type="button"
          variant="secondary"
          @click="reloadApplication"
        >
          Reload Application
        </BaseButton>

      </div>

      <p class="error-footer">
        We apologize for the inconvenience.
      </p>

    </div>

  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import BaseButton from '@/components/forms/BaseButton.vue'

defineEmits(['retry'])

const errorHeading = ref(null)

onMounted(() => {
  errorHeading.value?.focus()
})

function reloadApplication() {
  window.location.reload()
}
</script>

<style scoped lang="scss">
.global-error-page {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  box-sizing: border-box;
}

.error-container {
  width: 100%;
  max-width: 500px;
  padding: 40px 32px;
  background: $color-white;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  text-align: center;
  box-sizing: border-box;
}

.error-icon {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: #fef2f2;
  color: $color-error;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
}

h1 {
  font-size: 24px;
  font-weight: 600;
  color: $color-text-primary;
  margin: 0 0 12px;

  @include focus-visible;
}

.error-description {
  font-size: 14px;
  color: $color-text-secondary;
  line-height: 1.6;
  margin: 0 0 24px;
}

.error-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 320px;
  margin: 0 auto;

  :deep(button) {
    width: 100%;
    min-height: 44px;
  }
}

.error-footer {
  font-size: 12px;
  color: $color-text-secondary;
  margin: 24px 0 0;
}

@include mobile {
  .global-error-page {
    padding: $mobile-spacing-lg;
  }

  .error-container {
    padding: 28px 16px;
  }

  .error-icon {
    width: 60px;
    height: 60px;

    svg {
      width: 30px;
      height: 30px;
    }
  }

  h1 {
    font-size: $mobile-font-xxl;
  }

  .error-description {
    font-size: $mobile-font-md;
  }

  .error-footer {
    font-size: $mobile-font-xs;
  }
}
</style>