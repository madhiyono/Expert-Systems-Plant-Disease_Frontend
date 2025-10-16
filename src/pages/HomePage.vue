<template>
  <!-- Section Hero -->
  <section class="relative">
    <!-- Illustration behind hero content -->
    <div
      class="absolute left-1/2 transform -translate-x-1/2 bottom-0 pointer-events-none -z-1"
      aria-hidden="true"
    >
      <svg width="1360" height="578" viewBox="0 0 1360 578" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="illustration-01">
            <stop stop-color="#FFF" offset="0%" />
            <stop stop-color="#EAEAEA" offset="77.402%" />
            <stop stop-color="#DFDFDF" offset="100%" />
          </linearGradient>
        </defs>
        <g fill="url(#illustration-01)" fillRule="evenodd">
          <circle cx="1232" cy="128" r="128" />
          <circle cx="155" cy="443" r="64" />
        </g>
      </svg>
    </div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <!-- Hero Content -->
      <div class="pt-32 pb-12 md:pt-40 md:pb-24">
        <!-- Section Header -->
        <div class="text-center pb-12 md:pb-16">
          <h1
            class="text-header font-extrabold leading-tighter tracking-tighter mb-4"
            data-aos="zoom-y-out"
          >
            Sistem Pakar<br />
            <span
              class="bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-emerald-400"
              >Hidroponik</span
            >
          </h1>
          <div class="max-w-3xl mx-auto">
            <p class="text-xl text-gray-600 mb-8" data-aos="zoom-y-out" data-aos-delay="150">
              Mendiagnosa penyakit tumbuhan hidroponik Anda menggunakan Algoritma Perceptron yang
              memungkinkan deteksi dini penyakit yang dialami oleh tumbuhan Anda.
            </p>
            <div
              class="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center"
              data-aos="zoom-y-out"
              data-aos-delay="300"
            >
              <div>
                <router-link
                  class="btn text-white bg-green-600 hover:bg-green-700 w-full mb-4 sm:w-auto sm:mb-0"
                  :to="{ name: 'LoginPage' }"
                >
                  Coba Sekarang
                </router-link>
              </div>
              <div>
                <router-link
                  class="btn text-white bg-gray-900 hover:bg-gray-800 w-full sm:w-auto sm:ml-4"
                  :to="{ name: 'HomePage', hash: '#detail' }"
                >
                  Pelajari Lebih Lanjut
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- Hero Image -->
        <div class="relative flex justify-center mb-8" data-aos="zoom-y-out" data-aos-delay="450">
          <div class="flex flex-col justify-center">
            <img :src="HeroPicture" class="w-[768px] h-[432px] object-cover object-center" alt="" />
          </div>
          <div
            class="absolute top-full flex items-center transform -translate-y-1/2 bg-white rounded-full font-medium group p-4 shadow-lg"
          >
            <span>Nikmati Serunya Hidroponik Tanpa Gangguan Penyakit</span>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- Section Features -->
  <section id="detail" class="relative mb-32">
    <!-- Section background (needs .relative class on parent and next sibling elements) -->
    <div class="absolute inset-0 bg-gray-100 pointer-events-none mb-16" aria-hidden="true"></div>
    <div
      class="absolute left-0 right-0 m-auto w-px p-px h-20 bg-gray-200 transform -translate-y-1/2"
    ></div>

    <div class="relative max-w-6xl mx-auto px-4 sm:px-6">
      <div class="pt-12 md:pt-20">
        <!-- Section header -->
        <div class="max-w-3xl mx-auto text-center pb-12 md:pb-16">
          <h1 class="h2 mb-4">Jelajahi Sistem Pakar</h1>
          <p class="text-xl text-gray-600">
            Cari tau teknologi yang kami pakai untuk memberikan hasil terbaik kepada Anda. Kami
            selalu memperbaharui data kami dan menguji terus menerus untuk meningkatkan akurasi
            sistem kami.
          </p>
        </div>

        <!-- Section content -->
        <div class="md:grid md:grid-cols-12 md:gap-6">
          <!-- Content -->
          <div
            class="max-w-xl md:max-w-none md:w-full mx-auto md:col-span-7 lg:col-span-6 md:mt-6"
            data-aos="fade-right"
          >
            <!-- Tabs buttons -->
            <div class="mb-8 md:mb-0">
              <a
                :class="[
                  tabNumberFeatures !== 1
                    ? 'bg-white shadow-md border-gray-200 hover:shadow-lg'
                    : 'bg-gray-200 border-transparent'
                ]"
                class="flex items-center text-lg p-5 rounded border transition duration-300 ease-in-out mb-3"
                href="#"
                @click.prevent="() => (tabNumberFeatures = 1)"
              >
                <div>
                  <div class="font-bold leading-snug tracking-tight mb-1">Algoritma Perceptron</div>
                  <div class="text-gray-600">
                    Perceptron Adalah Algoritma Pada Pembelajaran Terbimbing Untuk Melakukan
                    Klasifikasi Biner.
                  </div>
                </div>
                <div
                  class="flex justify-center items-center w-8 h-8 bg-white rounded-full shadow flex-shrink-0 ml-3"
                >
                  <svg
                    class="w-3 h-3 fill-current"
                    viewBox="0 0 12 12"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.953 4.29a.5.5 0 00-.454-.292H6.14L6.984.62A.5.5 0 006.12.173l-6 7a.5.5 0 00.379.825h5.359l-.844 3.38a.5.5 0 00.864.445l6-7a.5.5 0 00.075-.534z"
                    />
                  </svg>
                </div>
              </a>
              <a
                :class="[
                  tabNumberFeatures !== 2
                    ? 'bg-white shadow-md border-gray-200 hover:shadow-lg'
                    : 'bg-gray-200 border-transparent'
                ]"
                class="flex items-center text-lg p-5 rounded border transition duration-300 ease-in-out mb-3"
                href="#"
                @click.prevent="() => (tabNumberFeatures = 2)"
              >
                <div>
                  <div class="font-bold leading-snug tracking-tight mb-1">Aktivasi Softmax</div>
                  <div class="text-gray-600">
                    Fungsi softmax, juga dikenal sebagai softargmax atau fungsi eksponensial
                    ternormalisasi, mengubah vektor dari K bilangan real menjadi distribusi
                    probabilitas dari K hasil yang mungkin.
                  </div>
                </div>
                <div
                  class="flex justify-center items-center w-8 h-8 bg-white rounded-full shadow flex-shrink-0 ml-3"
                >
                  <svg
                    class="w-3 h-3 fill-current"
                    viewBox="0 0 12 12"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.854.146a.5.5 0 00-.525-.116l-11 4a.5.5 0 00-.015.934l4.8 1.921 1.921 4.8A.5.5 0 007.5 12h.008a.5.5 0 00.462-.329l4-11a.5.5 0 00-.116-.525z"
                      fillRule="nonzero"
                    />
                  </svg>
                </div>
              </a>
              <a
                :class="[
                  tabNumberFeatures !== 3
                    ? 'bg-white shadow-md border-gray-200 hover:shadow-lg'
                    : 'bg-gray-200 border-transparent'
                ]"
                class="flex items-center text-lg p-5 rounded border transition duration-300 ease-in-out mb-3"
                href="#"
                @click.prevent="() => (tabNumberFeatures = 3)"
              >
                <div>
                  <div class="font-bold leading-snug tracking-tight mb-1">
                    Tingkat Akurasi Sistem Kami Yang Tinggi
                  </div>
                  <div class="text-gray-600">
                    Kami Selalu Meningkatkan Sistem Kami Agar Anda Mendapatkan Solusi Yang Tepat.
                  </div>
                </div>
                <div
                  class="flex justify-center items-center w-8 h-8 bg-white rounded-full shadow flex-shrink-0 ml-3"
                >
                  <svg
                    class="w-3 h-3 fill-current"
                    viewBox="0 0 12 12"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.334 8.06a.5.5 0 00-.421-.237 6.023 6.023 0 01-5.905-6c0-.41.042-.82.125-1.221a.5.5 0 00-.614-.586 6 6 0 106.832 8.529.5.5 0 00-.017-.485z"
                      fill="#191919"
                      fillRule="nonzero"
                    />
                  </svg>
                </div>
              </a>
            </div>
          </div>

          <!-- Tabs items -->
          <div
            class="max-w-xl md:max-w-none md:w-full mx-auto md:col-span-5 lg:col-span-6 mb-8 md:mb-0 md:order-1"
          >
            <div class="transition-all">
              <div
                class="relative flex flex-col text-center lg:text-right"
                data-aos="zoom-y-out"
                :ref="tabsFeatures"
              >
                <!-- Item 1 -->
                <TransitionRoot
                  :show="tabNumberFeatures === 1"
                  appear="true"
                  class="w-full mt-12 ml-8"
                  enter="transition ease-in-out duration-700 transform order-first"
                  enter-from="opacity-0 translate-y-16"
                  enter-to="opacity-100 translate-y-0"
                  leave="transition ease-in-out duration-300 transform absolute"
                  leave-from="opacity-100"
                  leave-to="opacity-0 -translate-y-16"
                  on-before-enter="(() => featuresHeightFix())"
                  unmount="false"
                >
                  <div class="font-medium text-justify text-lg">
                    <!-- <Image class="md:max-w-none mx-auto rounded" src={FeaturesBg} width={500} height="462" alt="Features bg" />
                <Image class="md:max-w-none absolute w-full left-0 transform animate-float" src={FeaturesElement} width={500} height="44" alt="Element" style={{ top: '30%' }} /> -->
                    <b class="text-4xl">Algoritma Perceptron</b> adalah salah satu algoritma dasar
                    dalam pembelajaran mesin yang digunakan untuk mempelajari pemisah linier antara
                    dua kelas data yang berbeda. Ini merupakan contoh dari algoritma pembelajaran
                    yang disebut "supervised learning", di mana algoritma ini mempelajari dari
                    contoh-contoh yang diberikan yang memiliki label kelas yang sudah diketahui. Ide
                    dasar di balik algoritma perceptron adalah untuk menghasilkan model yang dapat
                    memisahkan data ke dalam dua kelas berdasarkan fitur-fitur yang ada. Ini
                    dilakukan dengan memperbarui bobot dan bias dalam model berdasarkan kesalahan
                    klasifikasi yang dibuat oleh model terhadap data pelatihan.
                  </div>
                </TransitionRoot>
                <!-- Item 2 -->
                <TransitionRoot
                  :show="tabNumberFeatures === 2"
                  appear="true"
                  class="w-full mt-12 ml-8"
                  enter="transition ease-in-out duration-700 transform order-first"
                  enter-from="opacity-0 translate-y-16"
                  enter-to="opacity-100 translate-y-0"
                  leave="transition ease-in-out duration-300 transform absolute"
                  leave-from="opacity-100"
                  leave-to="opacity-0 -translate-y-16"
                  on-before-enter="(() => featuresHeightFix())"
                  unmount="false"
                >
                  <div class="font-medium text-justify text-lg">
                    <!-- <Image class="md:max-w-none mx-auto rounded" src={FeaturesBg} width={500} height="462" alt="Features bg" />
                <Image class="md:max-w-none absolute w-full left-0 transform animate-float" src={FeaturesElement} width={500} height="44" alt="Element" style={{ top: '30%' }} /> -->
                    <b class="text-4xl">Aktivasi Softmax</b> adalah fungsi aktivasi yang umum
                    digunakan dalam jaringan saraf tiruan (neural networks), terutama pada tugas
                    klasifikasi multikelas. Fungsi ini mengonversi skor atau nilai kontinu dari
                    lapisan sebelumnya menjadi distribusi probabilitas di antara kelas-kelas yang
                    mungkin. Ini sangat berguna saat Anda memiliki lebih dari dua kelas dan ingin
                    menghitung probabilitas prediksi model untuk setiap kelas.<br />
                    Secara matematis, jika kita memiliki sejumlah skor atau nilai kontinu yang
                    direpresentasikan sebagai vektor z = [z1, z2, ..., zn], maka aktivasi Softmax
                    akan mengonversi skor-skor ini menjadi probabilitas p = [p1, p2, ..., pn].
                  </div>
                </TransitionRoot>
                <!-- Item 3 -->
                <TransitionRoot
                  :show="tabNumberFeatures === 3"
                  appear="true"
                  class="w-full mt-12 ml-8"
                  enter="transition ease-in-out duration-700 transform order-first"
                  enter-from="opacity-0 translate-y-16"
                  enter-to="opacity-100 translate-y-0"
                  leave="transition ease-in-out duration-300 transform absolute"
                  leave-from="opacity-100"
                  leave-to="opacity-0 -translate-y-16"
                  on-before-enter="(() => featuresHeightFix())"
                  unmount="false"
                >
                  <div class="font-medium text-justify text-lg">
                    <!-- <Image class="md:max-w-none mx-auto rounded" src={FeaturesBg} width={500} height="462" alt="Features bg" />
                <Image class="md:max-w-none absolute w-full left-0 transform animate-float" src={FeaturesElement} width={500} height="44" alt="Element" style={{ top: '30%' }} /> -->
                    <b class="text-4xl">Sistem kami</b> menonjol dengan tingkat akurasi yang tinggi
                    berkat penggunaan kombinasi Perceptron, aktivasi Softmax, regularizer L2, dan
                    SGD Optimizer. Model kami mampu mengenali pola yang kompleks, memberikan
                    prediksi yang tepat melalui distribusi probabilitas yang akurat, dan menghindari
                    overfitting dengan pengendalian kompleksitas. Optimizer SGD memastikan pembaruan
                    model yang efisien. Secara keseluruhan, pendekatan ini telah berhasil
                    menghasilkan tingkat akurasi yang superior.
                  </div>
                </TransitionRoot>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { TransitionRoot } from '@headlessui/vue'
import HeroPicture from '@/assets/img/hero.jpg'

const tabNumberFeatures = ref(1)
const tabsFeatures = ref(null)

function featuresHeightFix() {
  if (tabsFeatures.value && tabsFeatures.value.parentElement) {
    tabsFeatures.value.parentElement.style.height = `${tabsFeatures.value.clientHeight}px`
  }
}

onMounted(() => {
  featuresHeightFix()
})
</script>
<style scoped>
@import '../assets/styles/theme.css';
@import '../assets/styles/utility-patterns.css';

.text-header {
  font-size: 3.25rem;
  line-height: 1;
}
@media (min-width: 768px) {
  .text-header {
    font-size: 5.5rem;
    line-height: 1;
  }
}
</style>
