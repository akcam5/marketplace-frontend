<template>
  <div class="min-h-screen flex justify-center items-center p-4 md:p-6">
    <div class="w-full max-w-6xl flex flex-col md:flex-row">
      <!-- Signup Form Side -->
      <div class="flex-1 overflow-hidden rounded-l-xl order-1 md:order-1">
        <div class="p-6 md:p-8 pt-4 md:pt-6">
          <div class="max-w-md mx-auto my-0">
            <h1 class="text-2xl font-medium text-gray-900 mb-2">Créer un compte</h1>
            <h2 class="text-3xl text-v2-teal font-medium mb-4">Kadeel</h2>
            <p class="text-gray-600 text-base mb-5">Rejoignez notre communauté pour acheter et vendre des produits uniques.</p>

            <form @submit.prevent="handleSignup" class="space-y-4">
              <!-- Name Input -->
              <div>
                <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Nom complet <span class="text-red-500">*</span></label>
                <input
                  id="name"
                  type="text"
                  v-model="name"
                  required
                  placeholder="Votre nom complet"
                  class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal text-base"
                />
              </div>

              <!-- Email Input -->
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Adresse email <span class="text-red-500">*</span></label>
                <input
                  id="email"
                  type="email"
                  v-model="email"
                  required
                  placeholder="exemple@email.com"
                  class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal text-base"
                />
                <div v-if="email && !isEmailValid" class="mt-1 text-sm text-red-500">
                  Veuillez entrer une adresse email valide
                </div>
              </div>

              <!-- Password Input -->
              <div>
                <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Mot de passe <span class="text-red-500">*</span></label>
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
                <p class="mt-1 text-sm text-gray-500">
                  Au moins 8 caractères, un chiffre et un caractère spécial
                </p>
                <div v-if="password && !isPasswordValid" class="mt-1 text-sm text-red-500">
                  Le mot de passe ne respecte pas les critères de sécurité
                </div>
              </div>

              <!-- Password Confirmation Input -->
              <div>
                <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-1">Confirmer le mot de passe <span class="text-red-500">*</span></label>
                <div class="relative">
                  <input
                    id="confirmPassword"
                    :type="showPassword ? 'text' : 'password'"
                    v-model="confirmPassword"
                    required
                    placeholder="●●●●●●"
                    class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal pr-10 text-base"
                  />
                </div>
                <div v-if="password && confirmPassword && password !== confirmPassword" 
                  class="mt-1 text-sm text-red-500">
                  Les mots de passe ne correspondent pas
                </div>
              </div>

              <!-- Town Input -->
              <div>
                <label for="town" class="block text-sm font-medium text-gray-700 mb-1">Ville <span class="text-red-500">*</span></label>
                <input
                  id="town"
                  type="text"
                  v-model="town"
                  required
                  placeholder="Votre ville"
                  class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal text-base"
                />
              </div>

              <!-- Neighborhood Input -->
              <div>
                <label for="neighborhood" class="block text-sm font-medium text-gray-700 mb-1">Quartier <span class="text-red-500">*</span></label>
                <input
                  id="neighborhood"
                  type="text"
                  v-model="neighborhood"
                  required
                  placeholder="Votre quartier"
                  class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal text-base"
                />
              </div>

              <!-- Phone Number Input -->
              <div>
                <label for="phoneNumber" class="block text-sm font-medium text-gray-700 mb-1">Numéro de téléphone</label>
                <input
                  id="phoneNumber"
                  type="tel"
                  v-model="phoneNumber"
                  placeholder="Votre numéro de téléphone"
                  pattern="[0-9\s\-\(\)\+]*"
                  @input="validatePhoneInput"
                  class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal text-base"
                />
              </div>

              <!-- Required fields note -->
              <div class="text-sm text-gray-500">
                <span class="text-red-500">*</span> Champs obligatoires
              </div>

              <!-- Signup Button -->
              <div>
                <button
                  type="submit"
                  class="w-full flex justify-center items-center py-3 px-4 border-0 rounded-md text-base font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-v2-teal relative overflow-hidden transition-all duration-200"
                  :class="[
                    isFormValid
                      ? 'text-white bg-gradient-to-b from-[#71A1A4] to-[#568991] hover:shadow-lg shadow-md transform -translate-y-[2px] hover:-translate-y-[1px]' 
                      : 'text-gray-400 bg-gradient-to-b from-gray-200 to-gray-300 shadow cursor-not-allowed',
                    (authStore.isLoading || isSubmitting) ? 'pointer-events-none' : ''
                  ]"
                  :disabled="!isFormValid || authStore.isLoading || isSubmitting"
                >
                  <!-- Spinning circle for loading states -->
                  <svg v-if="authStore.isLoading || isSubmitting" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  
                  <span v-if="authStore.isLoading">Inscription en cours...</span>
                  <span v-else-if="isSubmitting">Veuillez patienter...</span>
                  <span v-else>S'inscrire</span>
                </button>
                
                <!-- Form validation feedback -->
                <div v-if="!isFormValid && (name || email || password || confirmPassword || town || neighborhood)" class="mt-3 text-sm text-amber-600 bg-amber-50 p-2 rounded">
                  Veuillez remplir tous les champs obligatoires correctement.
                </div>
              </div>

              <!-- Error Message -->
              <div v-if="authStore.error" class="mt-4 text-center text-red-600 text-sm">
                {{ authStore.error }}
              </div>
            </form>

            <!-- Login Link -->
            <div class="mt-4 text-center">
              <p class="text-sm text-gray-600">
                Vous avez déjà un compte ?
                <NuxtLink to="/login" class="font-medium text-v2-teal hover:text-v2-teal-dark">
                  Se connecter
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

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const town = ref('')
const neighborhood = ref('')
const phoneNumber = ref('')
const showPassword = ref(false)
const isSubmitting = ref(false)

const isPasswordValid = computed(() => {
  const passwordRegex = /^(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d\W]{8,}$/
  return passwordRegex.test(password.value)
})

const isEmailValid = computed(() => {
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
  return emailRegex.test(email.value)
})

const isFormValid = computed(() => {
  return name.value && 
         email.value && 
         isEmailValid.value && 
         password.value && 
         confirmPassword.value && 
         town.value && 
         neighborhood.value && 
         isPasswordValid.value && 
         password.value === confirmPassword.value
})

const handleSignup = async () => {
  if (!isFormValid.value || isSubmitting.value) return

  isSubmitting.value = true

  try {
    await authStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
      town: town.value,
      neighborhood: neighborhood.value,
      phoneNumber: phoneNumber.value
    })
    
    router.push('/')
  } catch (error) {
    console.error('Signup failed', error)
    // Error message will be handled by the store and displayed in the UI
  } finally {
    // Keep button disabled for 5 seconds to prevent spam
    setTimeout(() => {
      isSubmitting.value = false
    }, 5000)
  }
}

const validatePhoneInput = (event) => {
  // Only allow digits, spaces, hyphens, parentheses, and plus sign
  const allowedChars = /[0-9\s\-\(\)\+]/
  const value = event.target.value
  const filteredValue = value.split('').filter(char => allowedChars.test(char)).join('')
  
  if (filteredValue !== value) {
    phoneNumber.value = filteredValue
    event.target.value = filteredValue
  }
}

useHead({
  title: 'Inscription - Kadeel',
  meta: [
    { name: 'description', content: 'Inscrivez-vous sur Kadeel' }
  ]
})
</script>

<style scoped>
/* Add any component-specific styles here */
</style> 