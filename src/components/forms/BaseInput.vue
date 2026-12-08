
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
    <input
  :id="id"
  :type="type"
  :value="modelValue"
  :placeholder="placeholder"
  :required="required"
  :aria-invalid="ariaInvalid || Boolean(error)"
  :aria-describedby="ariaDescribedby"
  :aria-labelledby="ariaLabelledby"
  @input="$emit('update:modelValue', $event.target.value)"
/>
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
  type: {
    type: String,
    default: 'text'
  },
  hideLabel: {
  type: Boolean,
  default: false
},
hideError: {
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
},
  placeholder: String,
  error: String,
  required: Boolean,
  field: Object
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



input {
    @include focus-visible;
  padding: 11px;
  border: 1px solid #ccc;
  border-radius: 5px;
  width: 100%;
  box-sizing: border-box;
}

/* mobile vieport */
@include mobile {

  input {
    @include mobile-form-control;


    &::placeholder {
      font-size: $mobile-font-md;
    }
  }

  input[type='date'] {
    width: 100%;
    min-width: 0;
    max-width: 100%;
  }

  label {
    font-size: $mobile-font-md;
    margin-bottom: $mobile-spacing-xs;
  }
}
</style>
