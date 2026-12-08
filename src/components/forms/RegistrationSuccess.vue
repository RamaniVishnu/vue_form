<template>
  <div class="registration-success">

    <!-- Success icon -->
    <div class="success-icon">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5 12L10 17L19 8"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>

    <!-- Success heading -->
    <h2>Registration complete</h2>

    <!-- Registration information -->
    <p>
      Your Registration ID is
      <strong>#{{ registrationId }}</strong>.
      A confirmation has been sent to
      <strong>{{ email }}</strong>.
    </p>

    <!-- Register another project -->
    <BaseButton
      type="button"
      @click="$emit('restart')"
    >
      Register another project
    </BaseButton>

  </div>
</template>

<script setup>
import BaseButton from './BaseButton.vue'

defineProps({
  registrationId: {
    type: [String, Number],
    required: true
  },

  email: {
    type: String,
    required: true
  }
})

defineEmits(['restart'])
</script>

<style scoped lang="scss">
.registration-success {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 320px;
  padding: 30px 20px;
  box-sizing: border-box;

  h2 {
    font-size: 24px;
    font-weight: 600;
    color: #1f2937;
    margin: 20px 0 12px;
  }

  p {
    font-size: 14px;
    line-height: 1.7;
    color: #6b7280;
    max-width: 420px;
    margin: 0 0 28px;
    overflow-wrap: anywhere;
  }

  strong {
    color: #374151;
    font-weight: 600;
  }
}

.success-icon {
  @include flex-center;
  @include circle(72px);

  background-color: $color-success;
  color: $color-white;

  svg {
    width: 40px;
    height: 40px;
  }
}

// mobile viewport
@include mobile {

  .registration-success {
    min-height: 260px;
    padding: $mobile-spacing-xxl $mobile-spacing-md;

    h2 {
      font-size: $mobile-font-xxl;
      line-height: 1.3;
      margin: $mobile-spacing-xl 0 10px;
    }

    p {
      font-size: $mobile-font-sm;
      line-height: 1.6;
      margin-bottom: 20px;
    }
  }

  .success-icon {
    @include circle($mobile-success-icon-size);

    svg {
      width: $mobile-success-tick-size;
      height: $mobile-success-tick-size;
    }
  }
}

</style>