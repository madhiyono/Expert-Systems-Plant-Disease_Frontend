import { http } from '@/utils/http'
import { useAuthStore } from '@/stores/AuthStore'
import { decryptKey } from '@/utils/secured'

export function storeMiddleware(to, from, next) {
  const authStore = useAuthStore()

  if (authStore.accessToken && authStore.userData) {
    next()
  } else {
    if (localStorage.getItem('_SSIDSPP1') && localStorage.getItem('_SSIDSPP2')) {
      authStore.saveTokens(decryptKey(localStorage.getItem('_SSIDSPP1')))

      const id = decryptKey(localStorage.getItem('_SSIDSPP2'))
      http
        .get(`/users/user/${id}`, {
          headers: {
            authorization: decryptKey(localStorage.getItem('_SSIDSPP1'))
          }
        })
        .then((user) => {
          authStore.saveUserData(user.data)
          next()
        })
        .catch((error) => {
          console.error(error)
        })
    } else if (sessionStorage.getItem('_SSIDSPP1') && sessionStorage.getItem('_SSIDSPP2')) {
      authStore.saveTokens(decryptKey(sessionStorage.getItem('_SSIDSPP1')))

      const id = decryptKey(sessionStorage.getItem('_SSIDSPP2'))
      http
        .get(`/users/user/${id}`, {
          headers: {
            authorization: decryptKey(sessionStorage.getItem('_SSIDSPP1'))
          }
        })
        .then((user) => {
          authStore.saveUserData(user.data)
          next()
        })
        .catch((error) => {
          console.error(error)
        })
    } else {
      next()
    }
  }
}
