<template>
  <AdminLayout>
    <SectionMain>
      <SectionTitleLineWithButton :icon="mdiStethoscope" title="Kelola Gejala" main>
        <BaseButton
          :icon="mdiPlus"
          label="Tambah Data"
          :click="tambahData"
          color="success"
          rounded-full
          small
        />
      </SectionTitleLineWithButton>

      <CardBox v-if="data.length > 0" has-table>
        <TableGejala :data="data" @ubah-data="ubahData" @hapus-data="hapusData" />
      </CardBox>
      <CardBox v-else>
        <CardBoxComponentEmpty />
      </CardBox>
    </SectionMain>
  </AdminLayout>
</template>
<script setup>
import { mdiStethoscope, mdiPlus } from '@mdi/js'
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { http } from '@/utils/http'

import AdminLayout from '@/layouts/AdminLayout.vue'
import SectionMain from '@/components/Admin/SectionMain.vue'
import SectionTitleLineWithButton from '@/components/Admin/SectionTitleLineWithButton.vue'
import CardBox from '@/components/Admin/CardBox.vue'
import CardBoxComponentEmpty from '@/components/Admin/CardBoxComponentEmpty.vue'
import BaseButton from '@/components/Admin/BaseButton.vue'
import TableGejala from '@/components/Admin/TableGejala.vue'
import Swal from 'sweetalert2'

const authStore = useAuthStore()

const Toast = Swal.mixin({
  toast: true,
  position: 'top-right',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true
})

const data = ref([])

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

async function tambahData() {
  try {
    await Swal.fire({
      icon: 'question',
      title: 'Tambah Data Gejala',
      html: `
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">ID</label>
        <input type="text" id="id" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan ID (G01)" maxlength="3">
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Nama Gejala</label>
        <input type="text" id="nama_gejala" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Nama Gejala">
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Bobot Awal (0.00 - 1.00)</label>
        <input type="number" id="bobot_awal" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Bobot Awal Gejala" value="0" min="0" max="1" step=".01">
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Pertanyaan Gejala</label>
        <input type="text" id="pertanyaan_gejala" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Pertanyaan Gejala">
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Keterangan Gejala</label>
        <textarea id="keterangan_gejala" rows="4" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Keterangan Gejala"></textarea>
      </div>`,
      showCancelButton: true,
      confirmButtonText: 'Tambah',
      cancelButtonText: 'Batal',
      focusConfirm: false,
      showLoaderOnConfirm: true,
      preConfirm: () => {
        const id = Swal.getPopup().querySelector('#id').value
        const nama_gejala = Swal.getPopup().querySelector('#nama_gejala').value
        const getBobotAwal = Swal.getPopup().querySelector('#bobot_awal').value
        const bobot_awal = +getBobotAwal
        const pertanyaan_gejala = Swal.getPopup().querySelector('#pertanyaan_gejala').value
        const keterangan_gejala = Swal.getPopup().querySelector('#keterangan_gejala').value

        if (!id || !nama_gejala || !bobot_awal || !pertanyaan_gejala || !keterangan_gejala) {
          Swal.showValidationMessage(`Masukkan Data`)
          return
        }

        if (typeof bobot_awal !== 'number') {
          Swal.showValidationMessage(`Salah Input Bobot`)
          return
        }

        return http
          .post(
            '/gejala',
            {
              id,
              nama_gejala,
              bobot_awal,
              pertanyaan_gejala,
              keterangan_gejala
            },
            {
              headers: { authorization: authStore.accessToken }
            }
          )
          .then((response) => {
            if (response.status === 200) {
              loadData()
              Toast.fire({
                icon: 'success',
                title: 'Gejala Berhasil Ditambah',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'Gejala Gagal Ditambah!',
              background: '#f27474',
              iconColor: 'white',
              color: 'white'
            })
          })
      },
      allowOutsideClick: () => !Swal.isLoading()
    })
  } catch (error) {
    console.error(error)
  }
}

async function ubahData(data) {
  try {
    await Swal.fire({
      icon: 'question',
      title: 'Ubah Data Gejala',
      html: `
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Nama Gejala</label>
        <input type="text" id="nama_gejala" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Nama Gejala" value="${data.nama_gejala}">
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Bobot Awal (0.00 - 1.00)</label>
        <input type="number" id="bobot_awal" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Bobot Awal Gejala" value="${data.bobot_awal}" min="0" max="1" step=".01">
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Pertanyaan Gejala</label>
        <input type="text" id="pertanyaan_gejala" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Pertanyaan Gejala" value="${data.pertanyaan_gejala}">
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Keterangan Gejala</label>
        <textarea id="keterangan_gejala" rows="4" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Keterangan Gejala">${data.keterangan_gejala}</textarea>
      </div>`,
      showCancelButton: true,
      confirmButtonText: 'Ubah',
      cancelButtonText: 'Batal',
      focusConfirm: false,
      showLoaderOnConfirm: true,
      preConfirm: () => {
        const nama_gejala = Swal.getPopup().querySelector('#nama_gejala').value
        const getBobotAwal = Swal.getPopup().querySelector('#bobot_awal').value
        const bobot_awal = +getBobotAwal
        const pertanyaan_gejala = Swal.getPopup().querySelector('#pertanyaan_gejala').value
        const keterangan_gejala = Swal.getPopup().querySelector('#keterangan_gejala').value

        if (!nama_gejala || !bobot_awal || !pertanyaan_gejala || !keterangan_gejala) {
          Swal.showValidationMessage(`Masukkan Data`)
          return
        }

        if (typeof bobot_awal !== 'number') {
          Swal.showValidationMessage(`Salah Input Bobot`)
          return
        }

        return http
          .put(
            `/gejala/${data.id}`,
            {
              nama_gejala,
              bobot_awal,
              pertanyaan_gejala,
              keterangan_gejala
            },
            {
              headers: { authorization: authStore.accessToken }
            }
          )
          .then((response) => {
            if (response.status === 200) {
              loadData()
              Toast.fire({
                icon: 'success',
                title: 'Gejala Berhasil Diubah',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'Gejala Gagal Diubah!',
              background: '#f27474',
              iconColor: 'white',
              color: 'white'
            })
          })
      },
      allowOutsideClick: () => !Swal.isLoading()
    })
  } catch (error) {
    console.error(error)
  }
}

async function hapusData(id) {
  try {
    await Swal.fire({
      icon: 'question',
      title: 'Hapus Data Gejala',
      text: 'Apa Anda Yakin Ingin Menghapus Data Ini?',
      showCancelButton: true,
      confirmButtonText: 'Hapus',
      cancelButtonText: 'Batal',
      showLoaderOnConfirm: true,
      preConfirm: () => {
        return http
          .delete(`/gejala/${id}`, {
            headers: { authorization: authStore.accessToken }
          })
          .then((response) => {
            if (response.status === 200) {
              loadData()
              Toast.fire({
                icon: 'success',
                title: 'Gejala Berhasil Dihapus',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'Gejala Gagal Dihapus!',
              background: '#f27474',
              iconColor: 'white',
              color: 'white'
            })
          })
      },
      allowOutsideClick: () => !Swal.isLoading()
    })
  } catch (error) {
    console.error(error)
  }
}

onMounted(() => {
  loadData()
})
</script>
