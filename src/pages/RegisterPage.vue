<template>
  <section class="bg-gradient-to-b from-gray-100 to-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="pt-32 pb-12 md:pt-40 md:pb-20">
        <!-- Page header -->
        <div class="max-w-3xl mx-auto text-center pb-12 md:pb-20">
          <h1 class="h1 tracking-widest">
            Selamat Datang<br />
            <span class="text-emerald-500 text-3xl font-bold tracking-wide"
              >Kami Ada Untuk Menyelamatkan Hidroponik Anda</span
            >
          </h1>
        </div>

        <!-- Form -->
        <div class="max-w-sm mx-auto">
          <form @submit.prevent="registerHandle">
            <div class="flex flex-wrap -mx-3 mb-4">
              <div class="w-full px-3">
                <label class="block text-gray-800 text-sm font-medium mb-1" for="name"
                  >Nama Lengkap <span class="text-red-600">*</span></label
                >
                <input
                  id="name"
                  type="text"
                  v-model="nama"
                  @input="validateNama"
                  :class="{ 'focus:ring-red-500': namaError.isError }"
                  class="form-input w-full text-gray-800"
                  placeholder="Masukkan Nama Anda"
                  required
                />
                <span class="text-red-700 text-xs font-semibold">{{ namaError.errorMessage }}</span>
              </div>
            </div>
            <div class="flex flex-wrap -mx-3 mb-4">
              <div class="w-full px-3">
                <label class="block text-gray-800 text-sm font-medium mb-1" for="email"
                  >Email <span class="text-red-600">*</span></label
                >
                <input
                  id="email"
                  type="email"
                  v-model="email"
                  @input="validateEmail"
                  :class="{ 'focus:ring-red-500': emailError.isError }"
                  class="form-input w-full text-gray-800"
                  placeholder="Masukkan Email Anda"
                  required
                />
                <span class="text-red-700 text-xs font-semibold">{{
                  emailError.errorMessage
                }}</span>
              </div>
            </div>
            <div class="flex flex-wrap -mx-3 mb-4">
              <div class="w-full px-3">
                <label class="block text-gray-800 text-sm font-medium mb-1" for="password"
                  >Password Baru <span class="text-red-600">*</span></label
                >
                <div class="flex">
                  <input
                    id="password"
                    :type="showPassword ? 'text' : 'password'"
                    v-model="password"
                    @input="validatePassword"
                    :class="{ 'focus:ring-red-500': passwordError.isError }"
                    class="form-input w-full text-gray-800"
                    placeholder="Masukkan Password Baru Anda"
                    required
                  />
                  <button v-if="!showPassword" @click="() => (showPassword = true)">
                    <svg
                      class="w-9 h-9 ml-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        <path
                          d="M2.99902 3L20.999 21M9.8433 9.91364C9.32066 10.4536 8.99902 11.1892 8.99902 12C8.99902 13.6569 10.3422 15 11.999 15C12.8215 15 13.5667 14.669 14.1086 14.133M6.49902 6.64715C4.59972 7.90034 3.15305 9.78394 2.45703 12C3.73128 16.0571 7.52159 19 11.9992 19C13.9881 19 15.8414 18.4194 17.3988 17.4184M10.999 5.04939C11.328 5.01673 11.6617 5 11.9992 5C16.4769 5 20.2672 7.94291 21.5414 12C21.2607 12.894 20.8577 13.7338 20.3522 14.5"
                          stroke="#10b981"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </g>
                    </svg>
                  </button>
                  <button v-else @click="() => (showPassword = false)">
                    <svg
                      class="w-9 h-9 ml-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        <path
                          d="M15.0007 12C15.0007 13.6569 13.6576 15 12.0007 15C10.3439 15 9.00073 13.6569 9.00073 12C9.00073 10.3431 10.3439 9 12.0007 9C13.6576 9 15.0007 10.3431 15.0007 12Z"
                          stroke="#10b981"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                        <path
                          d="M12.0012 5C7.52354 5 3.73326 7.94288 2.45898 12C3.73324 16.0571 7.52354 19 12.0012 19C16.4788 19 20.2691 16.0571 21.5434 12C20.2691 7.94291 16.4788 5 12.0012 5Z"
                          stroke="#10b981"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </g>
                    </svg>
                  </button>
                </div>
                <span class="text-red-700 text-xs font-semibold">{{
                  passwordError.errorMessage
                }}</span>
              </div>
            </div>
            <div class="flex flex-wrap -mx-3 mb-4">
              <div class="w-full px-3">
                <label class="block text-gray-800 text-sm font-medium mb-1" for="repassword"
                  >Ulangi Password Baru <span class="text-red-600">*</span></label
                >
                <div class="flex">
                  <input
                    id="repassword"
                    :type="showRePassword ? 'text' : 'password'"
                    v-model="rePassword"
                    @input="validateRePassword"
                    :class="{ 'focus:ring-red-500': rePasswordError.isError }"
                    class="form-input w-full text-gray-800"
                    placeholder="Masukkan Ulang Password Baru Anda"
                    required
                  />
                  <button v-if="!showRePassword" @click="() => (showRePassword = true)">
                    <svg
                      class="w-9 h-9 ml-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        <path
                          d="M2.99902 3L20.999 21M9.8433 9.91364C9.32066 10.4536 8.99902 11.1892 8.99902 12C8.99902 13.6569 10.3422 15 11.999 15C12.8215 15 13.5667 14.669 14.1086 14.133M6.49902 6.64715C4.59972 7.90034 3.15305 9.78394 2.45703 12C3.73128 16.0571 7.52159 19 11.9992 19C13.9881 19 15.8414 18.4194 17.3988 17.4184M10.999 5.04939C11.328 5.01673 11.6617 5 11.9992 5C16.4769 5 20.2672 7.94291 21.5414 12C21.2607 12.894 20.8577 13.7338 20.3522 14.5"
                          stroke="#10b981"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </g>
                    </svg>
                  </button>
                  <button v-else @click="() => (showRePassword = false)">
                    <svg
                      class="w-9 h-9 ml-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        <path
                          d="M15.0007 12C15.0007 13.6569 13.6576 15 12.0007 15C10.3439 15 9.00073 13.6569 9.00073 12C9.00073 10.3431 10.3439 9 12.0007 9C13.6576 9 15.0007 10.3431 15.0007 12Z"
                          stroke="#10b981"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                        <path
                          d="M12.0012 5C7.52354 5 3.73326 7.94288 2.45898 12C3.73324 16.0571 7.52354 19 12.0012 19C16.4788 19 20.2691 16.0571 21.5434 12C20.2691 7.94291 16.4788 5 12.0012 5Z"
                          stroke="#10b981"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </g>
                    </svg>
                  </button>
                </div>
                <span class="text-red-700 text-xs font-semibold">{{
                  rePasswordError.errorMessage
                }}</span>
              </div>
            </div>
            <div class="flex flex-wrap -mx-3 mt-6">
              <div class="w-full px-3">
                <button
                  :class="[
                    isValidate || loadingRegister
                      ? 'bg-gray-400'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  ]"
                  class="btn text-white w-full"
                  type="submit"
                  :disabled="isValidate || loadingRegister"
                >
                  Daftar
                </button>
              </div>
            </div>
            <div class="text-sm text-gray-500 text-center mt-3">
              Dengan Membuat Akun, Anda Menyetujui
              <button class="underline" @click="showSyaratKetentuan">Syarat & Ketentuan</button>,
              dan
              <button class="underline" @click="showKebijakanPrivasi">Kebijakan Privasi</button>
              Kami.
            </div>
          </form>
          <div class="text-gray-600 text-center mt-6">
            Sudah Memiliki Akun?
            <router-link
              :to="{ name: 'LoginPage' }"
              class="text-emerald-600 hover:underline transition duration-150 ease-in-out"
              >Masuk</router-link
            >
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import { http } from '@/utils/http'

const router = useRouter()

async function showSyaratKetentuan() {
  await Swal.fire({
    icon: 'info',
    title: 'Syarat dan Ketentuan',
    html: '<br><b>1. Tujuan Aplikasi:</b><br><p>Aplikasi ini bertujuan untuk memberikan informasi dan solusi mengenai penyakit yang umum terjadi pada tanaman hidroponik.</p><br><p>Aplikasi ini tidak dimaksudkan sebagai pengganti konsultasi dengan ahli pertanian atau pakar tanaman hidroponik.</p><br><br><b>2. Informasi yang Diberikan:</b><br><p>Aplikasi ini akan memberikan informasi mengenai penyakit yang umum terjadi pada tanaman hidroponik, gejalanya, dan solusi pengobatannya.</p><br><p>Informasi yang diberikan dalam aplikasi ini didasarkan pada pengetahuan dan pengalaman para ahli pertanian dan literatur yang terpercaya.</p><br><br><b>3. Keterbatasan dan Tanggung Jawab Pengguna:</b><br><p>Pengguna bertanggung jawab penuh atas penggunaan informasi yang diberikan dalam aplikasi ini.</p><br><p>Pengguna diharapkan untuk tetap mempertimbangkan faktor-faktor lingkungan, kualitas air, nutrisi, dan faktor-faktor lain yang dapat mempengaruhi pertumbuhan tanaman hidroponik.</p><br><p>Aplikasi ini tidak bertanggung jawab atas kerugian atau kerusakan yang timbul akibat penggunaan informasi yang diberikan.</p><br><br><b>4. Keakuratan Informasi:</b><br><p>Meskipun aplikasi ini berusaha memberikan informasi yang akurat dan terpercaya, tidak ada jaminan bahwa semua informasi yang disediakan dalam aplikasi ini sepenuhnya akurat atau mutakhir.</p><br><p>Aplikasi ini tidak bertanggung jawab atas kesalahan atau ketidakakuratan informasi yang disediakan.</p><br><br><b>5. Privasi Pengguna:</b><br><p>Aplikasi ini akan menghormati privasi pengguna dan tidak akan mengumpulkan atau menyebarkan informasi pribadi pengguna tanpa izin.</p><br><p>Aplikasi ini dapat menggunakan teknologi pelacakan seperti cookies untuk meningkatkan pengalaman pengguna, namun pengguna dapat mengatur preferensi privasi mereka.</p><br><br><b>6. Perubahan Syarat dan Ketentuan:</b><br><p>Aplikasi ini berhak untuk mengubah atau memperbarui syarat dan ketentuan ini tanpa pemberitahuan terlebih dahulu.</p><br><p>Pengguna diharapkan untuk secara berkala memeriksa syarat dan ketentuan untuk memastikan pemahaman yang tepat.'
  })
}

async function showKebijakanPrivasi() {
  await Swal.fire({
    icon: 'info',
    title: 'Kebijakan Privasi',
    html: '<br><b>1. Pengumpulan Informasi:</b><br><p>Aplikasi ini dapat mengumpulkan informasi pribadi pengguna seperti nama, alamat email, dan lokasi geografis jika diperlukan untuk memberikan layanan yang lebih baik.</p><br><p>Informasi dapat dikumpulkan melalui formulir pendaftaran, pengisian kuesioner, atau melalui penggunaan aplikasi.</p><br><br><b>2. Penggunaan Informasi:</b><br><p>Informasi pribadi yang dikumpulkan akan digunakan untuk memberikan layanan yang relevan, termasuk memberikan informasi dan solusi mengenai penyakit hidroponik, serta untuk mengirimkan pembaruan atau pemberitahuan terkait aplikasi.</p><br><p>Informasi tersebut juga dapat digunakan untuk analisis statistik dan peningkatan kualitas layanan.</p><br><br><b>3. Keamanan Informasi:</b><br><p>Aplikasi ini akan mengambil langkah-langkah yang wajar untuk melindungi informasi pribadi pengguna dari akses, penggunaan, atau pengungkapan yang tidak sah.</p><br><p>Tidak ada metode pengiriman data melalui internet yang 100% aman, oleh karena itu, meskipun aplikasi ini berusaha melindungi informasi pengguna, keamanan data tidak dapat dijamin sepenuhnya.</p><br><br><b>4. Penyimpanan Informasi:</b><br><p>Informasi pribadi pengguna akan disimpan sejauh diperlukan untuk memberikan layanan yang diminta oleh pengguna atau sejauh diizinkan oleh hukum yang berlaku.</p><br><p>Jika pengguna memilih untuk menghapus akun mereka, informasi pribadi akan dihapus dari sistem, kecuali jika ada kewajiban hukum untuk menyimpannya.</p><br><br><b>5. Penyedia Pihak Ketiga:</b><br><p>Aplikasi ini dapat menggunakan penyedia pihak ketiga untuk memberikan layanan yang lebih baik, seperti hosting server atau analisis data. Penyedia pihak ketiga ini akan memiliki akses terbatas ke informasi pengguna dan diharapkan untuk menjaga kerahasiaan informasi tersebut.</p><br><br><b>6. Perubahan Kebijakan Privasi:</b><br><p>Kebijakan privasi ini dapat diperbarui atau diubah dari waktu ke waktu. Setiap perubahan akan diinformasikan kepada pengguna melalui pembaruan aplikasi atau melalui pemberitahuan lain yang sesuai.</p><br><p>Pengguna diharapkan untuk secara berkala memeriksa kebijakan privasi untuk memastikan pemahaman yang tepat.</p>'
  })
}

const showPassword = ref(false)
const showRePassword = ref(false)

const Toast = Swal.mixin({
  toast: true,
  position: 'top-right',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true
})

const nama = ref('')
const email = ref('')
const password = ref('')
const rePassword = ref('')
const namaError = ref({
  isError: true,
  errorMessage: ''
})
const emailError = ref({
  isError: true,
  errorMessage: ''
})
const passwordError = ref({
  isError: true,
  errorMessage: ''
})
const rePasswordError = ref({
  isError: true,
  errorMessage: ''
})
const loadingRegister = ref(false)
const isValidate = computed(() => {
  return (
    namaError.value.isError ||
    emailError.value.isError ||
    passwordError.value.isError ||
    rePasswordError.value.isError
  )
})

function validateNama() {
  if (!nama.value) {
    namaError.value.isError = true
    namaError.value.errorMessage = 'Nama Wajib Diisi!'
  } else {
    namaError.value.isError = false
    namaError.value.errorMessage = ''
  }
}

function validateEmail() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!email.value) {
    emailError.value.isError = true
    emailError.value.errorMessage = 'Email Wajib Diisi!'
  } else if (!emailRegex.test(email.value)) {
    emailError.value.isError = true
    emailError.value.errorMessage = 'Format Email Tidak Valid!'
  } else {
    emailError.value.isError = false
    emailError.value.errorMessage = ''
  }
}

function validatePassword() {
  if (!password.value) {
    passwordError.value.isError = true
    passwordError.value.errorMessage = 'Password Wajib Diisi!'
  } else if (rePassword.value !== password.value) {
    rePasswordError.value.isError = true
    rePasswordError.value.errorMessage = 'Password Tidak Sama!'
  } else {
    passwordError.value.isError = false
    passwordError.value.errorMessage = ''
    rePasswordError.value.isError = false
    rePasswordError.value.errorMessage = ''
  }
}

function validateRePassword() {
  if (!rePassword.value) {
    rePasswordError.value.isError = true
    rePasswordError.value.errorMessage = 'Ulang Password Wajib Diisi!'
  } else if (rePassword.value !== password.value) {
    rePasswordError.value.isError = true
    rePasswordError.value.errorMessage = 'Password Tidak Sama!'
  } else {
    passwordError.value.isError = false
    passwordError.value.errorMessage = ''
    rePasswordError.value.isError = false
    rePasswordError.value.errorMessage = ''
  }
}

async function registerHandle() {
  loadingRegister.value = true

  try {
    const response = await http.post(
      '/auth/register',
      { nama_lengkap: nama.value, email: email.value, password: password.value },
      { withCredentials: true }
    )

    if (response.status === 200) {
      localStorage.setItem('IDSPP', response.data[1])
      router.push({ name: 'ConfirmPage' })
    }
  } catch (error) {
    loadingRegister.value = false
    await Toast.fire({
      icon: 'error',
      title: 'Email Sudah Terdaftar!',
      background: '#f27474',
      iconColor: 'white',
      color: 'white'
    })
  }
}
</script>
<style scoped>
@import '../assets/styles/theme.css';
@import '../assets/styles/utility-patterns.css';
</style>
