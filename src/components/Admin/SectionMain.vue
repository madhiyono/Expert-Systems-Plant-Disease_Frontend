<template>
  <section class="p-6" :class="containerMaxW">
    <slot />
  </section>
</template>
<script setup>
import { containerMaxW } from '@/utils/config'
</script>
<!-- <style scoped>
@import '../../assets/styles/admin/_checkbox-radio-switch.css';
@import '../../assets/styles/admin/_progress.css';
@import '../../assets/styles/admin/_scrollbars.css';
@import '../../assets/styles/admin/_table.css';
</style> -->
