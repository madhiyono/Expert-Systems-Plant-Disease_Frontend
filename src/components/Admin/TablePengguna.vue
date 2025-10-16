<template>
  <div v-if="checkedRows.length" class="p-3 bg-gray-100/50 dark:bg-slate-800">
    <span
      v-for="checkedRow in checkedRows"
      :key="checkedRow.id"
      class="inline-block px-2 py-1 rounded-sm mr-2 text-sm bg-gray-100 dark:bg-slate-700"
    >
      {{ checkedRow.name }}
    </span>
  </div>

  <table>
    <thead>
      <tr>
        <th v-if="props.checkable" />
        <th>ID Pengguna</th>
        <th>Nama Lengkap</th>
        <th>Email</th>
        <th>Level</th>
        <th>Status</th>
        <th>Created At</th>
        <th>Updated At</th>
        <th />
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in itemsPaginated" :key="item.id">
        <TableCheckboxCell v-if="props.checkable" @checked="checked($event, item)" />
        <td data-label="id">
          {{ item.id }}
        </td>
        <td data-label="nama_lengkap">
          {{ item.nama_lengkap }}
        </td>
        <td data-label="email">
          {{ item.email }}
        </td>
        <td data-label="level">
          {{ item.level }}
        </td>
        <td data-label="status">
          {{ item.status }}
        </td>
        <td data-label="created_at">
          {{ item.created_at }}
        </td>
        <td data-label="update_at">
          {{ item.update_at }}
        </td>
        <td class="before:hidden lg:w-1 whitespace-nowrap">
          <BaseButtons type="justify-start lg:justify-end" no-wrap>
            <!-- <BaseButton color="info" :icon="mdiEye" small /> -->
            <BaseButton
              color="warning"
              :click="
                () => {
                  ubahData(item)
                }
              "
              :icon="mdiPencil"
              small
            />
            <BaseButton
              color="danger"
              :click="
                () => {
                  hapusData(item.id)
                }
              "
              :icon="mdiTrashCan"
              small
            />
          </BaseButtons>
        </td>
      </tr>
    </tbody>
  </table>
  <div class="p-3 lg:px-6 border-t border-gray-100 dark:border-slate-800">
    <BaseLevel>
      <BaseButtons>
        <BaseButton
          v-for="page in pagesList"
          :key="page"
          :active="page === currentPage"
          :label="page + 1"
          :color="page === currentPage ? 'lightDark' : 'whiteDark'"
          small
          @click="currentPage = page"
        />
      </BaseButtons>
      <small>Page {{ currentPageHuman }} of {{ numPages }}</small>
    </BaseLevel>
  </div>
</template>
<script setup>
import { computed, ref, getCurrentInstance } from 'vue'
import { mdiEye, mdiPencil, mdiTrashCan } from '@mdi/js'
import TableCheckboxCell from '@/components/Admin/TableCheckboxCell.vue'
import BaseLevel from '@/components/Admin/BaseLevel.vue'
import BaseButtons from '@/components/Admin/BaseButtons.vue'
import BaseButton from '@/components/Admin/BaseButton.vue'

const instance = getCurrentInstance()
defineEmits(['ubah-data', 'hapus-data'])

const props = defineProps({
  checkable: Boolean,
  data: Array
})

function ubahData(data) {
  instance.emit('ubah-data', data)
}

function hapusData(id) {
  instance.emit('hapus-data', id)
}

const perPage = ref(5)

const currentPage = ref(0)

const checkedRows = ref([])

const itemsPaginated = computed(() =>
  props.data.slice(perPage.value * currentPage.value, perPage.value * (currentPage.value + 1))
)

const numPages = computed(() => Math.ceil(props.data.length / perPage.value))

const currentPageHuman = computed(() => currentPage.value + 1)

const pagesList = computed(() => {
  const pagesList = []

  for (let i = 0; i < numPages.value; i++) {
    pagesList.push(i)
  }

  return pagesList
})

const remove = (arr, cb) => {
  const newArr = []

  arr.forEach((item) => {
    if (!cb(item)) {
      newArr.push(item)
    }
  })

  return newArr
}

const checked = (isChecked, client) => {
  if (isChecked) {
    checkedRows.value.push(client)
  } else {
    checkedRows.value = remove(checkedRows.value, (row) => row.id === client.id)
  }
}
</script>
<style scoped>
@import '../../assets/styles/admin/_checkbox-radio-switch.css';
@import '../../assets/styles/admin/_progress.css';
@import '../../assets/styles/admin/_scrollbars.css';
@import '../../assets/styles/admin/_table.css';
</style>
