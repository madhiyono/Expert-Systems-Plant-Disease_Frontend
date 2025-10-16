<template>
  <section class="bg-gradient-to-b from-gray-100 to-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="pt-32 pb-12 md:pt-40 md:pb-20">
        <!-- Page header -->
        <div class="flex items-center justify-center">
          <div class="border p-8 rounded-full shadow-md">
            <img class="w-24 h-24" :src="profileUrl" alt="profilePhoto" />
          </div>
        </div>
        <div class="max-w-3xl mx-auto text-center pb-8 md:pb-12 pt-4 md:pt-8">
          <h1 class="h1 tracking-widest">
            {{ nama_lengkap }}<br />
            <span class="text-emerald-500 text-2xl font-bold tracking-wide">{{ email }}</span>
          </h1>
          <span class="text-gray-500 font-semibold text-lg tracking-wide">{{ level }}</span>
        </div>
        <div class="flex items-center justify-center mb-24">
          <router-link
            class="btn text-white tracking-wide bg-green-600 hover:bg-green-700 w-full mb-4 sm:w-auto sm:mb-0"
            :to="{ name: 'TanyaPage' }"
          >
            Tanya Sistem
          </router-link>
        </div>
        <h1 class="text-center uppercase font-bold text-2xl text-cyan-600 mb-12">
          Riwayat Data Tanya Sistem
        </h1>
        <div class="px-36 flex flex-col gap-8">
          <div
            v-for="history in dataHistory"
            :key="history.id"
            class="shadow-lg rounded-xl bg-gray-50 px-12 py-6 grid grid-cols-[80%_20%]"
          >
            <div class="pr-6">
              <div class="flex justify-between">
                <span class="text-gray-500">{{ history.id }}</span>
                <span class="text-gray-500">{{ history.created_at }}</span>
              </div>
              <h1 class="font-bold text-green-600 text-3xl mt-2">
                {{ history.result.nama_penyakit }}
              </h1>
            </div>
            <router-link
              class="bg-cyan-600 min-w-full min-h-full uppercase font-bold rounded-lg text-white hover:bg-cyan-700 flex justify-center items-center"
              :to="{ name: 'ResultPage', params: { id: history.id } }"
            >
              Lihat Detail
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { http } from '@/utils/http'
import moment from 'moment/min/moment-with-locales'

const authStore = useAuthStore()

const profileUrl = ref('')
const nama_lengkap = ref('')
const email = ref('')
const level = ref('')
const dataHistory = ref([])
const isLoadData = ref(true)

async function loadDataHistory() {
  try {
    const response = await http.get(`/history/user/${authStore.userData.id}`, {
      headers: { authorization: authStore.accessToken }
    })

    const formattedData = response.data.map((field) => {
      const formattedCreatedAt = moment(field.created_at).format('LLL')

      return {
        ...field,
        created_at: formattedCreatedAt
      }
    })

    dataHistory.value = formattedData
  } catch (error) {
    console.error(error)
  } finally {
    isLoadData.value = false
  }
}

onMounted(() => {
  moment.locale('id')
  loadDataHistory()
  if (authStore.userData) {
    profileUrl.value = `https://api.dicebear.com/6.x/identicon/svg?seed=${authStore.userData.nama_lengkap
      .toLowerCase()
      .replaceAll(' ', '_')}`
    nama_lengkap.value = authStore.userData.nama_lengkap
    email.value = authStore.userData.email
    level.value = authStore.userData.level
  }
})
</script>
<style scoped>
@import '../assets/styles/theme.css';
@import '../assets/styles/utility-patterns.css';
</style>
