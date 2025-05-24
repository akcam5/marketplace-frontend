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
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path v-if="showPassword" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7A9.97 9.97 0 714.02 8.971m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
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
                  class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal text-base"
                />
              </div>

              <!-- Terms Agreement -->
              <div class="flex items-start">
                <div class="flex items-center h-5">
                  <input
                    id="terms"
                    type="checkbox"
                    v-model="termsAgreed"
                    required
                    class="h-4 w-4 text-v2-teal focus:ring-v2-teal border-gray-300 rounded"
                  />
                </div>
                <div class="ml-3 text-sm">
                  <label for="terms" class="text-gray-600">
                    En vous inscrivant, vous acceptez nos <a href="#" class="text-v2-teal hover:text-v2-teal-dark">Conditions d'utilisation</a> et notre <a href="#" class="text-v2-teal hover:text-v2-teal-dark">Politique de confidentialité</a>.
                  </label>
                </div>
              </div>

              <!-- Required fields note -->
              <div class="text-sm text-gray-500">
                <span class="text-red-500">*</span> Champs obligatoires
              </div>

              <!-- Signup Button -->
              <div>
                <button
                  type="submit"
                  class="w-full flex justify-center py-3 px-4 border-0 rounded-md text-base font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-v2-teal relative overflow-hidden transition-all duration-200"
                  :class="[
                    isFormValid && !authStore.isLoading 
                      ? 'text-white bg-gradient-to-b from-[#71A1A4] to-[#568991] hover:shadow-lg shadow-md transform -translate-y-[2px] hover:-translate-y-[1px]' 
                      : 'text-gray-400 bg-gradient-to-b from-gray-200 to-gray-300 shadow cursor-not-allowed'
                  ]"
                  :disabled="!isFormValid || authStore.isLoading"
                >
                  <span v-if="authStore.isLoading">Inscription en cours...</span>
                  <span v-else>S'inscrire</span>
                </button>
                
                <!-- Form validation feedback -->
                <div v-if="!isFormValid && (name || email || password || confirmPassword || town || neighborhood)" class="mt-3 text-sm text-amber-600 bg-amber-50 p-2 rounded">
                  Veuillez remplir tous les champs obligatoires correctement et accepter les conditions d'utilisation.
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
const termsAgreed = ref(false)
const showPassword = ref(false)

const isPasswordValid = computed(() => {
  const passwordRegex = /^(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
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
         password.value === confirmPassword.value &&
         termsAgreed.value
})

const handleSignup = async () => {
  if (!isFormValid.value) return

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