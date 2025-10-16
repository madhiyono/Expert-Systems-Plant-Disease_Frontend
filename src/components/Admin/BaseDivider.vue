<template>
  <hr
    :class="
      props.navBar
        ? 'hidden lg:block lg:my-0.5 dark:border-slate-700'
        : 'my-6 -mx-6 dark:border-slate-800'
    "
    class="border-t border-gray-100"
  />
</template>
<script setup>
const props = defineProps({
  navBar: Boolean
})
</script>
<!-- <style scoped>
@import '../../assets/styles/admin/_checkbox-radio-switch.css';
@import '../../assets/styles/admin/_progress.css';
@import '../../assets/styles/admin/_scrollbars.css';
@import '../../assets/styles/admin/_table.css';
</style> -->
