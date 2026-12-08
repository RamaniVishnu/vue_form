<template>
  <BaseForm
    :title="title"
    :description="description"
    :hide-footer="hideFooter"
    @submit="$emit('submit')"
  >

    <!-- Navigation -->
    <template #navigation>
      <slot name="navigation" />
    </template>

    <!-- Page heading -->
    <slot name="body-heading" />

    <!-- Review or success content -->
    <slot
      v-if="$slots['body-content']"
      name="body-content"
    />

    <!-- Dynamic form fields -->
    <div v-else class="form-grid">

      <FormField
        v-for="field in fields"
        :key="field.name"
        :field="field"
        :error="errors[field.name]"
        :class="{
          'full-width': field.colSpan !== 1
        }"
      >

        <!-- Optional custom label -->
        <template
          v-if="$slots.label"
          #label="labelProps"
        >
          <slot
            name="label"
            v-bind="labelProps"
          />
        </template>

        <!-- Dynamic control -->
        <template #default="{ controlAttrs }">

          <component
            :is="getComponent(field.component)"
            v-bind="controlAttrs"
            :field="field"
            :label="field.label"
            :type="field.type || 'text'"
            :placeholder="field.placeholder"
            :options="field.options || []"
            :model-value="modelValue[field.name]"
            :error="errors[field.name]"
            :hide-label="true"
            :hide-error="true"
            @update:model-value="
              updateField(field.name, $event)
            "
          />

        </template>

        <!-- Optional custom error -->
        <template
          v-if="$slots.error"
          #error="errorProps"
        >
          <slot
            name="error"
            v-bind="errorProps"
          />
        </template>

      </FormField>

    </div>

    <!-- Footer page number -->
    <template #footer-left>
      <slot name="footer-left" />
    </template>

    <!-- Footer actions -->
    <template #actions>
      <slot name="actions">
        <BaseButton type="submit">
          Submit
        </BaseButton>
      </slot>
    </template>

  </BaseForm>
</template>

<script setup>
import BaseForm from './BaseForm.vue'
import BaseInput from './BaseInput.vue'
import BaseSelect from './BaseSelect.vue'
import BaseRadio from './BaseRadio.vue'
import BaseCheckbox from './BaseCheckbox.vue'
import BaseButton from './BaseButton.vue'
import FormField from './FormField.vue'

const props = defineProps({
  title: String,

  description: String,

  fields: {
    type: Array,
    required: true
  },

  modelValue: {
    type: Object,
    required: true
  },

  errors: {
    type: Object,
    default: () => ({})
  },

  hideFooter: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits([
  'update:modelValue',
  'submit'
])

const components = {
  BaseInput,
  BaseSelect,
  BaseRadio,
  BaseCheckbox
}

function getComponent(component) {
  return components[component] || BaseInput
}

function updateField(name, value) {
  emit('update:modelValue', {
    ...props.modelValue,
    [name]: value
  })
}
</script>

<style scoped lang="scss">
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 20px;
  row-gap: 20px;
  width: 100%;
  align-items: start;
}

.full-width {
  grid-column: 1 / -1;
}

@include mobile {
  .form-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: $mobile-spacing-lg;
  }
}
</style>