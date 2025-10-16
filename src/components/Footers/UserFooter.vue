<template>
  <footer>
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <!-- Top area: Blocks -->
      <div
        class="flex flex-col md:flex-row justify-between gap-y-4 py-8 md:py-12 border-t border-gray-200"
      >
        <!-- 1st block -->
        <div>
          <div class="mb-2">
            <router-link class="block" to="#">
              <img :src="WebLogo" class="w-14" />
            </router-link>
          </div>
          <div class="text-sm text-gray-600">
            <button
              @click="showSyaratKetentuan"
              class="text-gray-600 hover:text-gray-900 hover:underline transition duration-150 ease-in-out"
            >
              Syarat & Ketentuan
            </button>
            ·
            <button
              @click="showKebijakanPrivasi"
              class="text-gray-600 hover:text-gray-900 hover:underline transition duration-150 ease-in-out"
            >
              Kebijakan Privasi
            </button>
          </div>
        </div>

        <!-- 5th block -->
        <div>
          <h6 class="text-gray-800 font-medium mb-2">Berlangganan</h6>
          <p class="text-sm text-gray-600 mb-4">Dapatkan Berita Mengenai Hidroponik.</p>
          <form>
            <div class="flex flex-wrap mb-4">
              <div class="w-full">
                <label class="block text-sm sr-only" htmlFor="newsletter">Email</label>
                <div class="relative flex items-center max-w-xs">
                  <input
                    id="newsletter"
                    type="email"
                    class="form-input w-full text-gray-800 px-3 py-2 pr-12 text-sm"
                    placeholder="Email Anda"
                    required
                  />
                  <button type="submit" class="absolute inset-0 left-auto" aria-label="Subscribe">
                    <span
                      class="absolute inset-0 right-auto w-px -ml-px my-2 bg-gray-300"
                      aria-hidden="true"
                    ></span>
                    <svg
                      class="w-3 h-3 fill-current text-emerald-600 mx-3 shrink-0"
                      viewBox="0 0 12 12"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M11.707 5.293L7 .586 5.586 2l3 3H0v2h8.586l-3 3L7 11.414l4.707-4.707a1 1 0 000-1.414z"
                        fillRule="nonzero"
                      />
                    </svg>
                  </button>
                </div>
                <!-- Success message
                <p class="mt-2 text-green-600 text-sm">Thanks for subscribing!</p> -->
              </div>
            </div>
          </form>
        </div>
      </div>

      <!-- Bottom area -->
      <div class="md:flex md:items-center md:justify-between py-4 md:py-8 border-t border-gray-200">
        <!-- Social as -->
        <ul class="flex mb-4 md:order-1 md:ml-4 md:mb-0">
          <li>
            <a
              href="#"
              class="flex justify-center items-center text-gray-600 hover:text-gray-900 bg-white hover:bg-white-100 rounded-full shadow transition duration-150 ease-in-out"
              aria-label="Twitter"
            >
              <svg
                class="w-8 h-8 fill-current"
                viewBox="0 0 32 32"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M24 11.5c-.6.3-1.2.4-1.9.5.7-.4 1.2-1 1.4-1.8-.6.4-1.3.6-2.1.8-.6-.6-1.5-1-2.4-1-1.7 0-3.2 1.5-3.2 3.3 0 .3 0 .5.1.7-2.7-.1-5.2-1.4-6.8-3.4-.3.5-.4 1-.4 1.7 0 1.1.6 2.1 1.5 2.7-.5 0-1-.2-1.5-.4 0 1.6 1.1 2.9 2.6 3.2-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.3 3.1 2.3-1.1.9-2.5 1.4-4.1 1.4H8c1.5.9 3.2 1.5 5 1.5 6 0 9.3-5 9.3-9.3v-.4c.7-.5 1.3-1.1 1.7-1.8z"
                />
              </svg>
            </a>
          </li>
          <li class="ml-4">
            <a
              href="#"
              class="flex justify-center items-center text-gray-600 hover:text-gray-900 bg-white hover:bg-white-100 rounded-full shadow transition duration-150 ease-in-out"
              aria-label="Github"
            >
              <svg
                class="w-8 h-8 fill-current"
                viewBox="0 0 32 32"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 8.2c-4.4 0-8 3.6-8 8 0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4V22c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.7-3.7 3.9.3.4.6.9.6 1.6v2.2c0 .2.1.5.6.4 3.2-1.1 5.5-4.1 5.5-7.6-.1-4.4-3.7-8-8.1-8z"
                />
              </svg>
            </a>
          </li>
          <li class="ml-4">
            <a
              href="#"
              class="flex justify-center items-center text-gray-600 hover:text-gray-900 bg-white hover:bg-white-100 rounded-full shadow transition duration-150 ease-in-out"
              aria-label="Facebook"
            >
              <svg
                class="w-8 h-8 fill-current"
                viewBox="0 0 32 32"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.023 24L14 17h-3v-3h3v-2c0-2.7 1.672-4 4.08-4 1.153 0 2.144.086 2.433.124v2.821h-1.67c-1.31 0-1.563.623-1.563 1.536V14H21l-1 3h-2.72v7h-3.257z"
                />
              </svg>
            </a>
          </li>
        </ul>

        <!-- Copyrights note -->
        <div class="text-sm text-gray-600 mr-4">
          &copy; Sistem Pakar Penyakit Hidroponik. All rights reserved.
        </div>
      </div>
    </div>
  </footer>
</template>
<script setup>
import Swal from 'sweetalert2'
import WebLogo from '@/assets/img/logo.png'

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
</script>
<style scoped>
@import '../../assets/styles/theme.css';
@import '../../assets/styles/utility-patterns.css';
</style>
