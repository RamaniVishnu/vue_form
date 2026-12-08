
<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="['base-button', variant]"
  >
    <slot>Submit</slot>
  </button>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'button'
  },
  variant: {
    type: String,
    default: 'primary'
  },
  disabled: {
  type: Boolean,
  default: false
}
})
</script>

<style scoped lang="scss">

:global(button:not(:disabled)) {
  cursor: pointer;
}

.base-button {
  padding: 7px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
}

.primary {
  background: #2563eb;
  color: white;
}

.secondary {
  background: #e5e7eb;
  color: #333;
}

.danger {
  background: #dc2626;
  color: white;
}

.base-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button:disabled {
  background-color: $color-disabled-background;
  color: $color-disabled-text;
  border: 1px solid $color-disabled-border;
  cursor: not-allowed;
  opacity: 1;

  &:hover {
    background-color: $color-disabled-background;
    color: $color-disabled-text;
    border-color: $color-disabled-border;
  }
}

/* mobile viewport */
@include mobile {
  button {
    min-width: 0;
    min-height: $mobile-button-height;
    height: $mobile-button-height;
    padding: $mobile-button-padding;
    font-size: $mobile-button-font-size;
    font-weight: 500;
    border-radius: $mobile-button-radius;
    line-height: 1.2;
    box-sizing: border-box;
    white-space: nowrap;
  }
}
</style>
