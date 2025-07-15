import { nextTick } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  if (process.client) {
    // Wait for the app to be mounted before setting up scroll behavior
    nuxtApp.hook('app:mounted', () => {
      // Get the router instance
      const router = useRouter()
      
      // Function to scroll to top immediately
      const scrollToTop = () => {
        window.scrollTo(0, 0)
        
        // Also ensure document element and body are scrolled to top
        if (document.documentElement) {
          document.documentElement.scrollTop = 0
        }
        if (document.body) {
          document.body.scrollTop = 0
        }
      }
      
      // Reset scroll position before each navigation
      router.beforeEach((to, from) => {
        // Only reset scroll if the path is actually changing
        if (to.path !== from.path) {
          scrollToTop()
        }
      })
      
      // Also reset after navigation completes (as backup)
      router.afterEach((to, from) => {
        if (to.path !== from.path) {
          // Use nextTick to ensure DOM is updated
          nextTick(() => {
            scrollToTop()
          })
        }
      })
    })
  }
}) 