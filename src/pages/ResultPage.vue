<template>
  <section class="bg-gradient-to-b from-gray-100 to-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="pt-32 pb-12 md:pt-40 md:pb-20">
        <!-- Page header -->
        <div class="text-center text-gray-400 mb-4 font-bold">
          &#35;{{ data.id }} - &#35;{{ user.id }}
        </div>
        <div class="max-w-3xl mx-auto text-center pb-12 md:pb-24">
          <h1 class="h1 tracking-widest">
            Hallo {{ user.nama_lengkap }}!<br />
            <span class="text-emerald-500 text-3xl font-bold tracking-wide"
              >Berikut Result Dari Analisis Sistem</span
            >
          </h1>
        </div>
        <h1 class="text-center font-bold text-3xl text-cyan-600 mb-4">Gejala Yang Dipilih</h1>
        <div class="px-20 mb-16">
          <div class="grid grid-cols-3 gap-3">
            <div
              class="bg-emerald-500 text-white font-semibold text-center flex justify-center items-center py-2 px-2 rounded-xl"
              v-for="gejala in dataGejalaYangDipilih"
              :key="gejala.id"
            >
              {{ gejala.nama_gejala }}
            </div>
          </div>
        </div>
        <h1 class="text-center font-bold text-3xl text-cyan-600 mb-2">Hasil Analisis</h1>
        <h1 class="text-center font-bold text-2xl text-cyan-600 mb-4">
          Tumbuhan Anda Terkena Penyakit
        </h1>
        <h1 class="text-center font-bold text-6xl text-emerald-500 mb-12">
          {{ result.nama_penyakit }}
        </h1>
        <h1 class="text-center font-bold text-2xl text-cyan-600 mb-2">Keterangan Penyakit</h1>
        <p class="text-center px-20 mb-12">{{ result.keterangan_penyakit }}</p>
        <h1 class="text-center font-bold text-2xl text-cyan-600 mb-2">Solusi</h1>
        <p class="text-center px-20">{{ result.solusi }}</p>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { http } from '@/utils/http'
import { useRouter } from 'vue-router'
import moment from 'moment/min/moment-with-locales'

const authStore = useAuthStore()
const router = useRouter()

const id = ref(router.currentRoute.value.params.id)
const data = reactive({
  id: '',
  testing_data: [],
  created_at: ''
})
const user = reactive({
  id: '',
  nama_lengkap: ''
})
const result = reactive({
  id: '',
  nama_penyakit: '',
  keterangan_penyakit: '',
  solusi: ''
})
const dataGejala = ref([])
const dataGejalaYangDipilih = ref([])

const isLoadData = ref(true)

async function loadData() {
  try {
    const response = await http.get(`/history/${id.value}`, {
      headers: { authorization: authStore.accessToken }
    })

    const formattedCreatedAt = moment(response.data.created_at).format('LLL')

    data.id = response.data.id
    data.testing_data = response.data.testing_data
    data.created_at = formattedCreatedAt
    user.id = response.data.user.id
    user.nama_lengkap = response.data.user.nama_lengkap
    result.id = response.data.result.id
    result.nama_penyakit = response.data.result.nama_penyakit
    result.keterangan_penyakit = response.data.result.keterangan_penyakit
    result.solusi = response.data.result.solusi
  } catch (error) {
    console.error(error)
  } finally {
    isLoadData.value = false
  }
}

async function loadDataGejala() {
  try {
    const response = await http.get('/gejala', {
      headers: { authorization: authStore.accessToken }
    })

    dataGejala.value = response.data
  } catch (error) {
    console.error(error)
  } finally {
    isLoadData.value = false
  }
}

function getGejala() {
  const indexGejala = {}
  dataGejala.value.forEach((gejala, index) => {
    indexGejala[gejala.id] = data.testing_data[index]
  })

  const idGejalaYangDipilih = Object.keys(indexGejala).filter((key) => indexGejala[key] === 1)

  const gejalaYangDipilih = []
  idGejalaYangDipilih.forEach((value) => {
    const filteredData = dataGejala.value.filter((data) => data.id === value)
    gejalaYangDipilih.push(filteredData[0])
  })

  dataGejalaYangDipilih.value = gejalaYangDipilih
}

onMounted(async () => {
  moment.locale('id')
  await loadData()
  await loadDataGejala()
  getGejala()
})
</script>
<style scoped>
@import '../assets/styles/theme.css';
@import '../assets/styles/utility-patterns.css';
</style>
