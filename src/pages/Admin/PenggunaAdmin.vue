<template>
  <AdminLayout>
    <SectionMain>
      <SectionTitleLineWithButton :icon="mdiAccountGroup" title="Kelola Pengguna" main>
        <!-- <BaseButton
          :icon="mdiPlus"
          label="Tambah Data"
          :click="tambahData"
          color="success"
          rounded-full
          small
        /> -->
      </SectionTitleLineWithButton>

      <CardBox v-if="data.length > 0" has-table>
        <TablePengguna :data="data" @ubah-data="ubahData" @hapus-data="hapusData" />
      </CardBox>
      <CardBox v-else>
        <CardBoxComponentEmpty />
      </CardBox>
    </SectionMain>
  </AdminLayout>
</template>
<script setup>
import { mdiAccountGroup, mdiPlus } from '@mdi/js'
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { http } from '@/utils/http'
import moment from 'moment/min/moment-with-locales'

import AdminLayout from '@/layouts/AdminLayout.vue'
import SectionMain from '@/components/Admin/SectionMain.vue'
import SectionTitleLineWithButton from '@/components/Admin/SectionTitleLineWithButton.vue'
import CardBox from '@/components/Admin/CardBox.vue'
import CardBoxComponentEmpty from '@/components/Admin/CardBoxComponentEmpty.vue'
import BaseButton from '@/components/Admin/BaseButton.vue'
import TablePengguna from '@/components/Admin/TablePengguna.vue'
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
    const response = await http.get('/users', {
      headers: { authorization: authStore.accessToken }
    })

    const filteredData = response.data.filter((field) => {
      return field.id !== authStore.userData.id
    })

    const formattedData = filteredData.map((field) => {
      const formattedCreatedAt = moment(field.created_at).format('LLL')
      const formattedUpdateAt = moment(field.update_at).format('LLL')

      return {
        ...field,
        created_at: formattedCreatedAt,
        update_at: formattedUpdateAt
      }
    })

    data.value = formattedData
  } catch (error) {
    console.error(error)
  } finally {
    isLoadData.value = false
  }
}

async function ubahData(data) {
  try {
    await Swal.fire({
      icon: 'question',
      title: 'Ubah Data User',
      html: `
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Level Akun</label>
        <select id="level" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5">
          <option ${
            data.level === 'Administrator' ? 'Selected' : ''
          } value="Administrator">Administrator</option>
          <option ${data.level === 'User' ? 'Selected' : ''} value="User">User</option>
        </select>
      </div>
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Status Akun</label>
        <select id="status" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5">
          <option ${
            data.status === 'Belum_Aktif' ? 'Selected' : ''
          } value="Belum_Aktif">Belum Aktif</option>
          <option ${data.status === 'Aktif' ? 'Selected' : ''} value="Aktif">Aktif</option>
        </select>
      </div>`,
      showCancelButton: true,
      confirmButtonText: 'Ubah',
      cancelButtonText: 'Batal',
      focusConfirm: false,
      showLoaderOnConfirm: true,
      preConfirm: () => {
        const level = Swal.getPopup().querySelector('#level').value
        const status = Swal.getPopup().querySelector('#status').value

        if (!level || !status) {
          Swal.showValidationMessage(`Masukkan Data`)
          return
        }

        return http
          .put(
            `/users/user/${data.id}`,
            {
              level,
              status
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
                title: 'User Berhasil Diubah',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'User Gagal Diubah!',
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
      title: 'Hapus Data User',
      text: 'Apa Anda Yakin Ingin Menghapus Data Ini?',
      showCancelButton: true,
      confirmButtonText: 'Hapus',
      cancelButtonText: 'Batal',
      showLoaderOnConfirm: true,
      preConfirm: () => {
        return http
          .delete(`/users/user/${id}`, {
            headers: { authorization: authStore.accessToken }
          })
          .then((response) => {
            if (response.status === 200) {
              loadData()
              Toast.fire({
                icon: 'success',
                title: 'User Berhasil Dihapus',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'User Gagal Dihapus!',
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
  moment.locale('id')
  loadData()
})
</script>
