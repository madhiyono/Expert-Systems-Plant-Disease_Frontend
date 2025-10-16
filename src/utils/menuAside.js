import {
  mdiMonitor,
  mdiAccountGroup,
  mdiGhost,
  mdiStethoscope,
  mdiCog,
  mdiApplicationCog,
  mdiBookEducation
} from '@mdi/js'

export default [
  {
    to: '/admin/home',
    icon: mdiMonitor,
    label: 'Dashboard'
  },
  {
    to: '/admin/penyakit',
    icon: mdiGhost,
    label: 'Kelola Penyakit'
  },
  {
    to: '/admin/gejala',
    icon: mdiStethoscope,
    label: 'Kelola Gejala'
  },
  {
    to: '/admin/pengguna',
    icon: mdiAccountGroup,
    label: 'Data Pengguna'
  },
  {
    label: 'Pengaturan',
    icon: mdiCog,
    menu: [
      {
        to: '/admin/training',
        icon: mdiBookEducation,
        label: 'Data Training'
      },
      {
        to: '/admin/sistem',
        icon: mdiApplicationCog,
        label: 'Sistem'
      }
    ]
  }
]
