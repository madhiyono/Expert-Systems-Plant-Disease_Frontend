<template>
  <AdminLayout>
    <SectionMain>
      <SectionTitleLineWithButton :icon="mdiChartTimelineVariant" title="Dashboard" main>
      </SectionTitleLineWithButton>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-6">
        <CardBoxWidget
          color="text-emerald-500"
          :icon="mdiAccountMultiple"
          :number="countUsers"
          label="Total Pengguna"
        />
        <CardBoxWidget
          color="text-blue-500"
          :icon="mdiAltimeter"
          :number="accuracy"
          suffix="%"
          label="Nilai Akurasi"
        />
        <CardBoxWidget
          color="text-red-500"
          :icon="mdiChartTimelineVariant"
          :number="dataHistory.length"
          label="Total History"
        />
      </div>

      <CardBox v-if="dataHistory.length > 0" has-table>
        <TableHistory :data="dataHistory" @detail-data="detailData" />
      </CardBox>
      <CardBox v-else>
        <CardBoxComponentEmpty />
      </CardBox>
    </SectionMain>
  </AdminLayout>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { http } from '@/utils/http'
import { useRouter } from 'vue-router'
import { mdiAccountMultiple, mdiAltimeter, mdiChartTimelineVariant } from '@mdi/js'

import AdminLayout from '@/layouts/AdminLayout.vue'
import SectionMain from '@/components/Admin/SectionMain.vue'
import SectionTitleLineWithButton from '@/components/Admin/SectionTitleLineWithButton.vue'
import CardBoxWidget from '@/components/Admin/CardBoxWidget.vue'
import CardBox from '@/components/Admin/CardBox.vue'
import CardBoxComponentEmpty from '@/components/Admin/CardBoxComponentEmpty.vue'
import TableHistory from '@/components/Admin/TableHistory.vue'
import moment from 'moment/min/moment-with-locales'

const authStore = useAuthStore()
const router = useRouter()

const countUsers = ref(0)
const accuracy = ref(0)
const dataHistory = ref([])
const isLoadData = ref(true)

async function countDataUsers() {
  try {
    const response = await http.get('/users', {
      headers: { authorization: authStore.accessToken }
    })

    countUsers.value = response.data.length
  } catch (error) {
    console.error(error)
  }
}

async function getAccuracy() {
  try {
    const response = await http.get('/config', {
      headers: { authorization: authStore.accessToken }
    })

    const findData = response.data.filter((field) => field.nama_config === 'Accuracy')
    accuracy.value = +findData[0].value
  } catch (error) {
    console.error(error)
  }
}

async function loadDataHistory() {
  try {
    const response = await http.get('/history', {
      headers: { authorization: authStore.accessToken }
    })

    const formattedData = response.data.map((field) => {
      const formattedCreatedAt = moment(field.created_at).format('LLL')

      return {
        ...field,
        created_at: formattedCreatedAt
      }
    })

    dataHistory.value = formattedData
  } catch (error) {
    console.error(error)
  } finally {
    isLoadData.value = false
  }
}

function detailData(data) {
  router.push({ name: 'ResultPage', params: { id: data.id } })
}

onMounted(() => {
  moment.locale('id')
  countDataUsers()
  getAccuracy()
  loadDataHistory()
})
</script>
