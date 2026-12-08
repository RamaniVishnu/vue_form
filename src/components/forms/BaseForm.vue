
<template>
  <div class="form-container">

    <!-- Common Header -->
    <div class="form-header">

      <h2>{{ title }}</h2>

      <p v-if="description">
        {{ description }}
      </p>

      <!-- Stepper inside header -->
      <div class="form-navigation">
        <slot name="navigation"></slot>
      </div>

    </div>

    <!-- Divider between header and form body -->
    <div class="header-divider"></div>

   <form
  novalidate
  @submit.prevent="$emit('submit')"
>

      <!-- Form Body -->
      <div class="form-body">
        <slot></slot>
      </div>

      <!-- Common Footer -->
      <div
  v-if="!hideFooter"
  class="form-footer"
>

        <div class="footer-left">
          <slot name="footer-left"></slot>
        </div>

        <div class="footer-actions">
          <slot name="actions">
            <BaseButton type="submit">
              Submit
            </BaseButton>
          </slot>
        </div>

      </div>

    </form>

  </div>
</template>

<script setup>
import BaseButton from './BaseButton.vue'

defineProps({
  title: String,
  description: String,

  hideFooter: {
    type: Boolean,
    default: false
  }
})

defineEmits(['submit'])
</script>

<style scoped lang="scss">

:global(body) {
  margin: 0;
  min-height: 100dvh;
}

:global(#app) {
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}


// Form container


.form-container {
  width: calc(100% - 32px);
  max-width: 650px;
  margin: auto;
  padding: 25px;
  background-color: $color-white;
  border: 1px solid $color-border;
  border-radius: 10px;
  box-sizing: border-box;

  @include mobile {
    width: calc(100% - ($mobile-container-margin * 2));
    margin: 15px auto;
    padding: $mobile-spacing-xl;
    border-radius: $radius-md;
    display: flex;
    flex-direction: column;
  }
}

// Form header

.form-header {
  margin-bottom: 20px;
  text-align: left;

  h2 {
    font-size: 24px;
    font-weight: 600;
    color: $color-text-primary;
    margin: 0 0 8px;
  }

  p {
    font-size: 14px;
    color: $color-text-secondary;
    line-height: 1.5;
    margin: 0 0 25px;
  }

  @include mobile {
    margin-bottom: 14px;

    h2 {
      font-size: $mobile-font-xxl;
      line-height: 1.3;
      margin: 0 0 $mobile-spacing-sm;
    }

    p {
      font-size: $mobile-font-sm;
      line-height: 1.5;
      margin: 0 0 $mobile-spacing-xl;
    }
  }
}



//Stepper
.form-navigation {
  width: 100%;
  margin-top: 25px;

  @include mobile {
    margin-top: $mobile-spacing-xl;
  }
}

// Header divider
.header-divider {
  width: 100%;
  height: 1px;
  background-color: #e5e7eb;
  margin-bottom: 25px;
  flex-shrink: 0;

  @include mobile {
    display: none;
    margin-bottom: $mobile-spacing-xl;
  }
}


// Native form
form {
  width: 100%;
  min-width: 0;

  @include mobile {
    display: flex;
    flex-direction: column;
    flex: 1;
  }
}

// Form body
.form-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 220px;
  text-align: left;

  @include mobile {
    flex: 1;
    gap: $mobile-spacing-lg;
    min-height: 0;
  }
}



// Form footer

.form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #e5e7eb;
  padding-top: 20px;
  margin-top: 25px;
  box-sizing: border-box;

  @include mobile {
    width: 100%;
    border-top: 0;
    margin-top: 12px;
    padding-top: $mobile-spacing-lg;
    flex-shrink: 0;
  }
}



// Page number


.footer-left {
  font-size: 14px;
  color: $color-text-secondary;

  @include mobile {
    display: none;
  }
}



// Buttons


.footer-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;

  @include mobile {
    width: 100%;
    flex: 1;
    align-items: stretch;
    justify-content: space-between;
    gap: $mobile-spacing-md;
    flex-wrap: nowrap;

    :deep(button) {
      flex: 1 1 0;
      width: 0;
      min-width: 0;
    }
  }
}

</style>
