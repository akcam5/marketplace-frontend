import { useAuthStore } from '~/store/auth'

export default defineNuxtPlugin(async (nuxtApp) => {
  const authStore = useAuthStore()

  // Vérifier si un token est présent dans le localStorage
  if (import.meta.client) {
    const token = localStorage.getItem('authToken')
    if (token) {
      authStore.setToken(token)
      try {
        await authStore.fetchUser()
      } catch (error) {
        console.error('Failed to fetch user data', error)
        authStore.logout()
      }
    }
  }
})
