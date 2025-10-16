<template>
  <NavBarItem v-for="(item, index) in menu" :key="index" :item="item" @menu-click="menuClick" />
</template>
<script setup>
import NavBarItem from '@/components/Navbars/NavBarItem.vue'

defineProps({
  menu: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['menu-click'])

const menuClick = (event, item) => {
  emit('menu-click', event, item)
}
</script>
<!-- <style scoped>
@import '../../assets/styles/admin/_checkbox-radio-switch.css';
@import '../../assets/styles/admin/_progress.css';
@import '../../assets/styles/admin/_scrollbars.css';
@import '../../assets/styles/admin/_table.css';
</style> -->
