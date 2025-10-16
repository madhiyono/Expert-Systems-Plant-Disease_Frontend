<template>
  <div class="antialiased bg-white text-gray-900 tracking-tight">
    <div class="flex flex-col min-h-screen overflow-hidden supports-[overflow:clip]:overflow-clip">
      <main class="grow">
        <UserHeader />

        <router-view />

        <div
          v-if="isBannerOpen"
          class="fixed bottom-0 right-0 w-full md:bottom-8 md:right-12 md:w-auto z-50"
        >
          <div
            class="bg-slate-800 text-emerald-50 text-sm p-3 md:rounded shadow-lg flex justify-between"
          >
            <div class="text-white inline-flex">
              <div class="font-bold tracking-wider text-white" rel="noreferrer">
                Sistem Pakar<span class="hidden sm:inline"> Penyakit Hidroponik</span>
              </div>
            </div>
            <button
              class="text-slate-500 hover:text-slate-400 pl-2 ml-3 border-l border-gray-700"
              @click="() => (isBannerOpen = false)"
            >
              <span class="sr-only">Close</span>
              <svg class="w-4 h-4 shrink-0 fill-current" viewBox="0 0 16 16">
                <path
                  d="M12.72 3.293a1 1 0 00-1.415 0L8.012 6.586 4.72 3.293a1 1 0 00-1.414 1.414L6.598 8l-3.293 3.293a1 1 0 101.414 1.414l3.293-3.293 3.293 3.293a1 1 0 001.414-1.414L9.426 8l3.293-3.293a1 1 0 000-1.414z"
                />
              </svg>
            </button>
          </div>
        </div>
      </main>
      <UserFooter />
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref } from 'vue'

import UserHeader from '@/components/Headers/UserHeader.vue'
import UserFooter from '@/components/Footers/UserFooter.vue'

import AOS from 'aos'
import 'aos/dist/aos.css'

const isBannerOpen = ref(true)

onMounted(() => {
  AOS.init({
    once: true,
    disable: 'phone',
    duration: 700,
    easing: 'ease-out-cubic'
  })
})
</script>
<style scoped>
@import '../assets/styles/theme.css';
@import '../assets/styles/utility-patterns.css';
</style>
