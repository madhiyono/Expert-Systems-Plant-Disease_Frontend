import { mdiAccount, mdiHomeCircle, mdiLogout, mdiThemeLightDark } from '@mdi/js'

export default [
  {
    isCurrentUser: true,
    menu: [
      {
        icon: mdiHomeCircle,
        label: 'Landing Page',
        to: '/home'
      },
      {
        icon: mdiAccount,
        label: 'My Profile',
        to: '/profil'
      },
      {
        isDivider: true
      },
      {
        icon: mdiLogout,
        label: 'Keluar',
        isLogout: true
      }
    ]
  },
  {
    icon: mdiThemeLightDark,
    label: 'Light/Dark',
    isDesktopNoLabel: true,
    isToggleLightDark: true
  },
  {
    icon: mdiLogout,
    label: 'Keluar',
    isDesktopNoLabel: true,
    isLogout: true
  }
]
