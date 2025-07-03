export default defineNuxtRouteMiddleware((to) => {
  // Skip the middleware for the coming-soon page to avoid infinite redirects
  if (to.path === '/coming-soon') {
    return
  }

  // Skip for API routes or other special routes if needed
  if (to.path.startsWith('/api/') || to.path.includes('favicon')) {
    return
  }

  // Get the current date and the release date
  const currentDate = new Date()
  const releaseDate = new Date('2025-07-15T00:00:00')

  // If current date is before release date, redirect to coming-soon page
  if (currentDate < releaseDate) {
    return navigateTo('/coming-soon', { redirectCode: 302 })
  }
}) 