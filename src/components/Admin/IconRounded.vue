<template>
  <BaseIcon
    :path="icon"
    :w="w"
    :h="h"
    size="24"
    class="rounded-full"
    :class="bg ? colorsBgLight[color] : [colorsText[color], 'bg-gray-50 dark:bg-slate-800']"
  />
</template>
<script setup>
import { colorsText, colorsBgLight } from '@/utils/colors'
import BaseIcon from '@/components/Admin/BaseIcon.vue'

defineProps({
  icon: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: null
  },
  w: {
    type: String,
    default: 'w-12'
  },
  h: {
    type: String,
    default: 'h-12'
  },
  bg: Boolean
})
</script>
<!-- <style scoped>
@import '../../assets/styles/admin/_checkbox-radio-switch.css';
@import '../../assets/styles/admin/_progress.css';
@import '../../assets/styles/admin/_scrollbars.css';
@import '../../assets/styles/admin/_table.css';
</style> -->
