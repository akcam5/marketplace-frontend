<template>
    <div class="min-h-screen bg-v2-background flex flex-col items-center justify-center p-4">
      <!-- Container -->
      <div class="max-w-md w-full text-center">
        <!-- Error Illustration -->
        <div class="mb-8">
          <svg class="mx-auto h-32 w-32 text-v2-teal" fill="none" stroke="teal" viewBox="0 0 48 48" aria-hidden="true">
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M24 42C33.9411 42 42 33.9411 42 24C42 14.0589 33.9411 6 24 6C14.0589 6 6 14.0589 6 24C6 33.9411 14.0589 42 24 42Z"
            />
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M16 16L32 32M32 16L16 32"
            />
          </svg>
        </div>
  
        <!-- Error Message -->
        <h1 class="text-6xl font-bold text-gray-900 mb-2">404</h1>
        <h2 class="text-3xl font-semibold text-gray-700 mb-4">Page non trouvée</h2>
        <p class="text-gray-500 mb-8">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>
  
        <!-- Action Buttons -->
        <div class="space-y-4">
          <NuxtLink 
            to="/" 
            style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
            class="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded text-white hover:shadow-md hover:translate-y-[-2px] focus:outline-none transition-all duration-200">
            <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Retour à l'accueil
          </NuxtLink>
  
          <!-- space between buttons -->
          <div class="h-4"></div>

          <button 
            @click="goBack"
            class="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-v2-teal transition-colors duration-200">
            <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Page précédente
          </button>
        </div>
      </div>
  
      <!-- Optional: Visual Elements -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div class="absolute inset-0 bg-gradient-to-b from-v2-teal/10 to-transparent opacity-50"></div>
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-v2-teal/10 rounded-full opacity-50"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-v2-teal/10 rounded-full opacity-50"></div>
      </div>
    </div>
  </template>
  
  <script setup>
  definePageMeta({
    layout: 'custom' // Keeping the custom layout as requested
  })
  
  const goBack = () => {
    if (window.history.length > 2) {
      window.history.back()
    } else {
      navigateTo('/')
    }
  }

  useHead({
    title: 'Page non trouvée - Kadeel',
    meta: [
      { name: 'description', content: 'Page non trouvée sur Kadeel' }
    ]
  })
  </script>
  
  <style scoped>
  /* Optional: Add some animation for the background elements */
  @keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
    100% { transform: translateY(0px); }
  }
  
  .bg-v2-teal\/10 {
    animation: float 6s ease-in-out infinite;
  }
  
  /* Stagger the animations */
  .bg-v2-teal\/10:nth-child(2) {
    animation-delay: -2s;
  }
  .bg-v2-teal\/10:nth-child(3) {
    animation-delay: -4s;
  }
  </style>