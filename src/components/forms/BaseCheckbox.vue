<template>
  <label
    :for="id"
    class="checkbox-wrapper"
  >

    <input
      :id="id"
      type="checkbox"
      :checked="modelValue"
      :required="required"
      :aria-invalid="ariaInvalid"
      :aria-describedby="ariaDescribedby"
      @change="
        $emit('update:modelValue', $event.target.checked)
      "
    />

    <span>{{ label }}</span>

  </label>
</template>

<script setup>
defineOptions({
  inheritAttrs: false
})

defineProps({
  id: String,

  label: String,

  modelValue: {
    type: Boolean,
    default: false
  },

  required: {
    type: Boolean,
    default: false
  },

  ariaInvalid: {
    type: Boolean,
    default: false
  },

  ariaDescribedby: {
    type: String,
    default: undefined
  }
})

defineEmits(['update:modelValue'])
</script>

<style scoped lang="scss">
.checkbox-wrapper {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  cursor: pointer;

  input {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    margin: 2px 0 0;
    accent-color: $color-primary;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 3px;
    }
  }

  span {
    overflow-wrap: anywhere;
  }
}

@include mobile {
  .checkbox-wrapper {
    font-size: $mobile-font-md;

    input {
      width: $mobile-selection-size;
      height: $mobile-selection-size;
    }
  }
}
</style>