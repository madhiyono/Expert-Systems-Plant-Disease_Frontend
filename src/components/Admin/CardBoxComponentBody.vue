<template>
  <div class="flex-1" :class="{ 'p-6': !noPadding }">
    <slot />
  </div>
</template>
<script setup>
defineProps({
  noPadding: Boolean
})
</script>
<!-- <style scoped>
@import '../../assets/styles/admin/_checkbox-radio-switch.css';
@import '../../assets/styles/admin/_progress.css';
@import '../../assets/styles/admin/_scrollbars.css';
@import '../../assets/styles/admin/_table.css';
</style> -->
