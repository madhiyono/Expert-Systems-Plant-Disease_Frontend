<template>
  <section class="bg-gradient-to-b from-gray-100 to-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="pt-32 pb-12 md:pt-40 md:pb-20">
        <!-- Page header -->
        <div class="max-w-3xl mx-auto text-center pb-12 md:pb-24">
          <h1 class="h1 tracking-widest">
            Hallo Sistem!<br />
            <span class="text-emerald-500 text-3xl font-bold tracking-wide"
              >Saya Ada Pertanyaan</span
            >
          </h1>
        </div>
        <h1 class="text-center font-bold text-lg text-cyan-600 mb-4">
          Silahkan Mencentang Gejala Yang Sesuai Dengan Kondisi Tanaman Hidroponik Anda Saat Ini
        </h1>
        <div class="px-4">
          <div class="shadow-lg rounded-xl bg-gray-50 p-12">
            <div class="grid grid-cols-2 gap-8 mb-12">
              <div v-for="(data, index) in data" :key="data.id" class="flex items-center">
                <input
                  type="checkbox"
                  :id="data.id"
                  value="1"
                  @change="handleCheckboxChange($event, index)"
                  :class="[
                    checkboxData[index] === 0
                      ? 'border-rose-500 border-2 bg-rose-100'
                      : 'bg-gray-100'
                  ]"
                  class="w-6 h-6 cursor-pointer text-emerald-600 rounded focus:ring-emerald-500 focus:ring-2"
                />
                <label
                  :for="data.id"
                  :class="[checkboxData[index] === 0 ? 'text-rose-700' : 'text-emerald-700']"
                  class="ml-2 font-medium cursor-pointer"
                  >{{ data.pertanyaan_gejala }}</label
                >
              </div>
            </div>
            <button
              class="bg-cyan-500 text-white uppercase text-lg tracking-wide font-bold w-full rounded-lg py-3 hover:bg-cyan-600 disabled:bg-gray-400"
              :disabled="!buttonActive"
              @click="submitCheckbox"
            >
              Kirim
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { http } from '@/utils/http'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'

const authStore = useAuthStore()
const router = useRouter()

const Toast = Swal.mixin({
  toast: true,
  position: 'top-right',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true
})

const data = ref([])
const checkboxData = ref([])
const buttonActive = computed(() => {
  const filteredData = checkboxData.value.filter((array) => {
    return array === 1
  })

  if (filteredData.length >= 3) {
    return true
  } else {
    return false
  }
})

const isLoadData = ref(true)

async function loadData() {
  try {
    const response = await http.get('/gejala', {
      headers: { authorization: authStore.accessToken }
    })

    data.value = response.data
  } catch (error) {
    console.error(error)
  } finally {
    isLoadData.value = false
  }
}

function loadDefaultCheckboxValue() {
  data.value.map(() => {
    checkboxData.value.push(0)
  })
}

function handleCheckboxChange(event, index) {
  if (event.target.checked) {
    checkboxData.value[index] = 1
  } else {
    checkboxData.value[index] = 0
  }
}

async function submitCheckbox() {
  await Swal.fire({
    icon: 'info',
    title: 'Sistem Sedang Melakukan Analisis',
    text: 'Anda Akan Diredirect Ke Halaman Hasil Ketika Proses Analisis Selesai',
    showConfirmButton: false,
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading()
      const toString = checkboxData.value.join(', ')
      return http
        .post(
          '/perceptron/predict',
          {
            user_id: authStore.userData.id,
            testing_data: toString
          },
          {
            headers: { authorization: authStore.accessToken }
          }
        )
        .then((response) => {
          if (response.status === 200) {
            router.push({ name: 'ResultPage', params: { id: response.data.tambahHistory.id } })
            Swal.close()
          }
        })
        .catch(() => {
          Toast.fire({
            icon: 'error',
            title: 'Analisis Gagal!',
            background: '#f27474',
            iconColor: 'white',
            color: 'white'
          })
        })
    }
  })
}

onMounted(async () => {
  await loadData()
  loadDefaultCheckboxValue()
})
</script>
<style scoped>
@import '../assets/styles/theme.css';
@import '../assets/styles/utility-patterns.css';
</style>
