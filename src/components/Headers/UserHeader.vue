<template>
  <header
    :class="[!isTop ? 'bg-white backdrop-blur-sm shadow-lg' : '']"
    class="fixed w-full z-30 md:bg-opacity-90 transition duration-300 ease-in-out"
  >
    <div class="max-w-6xl mx-auto px-5 sm:px-6">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Site Branding -->
        <router-link class="block" :to="{ name: 'HomePage' }">
          <img :src="WebLogo" class="w-12 md:w-14" />
        </router-link>

        <!-- Desktop Navigation -->
        <nav v-if="!authStore.userData" class="hidden md:flex md:grow">
          <!-- Desktop sign in links -->
          <ul class="flex grow justify-end flex-wrap items-center">
            <li>
              <router-link
                class="font-medium text-gray-600 hover:text-gray-900 px-5 py-3 flex items-center transition duration-150 ease-in-out"
                :to="{ name: 'LoginPage' }"
              >
                Masuk
              </router-link>
            </li>
            <li>
              <router-link
                class="btn-sm text-gray-200 bg-gray-900 hover:bg-gray-800 ml-3"
                :to="{ name: 'RegisterPage' }"
              >
                <span>Daftar</span>
                <svg
                  class="w-3 h-3 fill-current text-gray-400 shrink-0 ml-2 -mr-1"
                  viewBox="0 0 12 12"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.707 5.293L7 .586 5.586 2l3 3H0v2h8.586l-3 3L7 11.414l4.707-4.707a1 1 0 000-1.414z"
                    fillRule="nonzero"
                  />
                </svg>
              </router-link>
            </li>
          </ul>
        </nav>
        <div v-else class="relative">
          <div class="flex grow justify-end flex-wrap items-center gap-3 px-4">
            <div class="border p-2 rounded-full shadow-md">
              <img class="w-6 h-6" :src="profileUrl" alt="profilePhoto" />
            </div>
            <span class="font-semibold tracking-wide">{{
              authStore.userData ? authStore.userData.nama_lengkap : ''
            }}</span>
            <button @click="() => (isDropdown = !isDropdown)">
              <i v-if="isDropdown" class="fa-solid fa-angle-up" /><i
                v-else
                class="fa-solid fa-angle-down"
              />
            </button>
          </div>
          <ul
            v-if="isDropdown"
            class="absolute shadow-lg border bg-white py-3 px-2 mt-4 w-full rounded-md"
          >
            <li v-if="authStore.userData.level === 'Administrator'">
              <router-link
                class="font-medium flex justify-center py-2 text-gray-600 hover:text-gray-900 transition duration-150 ease-in-out"
                :to="{ name: 'HomeAdmin' }"
              >
                Dashboard
              </router-link>
            </li>
            <li>
              <router-link
                class="font-medium flex justify-center py-2 text-gray-600 hover:text-gray-900 transition duration-150 ease-in-out"
                :to="{ name: 'ProfilPage' }"
              >
                Profile
              </router-link>
            </li>
            <li>
              <button
                class="font-medium flex justify-center py-2 w-full text-gray-600 hover:text-gray-900 transition duration-150 ease-in-out"
                @click="logoutHandle"
              >
                Keluar
              </button>
            </li>
          </ul>
        </div>

        <div class="flex md:hidden">
          <!-- Hamburger Button -->
          <button
            :ref="trigger"
            :class="[isMobileNavOpen && 'active']"
            class="hamburger"
            aria-controls="mobile-nav"
            :aria-expanded="isMobileNavOpen"
            @click="() => (isMobileNavOpen = !isMobileNavOpen)"
          >
            <span class="sr-only">Menu</span>
            <svg
              class="w-6 h-6 fill-current text-gray-900"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect :y="[isMobileNavOpen ? '11' : '4']" width="24" height="2" />
              <rect y="11" width="24" height="2" />
              <rect :y="[isMobileNavOpen ? '11' : '18']" width="24" height="2" />
            </svg>
          </button>

          <!-- Mobile Navigation -->
          <div :ref="mobileNav">
            <TransitionRoot
              :show="isMobileNavOpen"
              as="nav"
              id="mobile-nav"
              class="absolute top-full h-screen pb-16 z-20 left-0 w-full overflow-scroll bg-white"
              enter="transition ease-out duration-200 transform"
              enter-from="opacity-0 -translate-y-2"
              enter-to="opacity-100 translate-y-0"
              leave="transition ease-out duration-200"
              leave-from="opacity-100"
              leave-to="opacity-0"
            >
              <ul class="px-5 py-2">
                <li>
                  <router-link
                    class="flex font-medium w-full text-gray-600 hover:text-gray-900 py-2 justify-center"
                    :to="{ name: 'LoginPage' }"
                    @click="() => (isMobileNavOpen = false)"
                    >Masuk</router-link
                  >
                </li>
                <li>
                  <router-link
                    class="btn-sm text-gray-200 bg-gray-900 hover:bg-gray-800 w-full my-2"
                    :to="{ name: 'RegisterPage' }"
                    @click="() => (isMobileNavOpen = false)"
                    ><span>Daftar</span>
                    <svg
                      class="w-3 h-3 fill-current text-gray-400 shrink-0 ml-2 -mr-1"
                      viewBox="0 0 12 12"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M11.707 5.293L7 .586 5.586 2l3 3H0v2h8.586l-3 3L7 11.414l4.707-4.707a1 1 0 000-1.414z"
                        fill="#999"
                        fillRule="nonzero"
                      /></svg
                  ></router-link>
                </li>
              </ul>
            </TransitionRoot>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { TransitionRoot } from '@headlessui/vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/AuthStore'
import WebLogo from '@/assets/img/logo.png'

const authStore = useAuthStore()
const router = useRouter()

const isTop = ref(true)
const isMobileNavOpen = ref(false)
const trigger = ref()
const mobileNav = ref()
const profileUrl = ref('')
const isDropdown = ref(false)

function scrollHandler() {
  window.scrollY > 10 ? (isTop.value = false) : (isTop.value = true)
}

function clickHandler({ target }) {
  if (!mobileNav.value || !trigger.value) return
  if (!isMobileNavOpen.value || mobileNav.value.contains(target) || trigger.value.contains(target))
    return
  isMobileNavOpen.value = false
}

function keyHandler({ keyCode }) {
  if (!isMobileNavOpen.value || keyCode !== 27) return
  isMobileNavOpen.value = false
}

onMounted(() => {
  scrollHandler()
  window.addEventListener('scroll', scrollHandler)
  document.addEventListener('click', clickHandler)
  document.addEventListener('keydown', keyHandler)
  if (authStore.userData) {
    profileUrl.value = `https://api.dicebear.com/6.x/identicon/svg?seed=${authStore.userData.nama_lengkap
      .toLowerCase()
      .replaceAll(' ', '_')}`
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scrollHandler)
  document.removeEventListener('click', clickHandler)
  document.removeEventListener('keydown', keyHandler)
})

function logoutHandle() {
  localStorage.removeItem('_SSIDSPP1')
  localStorage.removeItem('_SSIDSPP2')
  sessionStorage.removeItem('_SSIDSPP1')
  sessionStorage.removeItem('_SSIDSPP2')

  authStore.resetAuthStore()
  router.push({ name: 'LoginPage' })
}
</script>
<style scoped>
@import '../../assets/styles/theme.css';
@import '../../assets/styles/utility-patterns.css';
</style>
