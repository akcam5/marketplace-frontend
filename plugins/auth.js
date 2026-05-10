import { useAuthStore } from '~/store/auth'
import { navigateTo } from '#app'

export default defineNuxtPlugin(async () => {
  const authStore = useAuthStore()

  // Check if admin mode is active
  if (import.meta.client) {
    authStore.checkAdminMode()
  }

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
        navigateTo('/login')
      }
    }
  }
})
