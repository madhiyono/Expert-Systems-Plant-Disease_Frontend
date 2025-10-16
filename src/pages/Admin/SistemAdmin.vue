<template>
  <AdminLayout>
    <SectionMain>
      <SectionTitleLineWithButton :icon="mdiApplicationCog" title="Kelola Sistem" main>
        <BaseButton
          :icon="mdiSync"
          :label="handleTombolLatihSistem.label"
          :click="latihSistem"
          :color="handleTombolLatihSistem.color"
          :disabled="handleTombolLatihSistem.disabled"
          rounded-full
          small
        />
      </SectionTitleLineWithButton>
      <NotificationBar v-if="accuracy === 0" color="warning" :icon="mdiAlert">
        <b>Sistem Belum Di Training!</b>
      </NotificationBar>
      <NotificationBar v-else color="info" :icon="mdiInformation">
        <b>Nilai Akurasi Sistem: {{ accuracy }}%</b>
      </NotificationBar>

      <CardBox v-if="data.length > 0" has-table>
        <TableConfig :data="data" @ubah-data="ubahData" />
      </CardBox>
      <CardBox v-else>
        <CardBoxComponentEmpty />
      </CardBox>
    </SectionMain>
  </AdminLayout>
</template>
<script setup>
import { mdiApplicationCog, mdiSync, mdiAlert, mdiInformation } from '@mdi/js'
import { ref, reactive, onMounted } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { http } from '@/utils/http'
import moment from 'moment/min/moment-with-locales'

import AdminLayout from '@/layouts/AdminLayout.vue'
import SectionMain from '@/components/Admin/SectionMain.vue'
import SectionTitleLineWithButton from '@/components/Admin/SectionTitleLineWithButton.vue'
import CardBox from '@/components/Admin/CardBox.vue'
import CardBoxComponentEmpty from '@/components/Admin/CardBoxComponentEmpty.vue'
import BaseButton from '@/components/Admin/BaseButton.vue'
import NotificationBar from '@/components/Admin/NotificationBar.vue'
import TableConfig from '@/components/Admin/TableConfig.vue'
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
const accuracy = ref(0)

const isLoadData = ref(true)
const handleTombolLatihSistem = reactive({
  label: 'Latih Sistem (Data Training Tidak Tersedia)',
  color: 'secondary',
  disabled: true
})

async function loadData() {
  try {
    const responseTraining = await http.get('/training', {
      headers: { authorization: authStore.accessToken }
    })

    if (responseTraining.data.length > 0) {
      handleTombolLatihSistem.label = 'Latih Sistem'
      handleTombolLatihSistem.color = 'success'
      handleTombolLatihSistem.disabled = false
    }

    const responseConfig = await http.get('/config', {
      headers: { authorization: authStore.accessToken }
    })

    const findData = responseConfig.data.filter((field) => field.nama_config === 'Accuracy')
    accuracy.value = +findData[0].value

    const filteredData = responseConfig.data.filter((field) => {
      return field.nama_config !== 'Accuracy'
    })

    const formattedData = filteredData.map((field) => {
      const formattedUpdateAt = moment(field.update_at).format('LLL')

      return {
        ...field,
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

async function latihSistem() {
  try {
    await Swal.fire({
      icon: 'question',
      title: 'Apakah Anda Ingin Melatih Sistem?',
      showCancelButton: true,
      confirmButtonText: 'Latih',
      cancelButtonText: 'Batal',
      showLoaderOnConfirm: true,
      preConfirm: () => {
        return http
          .get(`/perceptron/train`, {
            headers: { authorization: authStore.accessToken }
          })
          .then((response) => {
            if (response.status === 200) {
              loadData()
              Toast.fire({
                icon: 'success',
                title: 'Sistem Berhasil Dilatih',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'Sistem Gagal Dilatih!',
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
      title: 'Ubah Sistem',
      html: `
      <div class="my-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 break-all">${data.nama_config}</label>
        <input type="text" id="value" class="block w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 focus:rounded-lg" placeholder="Masukkan Value" value="${data.value}">
      </div>`,
      showCancelButton: true,
      confirmButtonText: 'Ubah',
      cancelButtonText: 'Batal',
      focusConfirm: false,
      showLoaderOnConfirm: true,
      preConfirm: () => {
        const value = Swal.getPopup().querySelector('#value').value

        if (!value) {
          Swal.showValidationMessage(`Masukkan Data`)
          return
        }

        return http
          .put(
            `/config/${data.id}`,
            {
              value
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
                title: 'Sistem Berhasil Diubah',
                background: '#16a34a',
                iconColor: 'white',
                color: 'white'
              })
            }
          })
          .catch(() => {
            Toast.fire({
              icon: 'error',
              title: 'Sistem Gagal Diubah!',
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
