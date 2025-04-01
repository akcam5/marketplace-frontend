<template>
  <div class="flex flex-col md:flex-row bg-v2-background">
    <!-- Forgot Password Form -->
    <div class="flex-1 p-8 md:p-12 flex flex-col justify-center">
      <div class="max-w-md mx-auto w-full">
        <div class="mt-8 md:mt-14">
          <h1 class="text-2xl font-medium text-gray-900 mb-1">Réinitialiser votre mot de passe</h1>
          <h2 class="text-3xl text-v2-teal font-medium mb-6">Kadeel</h2>
          <p class="text-gray-600 mb-6">Entrez votre email pour recevoir un lien de réinitialisation</p>

          <form @submit.prevent="handleForgotPassword" class="space-y-6">
            <!-- Email Input -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Adresse email</label>
              <input
                id="email"
                type="email"
                v-model="email"
                required
                placeholder="Entrez votre mail..."
                class="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-v2-teal focus:border-v2-teal"
                :disabled="isLoading || cooldownTime > 0"
              />
            </div>

            <!-- Submit Button -->
            <div>
              <button
                type="submit"
                class="w-full flex justify-center py-3 px-4 border-0 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-v2-teal relative overflow-hidden transition-all duration-200"
                :class="[
                  isLoading || cooldownTime > 0
                    ? 'text-gray-400 bg-gradient-to-b from-gray-200 to-gray-300 shadow cursor-not-allowed'
                    : 'text-white bg-gradient-to-b from-[#71A1A4] to-[#568991] hover:shadow-lg shadow-md transform -translate-y-[2px] hover:-translate-y-[1px]'
                ]"
                :disabled="isLoading || cooldownTime > 0"
              >
                <span v-if="isLoading">Envoi en cours...</span>
                <span v-else-if="cooldownTime > 0">Réessayer dans {{ cooldownTime }} secondes</span>
                <span v-else>Envoyer le lien de réinitialisation</span>
              </button>
            </div>

            <!-- Message Feedback -->
            <div v-if="error" class="mt-4 text-center text-red-600 bg-red-50 p-3 rounded">
              {{ error }}
            </div>
            <div v-if="success" class="mt-4 text-center text-green-600 bg-green-50 p-3 rounded">
              {{ success }}
            </div>
          </form>

          <!-- Login Link -->
          <div class="mt-8 text-center">
            <p class="text-sm text-gray-600">
              Retourner à la
              <NuxtLink to="/v2/login" class="font-medium text-v2-teal hover:text-v2-teal-dark">
                page de connexion
              </NuxtLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '~/store/auth'
import { useRoute } from 'vue-router'

// Define that this page should use the v2 layout
definePageMeta({
  layout: 'v2'
})

const route = useRoute()
const authStore = useAuthStore()
const email = ref('')
const error = ref('')
const success = ref('')
const isLoading = ref(false)
const cooldownTime = ref(0)
const cooldownInterval = ref(null)

onMounted(() => {
  const emailFromUrl = route.query.email
  if (emailFromUrl) {
    email.value = decodeURIComponent(emailFromUrl.toString())
  }
})

const startCooldown = () => {
  cooldownTime.value = 60
  cooldownInterval.value = setInterval(() => {
    cooldownTime.value--
    if (cooldownTime.value <= 0) {
      clearInterval(cooldownInterval.value)
    }
  }, 1000)
}

const handleForgotPassword = async () => {
  if (isLoading.value || cooldownTime.value > 0) return

  try {
    isLoading.value = true
    error.value = ''
    success.value = ''
    await authStore.forgotPassword(email.value)
    success.value = 'Un email de réinitialisation a été envoyé à votre adresse email.'
    startCooldown()
  } catch (err) {
    error.value = 'Une erreur est survenue. Veuillez réessayer.'
    console.error('Password reset request failed', err)
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
/* Add any component-specific styles here */
</style> 