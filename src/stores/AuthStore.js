import { defineStore } from 'pinia'

export const useAuthStore = defineStore('AuthStore', {
  state: () => ({
    accessToken: null,
    userData: null
  }),
  getters: {},
  actions: {
    saveTokens(accessToken) {
      this.accessToken = accessToken
    },

    deleteTokens() {
      this.accessToken = null
    },

    saveUserData(user) {
      this.userData = user
    },

    resetAuthStore() {
      this.accessToken = null
      this.userData = null
    }
  }
})
