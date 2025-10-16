<template>
  <AdminLayout>
    <SectionMain>
      <SectionTitleLineWithButton :icon="mdiBookEducation" title="Kelola Data Training" main>
        <BaseButton
          :icon="mdiDownload"
          label="Download Template Excel"
          :click="downloadTemplate"
          color="info"
          rounded-full
          small
        />
        <BaseButton
          :icon="mdiPlus"
          label="Import File Excel"
          :click="validateUploadData"
          color="success"
          rounded-full
          small
        />
      </SectionTitleLineWithButton>

      <CardBox v-if="data.length > 0" has-table>
        <TableTraining :data="data" />
      </CardBox>
      <CardBox v-else>
        <CardBoxComponentEmpty />
      </CardBox>
    </SectionMain>
  </AdminLayout>
</template>
<script setup>
import { mdiBookEducation, mdiPlus, mdiDownload } from '@mdi/js'
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { http } from '@/utils/http'
import { saveAs } from 'file-saver'
import moment from 'moment/min/moment-with-locales'

import AdminLayout from '@/layouts/AdminLayout.vue'
import SectionMain from '@/components/Admin/SectionMain.vue'
import SectionTitleLineWithButton from '@/components/Admin/SectionTitleLineWithButton.vue'
import CardBox from '@/components/Admin/CardBox.vue'
import CardBoxComponentEmpty from '@/components/Admin/CardBoxComponentEmpty.vue'
import BaseButton from '@/components/Admin/BaseButton.vue'
import TableTraining from '@/components/Admin/TableTraining.vue'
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
    const response = await http.get('/training', {
      headers: { authorization: authStore.accessToken }
    })

    const formattedData = response.data.map((field) => {
      const formattedCreatedAt = moment(field.created_at).format('LLL')

      return {
        ...field,
        created_at: formattedCreatedAt
      }
    })

    data.value = formattedData
  } catch (error) {
    console.error(error)
  } finally {
    isLoadData.value = false
  }
}

async function downloadTemplate() {
  try {
    await Swal.fire({
      icon: 'question',
      title: 'Apakah Anda Ingin Mendownload Template Data Training?',
      showCancelButton: 'true',
      confirmButtonText: 'Download',
      cancelButtonText: 'Batal',
      showLoaderOnConfirm: true,
      preConfirm: () => {
        return http({
          method: 'GET',
          url: '/training/download',
          responseType: 'blob',
          headers: { authorization: authStore.accessToken }
        })
          .then((response) => {
            const blob = new Blob([response.data], {
              type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            })
            saveAs(blob, 'TrainingDataTemplate')
          })
          .catch((error) => {
            throw new Error(error)
          })
      },
      allowOutsideClick: () => !Swal.isLoading()
    })
  } catch (error) {
    console.error(error)
  }
}

async function validateUploadData() {
  try {
    if (data.value.length === 0) {
      uploadData()
    } else {
      await Swal.fire({
        icon: 'warning',
        title: 'Data Training Akan Direplace, Apakah Anda Yakin?',
        showCancelButton: true,
        confirmButtonText: 'Yakin',
        cancelButtonText: 'Batal'
      }).then((result) => {
        if (result.isConfirmed) {
          http
            .delete(`/training`, {
              headers: { authorization: authStore.accessToken }
            })
            .then((response) => {
              if (response.status === 200) {
                loadData()
                uploadData()
              }
            })
            .catch(() => {
              Toast.fire({
                icon: 'error',
                title: 'Training Gagal Dihapus!',
                background: '#f27474',
                iconColor: 'white',
                color: 'white'
              })
            })
        }
      })
    }
  } catch (error) {
    console.error(error)
  }
}

async function uploadData() {
  try {
    await Swal.fire({
      icon: 'question',
      title: 'Upload File Excel',
      html: `
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">Pastikan Anda Mengupload Excel Yang Sesuai Dengan Template<br>Yang Telah Disediakan</label>
        <input type="file" id="file" class="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none p-2.5" accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet">
      </div>`,
      showCancelButton: true,
      confirmButtonText: 'Tambah',
      cancelButtonText: 'Batal',
      focusConfirm: false,
      showLoaderOnConfirm: true,
      preConfirm: () => {
        const inputFile = Swal.getPopup().querySelector('#file')
        if (inputFile.files.length === 0) {
          Swal.showValidationMessage(`Masukkan Data`)
          return
        }

        const file = inputFile.files[0]
        if (file.type !== 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
          Swal.showValidationMessage(`Format File Salah`)
          return
        }

        const formData = new FormData()
        formData.append('file', file)

        return http
          .post('/training', formData, {
            headers: { authorization: authStore.accessToken }
          })
          .then((response) => {
            if (response.status === 200) {
              loadData()
              Toast.fire({
                icon: 'success',
                title: 'Training Berhasil Ditambah',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'Training Gagal Ditambah!',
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
