<template>
    <div class="min-h-screen flex justify-center items-center p-4 md:p-6">
      <div class="w-full max-w-6xl flex flex-col md:flex-row">
        <!-- Login Form Side -->
        <div class="flex-1 overflow-hidden rounded-l-xl order-1 md:order-1">
          <div class="p-6 md:p-8 pt-4 md:pt-6">
            <div class="max-w-md mx-auto my-0">
              <h1 class="text-2xl font-medium text-gray-900 mb-2">Connexion à votre compte</h1>
              <h2 class="text-3xl text-v2-teal font-medium mb-4">Kadeel</h2>
              <p class="text-gray-600 text-base mb-6">Ravi de vous revoir ! Connectez-vous pour continuer vos transactions.</p>
  
              <form @submit.prevent="handleLogin" class="space-y-5">
                <!-- Email Input -->
                <div>
                  <label for="email" class="block text-base font-medium text-gray-700 mb-2">Email</label>
                  <input
                    id="email"
                    type="email"
                    v-model="email"
                    required
                    placeholder="Entrez votre mail..."
                    class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal text-base"
                  />
                  <div v-if="email && !isEmailValid" class="mt-1 text-sm text-red-500">
                    Veuillez entrer une adresse email valide
                  </div>
                </div>
  
                <!-- Password Input -->
                <div>
                  <label for="password" class="block text-base font-medium text-gray-700 mb-2">Mot de passe</label>
                  <div class="relative">
                    <input
                      id="password"
                      :type="showPassword ? 'text' : 'password'"
                      v-model="password"
                      required
                      placeholder="●●●●●●"
                      class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal pr-10 text-base"
                    />
                    <button 
                      type="button" 
                      @click="showPassword = !showPassword"
                      class="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      <!-- Eye slash icon (when password is visible) -->
                      <svg v-if="showPassword" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3l18 18" />
                      </svg>
                      <!-- Eye icon (when password is hidden) -->
                      <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </div>
                </div>

                <!-- Forgot Password -->
                <div class="flex justify-end">
                  <NuxtLink 
                    :to="'/forgot-password' + (email ? `?email=${encodeURIComponent(email)}` : '')" 
                    class="text-sm font-medium text-v2-teal hover:text-v2-teal-dark"
                  >
                    Mot de passe oublié ?
                  </NuxtLink>
                </div>
  
                <!-- Login Button -->
                <div>
                  <button
                    type="submit"
                    class="w-full flex justify-center items-center py-3 px-4 border-0 rounded-md text-base font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-v2-teal relative overflow-hidden transition-all duration-200"
                    :class="[
                      isLoginFormValid
                        ? 'text-white bg-gradient-to-b from-[#71A1A4] to-[#568991] hover:shadow-lg shadow-md transform -translate-y-[2px] hover:-translate-y-[1px]'
                        : 'text-gray-400 bg-gradient-to-b from-gray-200 to-gray-300 shadow cursor-not-allowed',
                      (authStore.isLoading || isSubmitting) ? 'pointer-events-none' : ''
                    ]"
                    :disabled="!isLoginFormValid || isSubmitting || authStore.isLoading"
                  >
                    <!-- Spinning circle for loading states -->
                    <svg v-if="authStore.isLoading || isSubmitting" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    
                    <span v-if="authStore.isLoading">Connexion en cours...</span>
                    <span v-else-if="isSubmitting">Veuillez patienter...</span>
                    <span v-else>Se connecter</span>
                  </button>
                </div>
  
                <!-- Error Message -->
                <div v-if="authStore.error" class="mt-4 text-center text-red-600 text-sm">
                  {{ authStore.error }}
                </div>
              </form>
  
              <!-- Sign Up Link -->
              <div class="mt-6 text-center">
                <p class="text-sm text-gray-600">
                  Nouveau sur Kadeel ?
                  <NuxtLink to="/signup" class="font-medium text-v2-teal hover:text-v2-teal-dark">
                    Créer un compte
                  </NuxtLink>
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Testimony Section -->
        <div class="block md:hidden w-full max-w-sm mx-auto h-[350px] order-2 mt-6 px-4">
          <TestimonyCarouselMobile />
        </div>
        <div class="hidden md:block w-[340px] h-[600px] order-2">
          <TestimonyCarousel />
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue'
  import { useAuthStore } from '~/store/auth'
  import { useRouter } from 'vue-router'
  
  // Define that this page should use the v2 layout
  definePageMeta({
    layout: 'v2'
  })
  
  const authStore = useAuthStore()
  const router = useRouter()
  
  const email = ref('')
  const password = ref('')
  const showPassword = ref(false)
  const isSubmitting = ref(false)
  
  const isFormValid = computed(() => {
    return email.value.trim() && password.value.trim()
  })
  
  const isEmailValid = computed(() => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
    return emailRegex.test(email.value)
  })
  
  const isLoginFormValid = computed(() => {
    return email.value.trim() && 
           password.value.trim() && 
           isEmailValid.value
  })
  
  const handleLogin = async () => {
    if (isSubmitting.value) return
    
    isSubmitting.value = true
    
    try {
      await authStore.login({ email: email.value, password: password.value })
      
      const redirectAfterLogin = localStorage.getItem('redirectAfterLogin')
      if (redirectAfterLogin) {
        localStorage.removeItem('redirectAfterLogin')
        router.push(redirectAfterLogin)
      } else {
        router.push('/')
      }
    } catch (error) {
      console.error('Login failed', error)
      // Error message will be handled by the store and displayed in the UI
    } finally {
      // Keep button disabled for 5 seconds to prevent spam
      setTimeout(() => {
        isSubmitting.value = false
      }, 5000)
    }
  }

  useHead({
    title: 'Connexion - Kadeel',
    meta: [
      { name: 'description', content: 'Connectez-vous à votre compte Kadeel' }
    ]
  })
  </script>
  
  <style scoped>
  /* Add any component-specific styles here */
  </style>
  