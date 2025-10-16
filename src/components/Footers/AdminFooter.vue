<template>
  <footer class="py-2 px-6" :class="containerMaxW">
    <BaseLevel>
      <div class="text-center md:text-left">
        <b>&copy;{{ year }}, Sistem Pakar Penyakit Hidroponik. All rights reserved.</b>
        <slot />
      </div>
      <div class="md:py-2">
        <img :src="WebLogo" class="w-auto h-8 md:h-6" alt="Logo" />
      </div>
    </BaseLevel>
  </footer>
</template>
<script setup>
import { containerMaxW } from '@/utils/config'
import BaseLevel from '@/components/Admin/BaseLevel.vue'
import WebLogo from '@/assets/img/logo.png'

const year = new Date().getFullYear()
</script>
<!-- <style scoped>
@import '../../assets/styles/admin/_checkbox-radio-switch.css';
@import '../../assets/styles/admin/_progress.css';
@import '../../assets/styles/admin/_scrollbars.css';
@import '../../assets/styles/admin/_table.css';
</style> -->
