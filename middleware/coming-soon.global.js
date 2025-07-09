export default defineNuxtRouteMiddleware((to) => {
  // Skip the middleware for the coming-soon page to avoid infinite loops
  if (to.path === '/coming-soon') {
    return
  }

  // Skip for API routes or other special routes if needed
  if (to.path.startsWith('/api/') || to.path.includes('favicon')) {
    return
  }

  // Skip if in server-side rendering to avoid redirects
  if (process.server) {
    return
  }

  // Check if user has admin access
  if (process.client && localStorage.getItem('kadeel-admin-access') === 'granted') {
    return // Allow access to all pages if admin mode is active
  }

  // Get the current date and the release date
  const currentDate = new Date()
  const releaseDate = new Date('2025-07-15T00:00:00')

  // If current date is before release date, show coming-soon page
  if (currentDate < releaseDate) {
    // Instead of redirecting, directly replace the current route with coming-soon
    // This avoids changing the URL in the browser and provides a better user experience
    return navigateTo('/coming-soon', { replace: true })
  }
}) 