<template>
  <section class="review-section">

    <!-- Section header -->
    <div class="review-header">
      <h4>{{ title }}</h4>

      <button
        type="button"
        class="edit-button"
        @click="$emit('edit')"
      >
        Edit
      </button>
    </div>

    <!-- Section values -->
    <div class="review-content">

      <div
        v-for="item in reviewItems"
        :key="item.key"
        class="review-row"
      >
        <span class="review-label">
          {{ item.label }}
        </span>

        <span class="review-value">
          {{ item.value }}
        </span>
      </div>

    </div>

  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,

  fields: {
    type: Array,
    default: () => []
  },

  reviewFields: {
    type: Array,
    default: () => []
  },

  values: {
    type: Object,
    required: true
  }
})

defineEmits(['edit'])

function hasValue(value) {
  return (
    value !== null &&
    value !== undefined &&
    (
      typeof value !== 'string' ||
      value.trim() !== ''
    )
  )
}

function isVisible(field) {
  if (!field.visibleWhen) {
    return true
  }

  const { field: dependentField, value } =
    field.visibleWhen

  return props.values[dependentField] === value
}

function formatValue(field, value) {
  // Format date values
  if (field.type === 'date' && value) {
    const date = new Date(`${value}T00:00:00`)

    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    }
  }

  // Display checkbox values
  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No'
  }

  // Display select or radio option label
  if (field.options) {
    const selectedOption = field.options.find(
      option => option.value === value
    )

    return selectedOption?.label ?? value
  }

  return value
}

const reviewItems = computed(() => {
  const fieldsToReview = props.reviewFields.length
    ? props.reviewFields
    : props.fields

  return fieldsToReview.flatMap(item => {

    // Combine multiple fields, such as first and last name
    if (item.names) {
      const value = item.names
        .map(name => {
          const field = props.fields.find(
            field => field.name === name
          )

          return field && isVisible(field)
            ? props.values[name]
            : undefined
        })
        .filter(hasValue)
        .join(' ')

      if (!hasValue(value)) {
        return []
      }

      return [{
        key: item.names.join('-'),
        label: item.label,
        value
      }]
    }

    // Individual field
    const field = props.fields.find(
      field => field.name === item.name
    )

    if (!field || !isVisible(field)) {
      return []
    }

    const value = props.values[field.name]

    // Ignore empty fields
    if (!hasValue(value)) {
      return []
    }

    return [{
      key: field.name,
      label: item.reviewLabel ||
        field.reviewLabel ||
        item.label ||
        field.label,
      value: formatValue(field, value)
    }]
  })
})
</script>

<style scoped lang="scss">
.review-section {
  border: 1px solid #bfc3c9;
  border-radius: 6px;
  padding: 20px;
  width: 100%;
  box-sizing: border-box;
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;

  h4 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #1f2937;
  }
}

.edit-button {
  border: none;
  background: transparent;
  color: #2563eb;
  font-size: 14px;
  font-weight: 600;
  padding: 0;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

.review-content {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.review-row {
  display: grid;
  grid-template-columns: minmax(0, 40%) minmax(0, 60%);
  align-items: start;
  font-size: 14px;
}

.review-label {
  color: #6b7280;
  padding-right: 12px;
}

.review-value {
  color: #1f2937;
  font-weight: 500;
  overflow-wrap: anywhere;
}


// mobile viewport
@include mobile {

  .review-section {
    padding: $mobile-spacing-lg;
    border-radius: $radius-sm;
  }

  .review-header {
    margin-bottom: $mobile-spacing-lg;

    h4 {
      font-size: $mobile-font-lg;
      font-weight: 600;
    }
  }

  .edit-button {
      @include focus-visible;
    font-size: $mobile-font-sm;
    min-height: $mobile-selection-height;
  }

  .review-content {
    gap: 10px;
  }

  .review-row {
    grid-template-columns:
      minmax(0, 40%)
      minmax(0, 60%);

    font-size: $mobile-font-sm;
    line-height: 1.5;
  }

  .review-label {
    padding-right: $mobile-spacing-md;
  }

  .review-value {
    font-size: $mobile-font-sm;
    overflow-wrap: anywhere;
  }
}
</style>