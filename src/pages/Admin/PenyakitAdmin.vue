<template>
  <AdminLayout>
    <SectionMain>
      <SectionTitleLineWithButton :icon="mdiGhost" title="Kelola Penyakit" main>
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
        <TablePenyakit :data="data" @ubah-data="ubahData" @hapus-data="hapusData" />
      </CardBox>
      <CardBox v-else>
        <CardBoxComponentEmpty />
      </CardBox>
    </SectionMain>
  </AdminLayout>
</template>
<script setup>
import { mdiGhost, mdiPlus } from '@mdi/js'
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { http } from '@/utils/http'

import AdminLayout from '@/layouts/AdminLayout.vue'
import SectionMain from '@/components/Admin/SectionMain.vue'
import SectionTitleLineWithButton from '@/components/Admin/SectionTitleLineWithButton.vue'
import CardBox from '@/components/Admin/CardBox.vue'
import CardBoxComponentEmpty from '@/components/Admin/CardBoxComponentEmpty.vue'
import BaseButton from '@/components/Admin/BaseButton.vue'
import TablePenyakit from '@/components/Admin/TablePenyakit.vue'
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
    const response = await http.get('/penyakit', {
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
      title: 'Tambah Data Penyakit',
      html: `
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">ID</label>
        <input type="text" id="id" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan ID (P01)" maxlength="3">
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Nama Penyakit</label>
        <input type="text" id="nama_penyakit" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Nama Penyakit">
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Keterangan Penyakit</label>
        <textarea id="keterangan_penyakit" rows="4" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Keterangan Penyakit"></textarea>
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Solusi Penyakit</label>
        <textarea id="solusi" rows="4" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Solusi"></textarea>
      </div>`,
      showCancelButton: true,
      confirmButtonText: 'Tambah',
      cancelButtonText: 'Batal',
      focusConfirm: false,
      showLoaderOnConfirm: true,
      preConfirm: () => {
        const id = Swal.getPopup().querySelector('#id').value
        const nama_penyakit = Swal.getPopup().querySelector('#nama_penyakit').value
        const keterangan_penyakit = Swal.getPopup().querySelector('#keterangan_penyakit').value
        const solusi = Swal.getPopup().querySelector('#solusi').value
        if (!id || !nama_penyakit || !keterangan_penyakit || !solusi) {
          Swal.showValidationMessage(`Masukkan Data`)
          return
        }

        return http
          .post(
            '/penyakit',
            {
              id,
              nama_penyakit,
              keterangan_penyakit,
              solusi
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
                title: 'Penyakit Berhasil Ditambah',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'Penyakit Gagal Ditambah!',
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
      title: 'Ubah Data Penyakit',
      html: `
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Nama Penyakit</label>
        <input type:"text" id="nama_penyakit" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Nama Penyakit" value="${data.nama_penyakit}">
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Keterangan Penyakit</label>
        <textarea id="keterangan_penyakit" rows="4" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Keterangan Penyakit">${data.keterangan_penyakit}</textarea>
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Solusi Penyakit</label>
        <textarea id="solusi" rows="4" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Solusi">${data.solusi}</textarea>
      </div>`,
      showCancelButton: true,
      confirmButtonText: 'Ubah',
      cancelButtonText: 'Batal',
      focusConfirm: false,
      showLoaderOnConfirm: true,
      preConfirm: () => {
        const nama_penyakit = Swal.getPopup().querySelector('#nama_penyakit').value
        const keterangan_penyakit = Swal.getPopup().querySelector('#keterangan_penyakit').value
        const solusi = Swal.getPopup().querySelector('#solusi').value
        if (!nama_penyakit || !keterangan_penyakit || !solusi) {
          Swal.showValidationMessage(`Masukkan Data`)
          return
        }

        return http
          .put(
            `/penyakit/${data.id}`,
            {
              nama_penyakit,
              keterangan_penyakit,
              solusi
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
                title: 'Penyakit Berhasil Diubah',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'Penyakit Gagal Diubah!',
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
      title: 'Hapus Data Penyakit',
      text: 'Apa Anda Yakin Ingin Menghapus Data Ini?',
      showCancelButton: true,
      confirmButtonText: 'Hapus',
      cancelButtonText: 'Batal',
      showLoaderOnConfirm: true,
      preConfirm: () => {
        return http
          .delete(`/penyakit/${id}`, {
            headers: { authorization: authStore.accessToken }
          })
          .then((response) => {
            if (response.status === 200) {
              loadData()
              Toast.fire({
                icon: 'success',
                title: 'Penyakit Berhasil Dihapus',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'Penyakit Gagal Dihapus!',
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
