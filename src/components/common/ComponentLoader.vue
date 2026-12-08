
<template>
  <div
    class="component-loader"
    role="status"
    aria-live="polite"
  >
    <div
      class="loader-spinner"
      aria-hidden="true"
    ></div>

    <p class="loader-message">{{ message }}</p>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'Loading...'
  }
})
</script>

<style scoped lang="scss">

.component-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 180px;
  padding: 24px;
}

.loader-spinner {
  width: 36px;
  height: 36px;
  border: 3px solid $color-border;
  border-top-color: $color-primary;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.loader-message {
  margin: 0;
  font-size: 14px;
  color: $color-text-secondary;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loader-spinner {
    animation: none;
  }
}
</style>
