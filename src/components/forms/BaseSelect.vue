
<template>
  <div class="form-group">

    <slot
  v-if="!hideLabel"
  name="label"
  :label="label"
  :field="field"
>
  <label :for="id">{{ label }}</label>
</slot>

    <slot
      name="input"
      :field="field"
      :modelValue="modelValue"
      :update="updateValue"
    >
      <select
  :id="id"
  :value="modelValue"
  :required="required"
  :aria-invalid="ariaInvalid ?? Boolean(error)"
  :aria-describedby="ariaDescribedby"
  :aria-labelledby="ariaLabelledby"
  @change="$emit('update:modelValue', $event.target.value)"
>
  <option value="" disabled>
    {{ placeholder || 'Select an option' }}
  </option>

  <option
    v-for="option in options"
    :key="option.value"
    :value="option.value"
  >
    {{ option.label }}
  </option>
</select>
    </slot>

    <slot
  v-if="!hideError"
  name="error"
  :error="error"
>
  <FormError :message="error" />
</slot>

  </div>
</template>

<script setup>
import FormError from './FormError.vue'

defineProps({
  id: String,
  label: String,
  modelValue: [String, Number],
  options: {
    type: Array,
    default: () => []
  },
  hideLabel: {
  type: Boolean,
  default: false
},
hideError: {
  type: Boolean,
  default: false
},
  placeholder: String,
  error: String,
  required: Boolean,
  field: Object,
  ariaInvalid: {
  type: Boolean,
  default: undefined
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

defineOptions({
  inheritAttrs: false
})

const emit = defineEmits(['update:modelValue'])

function updateValue(value) {
  emit('update:modelValue', value)
}
</script>

<style scoped lang="scss">
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

label {
  font-weight: 600;
}

select {
    @include focus-visible;
  padding: 11px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background: white;
}

/* mobile viewport */
@include mobile {

  select {
    @include mobile-form-control;
  }

  label {
    font-size: $mobile-font-md;
    margin-bottom: $mobile-spacing-xs;
  }
}
</style>
