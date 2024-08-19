import { useAuthStore } from '~/store/auth'
import { navigateTo } from '#app'

export default defineNuxtRouteMiddleware((to, from) => {
  const authStore = useAuthStore()
  
  if (!authStore.isAuthenticated) {
    console.log('User is not authenticated. Redirecting to login page...')
    return navigateTo('/login')
  }
})