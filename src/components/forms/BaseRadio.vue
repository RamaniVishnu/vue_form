<template>
  <div
    class="radio-group"
    role="radiogroup"
    :aria-label="ariaLabelledby ? undefined : label"
    :aria-labelledby="ariaLabelledby"
    :aria-describedby="ariaDescribedby"
    :aria-invalid="ariaInvalid"
    :aria-required="required"
  >

    <label
      v-for="(option, index) in options"
      :key="option.value"
      :for="`${id}-${index}`"
      class="radio-option"
    >

      <input
        :id="`${id}-${index}`"
        type="radio"
        :name="id"
        :value="option.value"
        :checked="modelValue === option.value"
        :required="required"
        :aria-invalid="ariaInvalid"
        :aria-describedby="ariaDescribedby"
        @change="$emit('update:modelValue', option.value)"
      />

      <span>{{ option.label }}</span>

    </label>

  </div>
</template>

<script setup>
defineOptions({
  inheritAttrs: false
})

defineProps({
  id: String,

  label: String,

  modelValue: {
    type: String,
    default: ''
  },

  options: {
    type: Array,
    default: () => []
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
  },

  ariaLabelledby: {
    type: String,
    default: undefined
  }
})

defineEmits(['update:modelValue'])
</script>

<style scoped lang="scss">
.radio-group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
}

.radio-option {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;

  input {
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: $color-primary;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 3px;
    }
  }
}

@include mobile {
  .radio-group {
    gap: $mobile-spacing-xl;
  }

  .radio-option {
    font-size: $mobile-font-md;

    input {
      width: $mobile-selection-size;
      height: $mobile-selection-size;
    }
  }
}
</style>