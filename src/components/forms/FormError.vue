<template>
  <p
    v-if="message"
    class="form-error"
  >
    {{ message }}
  </p>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: ''
  }
})
</script>

<style scoped lang="scss">
.form-error {
  color: $color-error;
  font-size: 13px;
  line-height: 1.4;
  margin: 2px 0;
  overflow-wrap: anywhere;

  @include mobile {
    font-size: $mobile-font-xs;
  }
}
</style>