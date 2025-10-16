<template>
  <section class="bg-gradient-to-b from-gray-100 to-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="pt-32 pb-12 md:pt-40 md:pb-20">
        <!-- Page header -->
        <div class="max-w-3xl mx-auto text-center pb-12 md:pb-20">
          <h1 class="h1 mb-4">Mari Dapatkan Kembali Akun Anda</h1>
          <p class="text-xl text-gray-600">
            Masukkan Alamat Email Yang Anda Gunakan Saat Mendaftar, Dan Kami Akan Mengirimkan Link
            Melalui Email Untuk Mengatur Ulang Kata Sandi Anda.
          </p>
        </div>

        <!-- Form -->
        <div v-if="!isResetPassword" class="max-w-sm mx-auto">
          <form @submit.prevent="sendEmail">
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
            <div class="flex flex-wrap -mx-3 mt-6">
              <div class="w-full px-3">
                <button
                  :class="[
                    isValidate || loadingSend
                      ? 'bg-gray-400'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  ]"
                  class="btn text-white w-full"
                  type="submit"
                  :disabled="isValidate || loadingSend"
                >
                  Kirim Link Reset Password
                </button>
              </div>
            </div>
          </form>
        </div>
        <div v-else class="max-w-sm mx-auto">
          <form @submit.prevent="resetPassword">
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
                    isResetValidate || loadingSend
                      ? 'bg-gray-400'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  ]"
                  class="btn text-white w-full"
                  type="submit"
                  :disabled="isResetValidate || loadingSend"
                >
                  Reset Password
                </button>
              </div>
            </div>
          </form>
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

const showPassword = ref(false)
const showRePassword = ref(false)

const Toast = Swal.mixin({
  toast: true,
  position: 'top-right',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true
})

const email = ref('')
const password = ref('')
const rePassword = ref('')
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
const loadingSend = ref(false)
const isValidate = computed(() => {
  return emailError.value.isError
})
const isResetValidate = computed(() => {
  return passwordError.value.isError || rePasswordError.value.isError
})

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

async function sendEmail() {
  loadingSend.value = true

  try {
    const response = await http.post(
      '/auth/reset-password',
      { email: email.value },
      { withCredentials: true }
    )

    if (response.status === 200) {
      localStorage.setItem('IDSPP', response.data[1])
      router.push({ name: 'ConfirmPage' })
    }
  } catch (error) {
    loadingSend.value = false
    await Toast.fire({
      icon: 'error',
      title: 'Email Tidak Ditemukan!',
      background: '#f27474',
      iconColor: 'white',
      color: 'white'
    })
  }
}

const isResetPassword = ref(router.currentRoute.value.query.r)
const id = ref(localStorage.getItem('IDSPP'))

async function resetPassword() {
  loadingSend.value = true

  try {
    const response = await http.put(
      '/auth/reset-password',
      { urlId: isResetPassword.value, id: id.value, password: password.value },
      { withCredentials: true }
    )

    if (response.status === 200) {
      localStorage.removeItem('IDSPP')
      await Swal.fire({
        icon: 'success',
        title: 'Password Anda Berhasil Diubah',
        text: 'Silahkan Login Kembali'
      }).then((result) => {
        if (result.isConfirmed) {
          router.push({ name: 'LoginPage' })
        }
      })
    }
  } catch (error) {
    loadingSend.value = false
    await Toast.fire({
      icon: 'error',
      title: 'Terjadi Kesalahan!',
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
