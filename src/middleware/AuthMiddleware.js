import { useAuthStore } from '@/stores/AuthStore'

export function authMiddleware(to, from, next) {
  const authStore = useAuthStore()
  if (to.meta.requiresAuth && !authStore.accessToken) {
    next({ name: 'LoginPage' })
  } else if (to.meta.preventAfterLogin && authStore.accessToken) {
    if (to.meta.isAdmin && authStore.userData.level !== 'Administrator') {
      next({ name: 'ProfilPage' })
    } else {
      next({ name: 'HomeAdmin' })
    }
  } else {
    if (to.meta.isAdmin && authStore.userData.level !== 'Administrator') {
      next({ name: 'ProfilPage' })
    } else {
      next()
    }
  }
}
