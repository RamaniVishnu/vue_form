<template>
  <div class="stepper">

    <div
      v-for="(step, index) in steps"
      :key="index"
      class="step"
    >

      <div class="step-content">

        <div
          class="step-circle"
          :class="{
            current: !isCompleted && index === currentStep,
            completed: isCompleted || index < currentStep
          }"
        ></div>

        <span class="step-label">
          {{ step }}
        </span>

      </div>

      <div
        v-if="index < steps.length - 1"
        class="step-line"
        :class="{
          completed: isCompleted || index < currentStep
        }"
      ></div>

    </div>

  </div>
</template>

<script setup>

defineProps({
  steps: {
    type: Array,
    default: () => [
      'Your Details',
      'Product Details',
      'Review'
    ]
  },

  currentStep: {
    type: Number,
    required: true
  },
  isCompleted: {
  type: Boolean,
  default: false
}
})

</script>

<style scoped lang="scss">

.stepper {
  display: flex;
  align-items: flex-start;
  width: 100%;
  box-sizing: border-box;
}

.step {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
}

.step-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 8px;
}

.step-circle {
  @include circle($step-circle-size);

  position: relative;
  z-index: 1;
  border: 2px solid $color-border;
  background-color: $color-white;
  flex-shrink: 0;

  &.current {
    border-color: $color-primary;
    background-color: $color-white;
  }

  &.completed {
    border-color: $color-primary;
    background-color: $color-primary;
  }
}

.step-line {
  position: absolute;
  top: calc(
    ($step-circle-size - $step-line-height) / 2
  );
  left: 50%;
  width: 100%;
  height: $step-line-height;
  margin: 0;
  background-color: $color-border;
  z-index: 0;

  &.completed {
    background-color: $color-primary;
  }
}

.step-label {
  font-size: 13px;
  font-weight: 500;
  color: $color-black;
  text-align: center;
  line-height: 1.4;
}


// Mobile styling
@include mobile {

  .step-circle {
    @include circle($mobile-step-circle-size);
  }

  .step-line {
    top: calc(
      ($mobile-step-circle-size - $step-line-height) / 2
    );
  }

  .step-content {
    gap: $mobile-spacing-sm;
  }

  .step-label {
    font-size: $mobile-font-xs;
    text-align: center;
    line-height: 1.3;
  }
}

</style>