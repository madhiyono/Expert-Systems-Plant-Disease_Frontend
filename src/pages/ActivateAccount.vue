<template>
  <section class="bg-gradient-to-b from-gray-100 to-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="pt-48 pb-12 md:pt-64 md:pb-20">
        <!-- Page header -->
        <div class="max-w-3xl mx-auto text-center pb-12 md:pb-20">
          <h1 class="h1 mb-4">Sedang Proses</h1>
          <p class="text-xl text-gray-600">Anda Akan Diarahkan Ketika Proses Telah Selesai.</p>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { http } from '@/utils/http'
import Swal from 'sweetalert2'

const router = useRouter()
const urlId = ref(router.currentRoute.value.params.r)
const id = ref(localStorage.getItem('IDSPP'))

onMounted(async () => {
  try {
    const response = await http.put(
      '/auth/activate',
      { urlId: urlId.value, id: id.value },
      { withCredentials: true }
    )

    if (response.status === 200) {
      localStorage.removeItem('IDSPP')
      await Swal.fire({
        icon: 'success',
        title: 'Akun Anda Telah Aktif',
        text: 'Silahkan Login Kembali'
      }).then((result) => {
        if (result.isConfirmed) {
          router.push({ name: 'LoginPage' })
        }
      })
    }
  } catch (error) {
    localStorage.removeItem('IDSPP')
    await Swal.fire({
      icon: 'error',
      title: 'Terjadi Kesalahan',
      text: 'Mengembalikan Anda Ke Halaman Utama'
    }).then((result) => {
      if (result.isConfirmed) {
        router.push({ name: 'HomePage' })
      }
    })
  }
})
</script>
<style scoped>
@import '../assets/styles/theme.css';
@import '../assets/styles/utility-patterns.css';
</style>
