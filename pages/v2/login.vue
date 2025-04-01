<template>
  <div class="min-h-screen flex flex-col md:flex-row bg-v2-background">
    <!-- Login Form (Now Full Width) -->
    <div class="flex-1 p-8 md:p-12 flex flex-col justify-center">
      <div class="max-w-md mx-auto w-full">
        <div class="mt-8 md:mt-14">
          <h1 class="text-2xl font-medium text-gray-900 mb-1">Connexion à votre compte</h1>
          <h2 class="text-3xl text-v2-teal font-medium mb-6">Kadeel</h2>
          <p class="text-gray-600 mb-6">Ravi de vous revoir ! Connectez-vous pour continuer vos transactions.</p>

          <form @submit.prevent="handleLogin" class="space-y-6">
            <!-- Email Input -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                id="email"
                type="email"
                v-model="email"
                required
                placeholder="Entrez votre mail..."
                class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal"
              />
            </div>

            <!-- Password Input -->
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
              <div class="relative">
                <input
                  id="password"
                  :type="showPassword ? 'text' : 'password'"
                  v-model="password"
                  required
                  placeholder="●●●●●●"
                  class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal pr-10"
                />
                <button 
                  type="button" 
                  @click="showPassword = !showPassword"
                  class="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path v-if="showPassword" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7A9.97 9.97 0 014.02 8.971m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Remember Me and Forgot Password -->
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  v-model="rememberMe"
                  class="h-4 w-4 text-v2-teal focus:ring-v2-teal border-gray-300 rounded"
                />
                <label for="remember-me" class="ml-2 block text-sm text-gray-700">
                  Se souvenir de moi
                </label>
              </div>
              <div>
                <NuxtLink 
                  :to="'/forgot-password' + (email ? `?email=${encodeURIComponent(email)}` : '')" 
                  class="text-sm font-medium text-v2-teal hover:text-v2-teal-dark"
                >
                  Mot de passe oublié ?
                </NuxtLink>
              </div>
            </div>

            <!-- Login Button -->
            <div>
              <button
                type="submit"
                class="w-full flex justify-center py-3 px-4 border border-v2-teal rounded-[10px] text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-v2-teal relative"
                :disabled="authStore.isLoading"
                style="background: white; transition: background-color 0.2s;"
              >
                <span v-if="authStore.isLoading">Connexion en cours...</span>
                <span v-else>Connexion</span>
              </button>
            </div>

            <!-- Error Message -->
            <div v-if="authStore.error" class="mt-4 text-center text-red-600">
              {{ authStore.error }}
            </div>
          </form>

          <!-- Sign Up Link -->
          <div class="mt-8 text-center">
            <p class="text-sm text-gray-600">
              Nouveau sur Kashall ?
              <NuxtLink to="/v2/signup" class="font-medium text-v2-teal hover:text-v2-teal-dark">
                Créer un compte
              </NuxtLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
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
const rememberMe = ref(false)
const showPassword = ref(false)

const handleLogin = async () => {
  try {
    await authStore.login({ email: email.value, password: password.value })
    if (rememberMe.value) {
      localStorage.setItem('rememberedEmail', email.value)
    } else {
      localStorage.removeItem('rememberedEmail')
    }
    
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
  }
}

// Check for remembered email
if (process.client) {
  const rememberedEmail = localStorage.getItem('rememberedEmail')
  if (rememberedEmail) {
    email.value = rememberedEmail
    rememberMe.value = true
  }
}
</script>

<style scoped>
/* Add any component-specific styles here */
</style>
