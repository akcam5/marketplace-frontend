import { nextTick } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  if (process.client) {
    // Wait for the app to be mounted before setting up scroll behavior
    nuxtApp.hook('app:mounted', () => {
      // Get the router instance
      const router = useRouter()
      
      // Add navigation hook to reset scroll position
      router.afterEach((to, from) => {
        // Only reset scroll if the path has changed
        if (to.path !== from.path) {
          // Use nextTick to ensure the DOM has updated before scrolling
          nextTick(() => {
            window.scrollTo({
              top: 0,
              left: 0,
              behavior: 'auto' // Using 'auto' for immediate scrolling
            })
          })
        }
      })
    })
  }
}) 