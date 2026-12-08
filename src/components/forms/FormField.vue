<template>
  <div class="form-field">

    <!-- Field label -->
    <slot
      v-if="!field.hideLabel"
      name="label"
      :field="field"
      :label="field.label"
      :label-id="labelId"
    >
      <!-- Radio group label -->
      <span
        v-if="isRadioGroup"
        :id="labelId"
        class="field-label"
      >
        {{ field.label }}

        <span
          v-if="isRequired"
          class="required"
          aria-hidden="true"
        >
          *
        </span>
      </span>

      <!-- Standard input label -->
      <label
        v-else
        :id="labelId"
        :for="field.name"
        class="field-label"
      >
        {{ field.label }}

        <span
          v-if="isRequired"
          class="required"
          aria-hidden="true"
        >
          *
        </span>
      </label>
    </slot>

    <!-- Dynamic input component -->
    <slot :control-attrs="controlAttrs" />

    <!-- Helper text -->
    <small
      v-if="field.helperText"
      :id="helperId"
      class="helper-text"
    >
      {{ field.helperText }}
    </small>

    <!-- Validation error -->
    <div
      v-if="error"
      :id="errorId"
      class="field-error"
      aria-live="polite"
    >
      <slot
        name="error"
        :field="field"
        :error="error"
      >
        <FormError :message="error" />
      </slot>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import FormError from './FormError.vue'

const props = defineProps({
  field: {
    type: Object,
    required: true
  },

  error: {
    type: String,
    default: ''
  }
})

const labelId = computed(
  () => `${props.field.name}-label`
)

const helperId = computed(
  () => `${props.field.name}-helper`
)

const errorId = computed(
  () => `${props.field.name}-error`
)

const isRequired = computed(
  () => Boolean(
    props.field.required ||
    props.field.rules?.required
  )
)

const isRadioGroup = computed(
  () => props.field.component === 'BaseRadio'
)

// Associate helper text and error with the input
const describedBy = computed(() => {
  const ids = []

  if (props.field.helperText) {
    ids.push(helperId.value)
  }

  if (props.error) {
    ids.push(errorId.value)
  }

  return ids.length
    ? ids.join(' ')
    : undefined
})

// Common attributes for all form controls
const controlAttrs = computed(() => ({
  id: props.field.name,

  required: isRequired.value,

  'aria-invalid': Boolean(props.error),

  'aria-describedby': describedBy.value,

  'aria-labelledby': isRadioGroup.value
    ? labelId.value
    : undefined
}))
</script>

<style scoped lang="scss">
.form-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  width: 100%;
}

.field-label {
  display: block;
  font-weight: 600;
  margin-bottom: 5px;
}

.required {
  color: $color-error;
}

.helper-text {
  font-size: 12px;
  font-weight: 400;
  color: $color-text-secondary;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.field-error {
  min-width: 0;
  overflow-wrap: anywhere;
}

@include mobile {
  .form-field {
    gap: $mobile-spacing-sm;
  }

  .field-label {
    font-size: $mobile-font-md;
    line-height: 1.4;
    margin-bottom: 2px;
  }

  .required {
    font-size: $mobile-font-sm;
  }

  .helper-text {
    font-size: $mobile-font-xs;
  }
}
</style>