<template>
  <UserAvatar :username="authStore.userData.nama_lengkap">
    <slot />
  </UserAvatar>
</template>
<script setup>
import { useAuthStore } from '@/stores/AuthStore'
import UserAvatar from '@/components/Admin/UserAvatar.vue'

const authStore = useAuthStore()
</script>
<!-- <style scoped>
@import '../../assets/styles/admin/_checkbox-radio-switch.css';
@import '../../assets/styles/admin/_progress.css';
@import '../../assets/styles/admin/_scrollbars.css';
@import '../../assets/styles/admin/_table.css';
</style> -->
