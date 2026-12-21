<template>
  <svg class="glaze-divider" :class="flip ? 'flip' : ''" viewBox="0 0 1200 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M0,20 C120,55 220,0 340,18 C460,36 520,58 640,32 C760,6 840,50 960,28 C1050,12 1120,40 1200,22 L1200,60 L0,60 Z" />
  </svg>
</template>

<script setup>
defineProps({ flip: { type: Boolean, default: false } });
</script>

<style scoped>
.flip { transform: scaleY(-1); }
</style>
