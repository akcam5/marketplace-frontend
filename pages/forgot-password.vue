<template>
    <div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-md w-full space-y-8">
            <div>
                <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Réinitialiser votre mot de passe
                </h2>
                <p class="mt-2 text-center text-sm text-gray-600">
                    Entrez votre email pour recevoir un lien de réinitialisation
                </p>
            </div>
            <form class="mt-8 space-y-6" @submit.prevent="handleForgotPassword">
                <div class="rounded-md shadow-sm">
                    <div>
                        <label for="email-address" class="sr-only">Adresse email</label>
                        <input id="email-address" name="email" type="email" autocomplete="email" required
                            class="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-v2-teal focus:border-v2-teal focus:z-10 sm:text-sm"
                            placeholder="Adresse email" v-model="email" :disabled="isLoading || cooldownTime > 0">
                    </div>
                </div>

                <div>
                    <button type="submit"
                        style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
                        class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded text-white hover:shadow-md hover:translate-y-[-2px] focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                        :disabled="isLoading || cooldownTime > 0">
                        <span v-if="isLoading" class="absolute left-0 inset-y-0 flex items-center pl-3">
                            <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        </span>
                        <span v-if="cooldownTime > 0">
                            Réessayer dans {{ cooldownTime }} secondes
                        </span>
                        <span v-else>
                            {{ isLoading ? 'Envoi en cours...' : 'Envoyer le lien de réinitialisation' }}
                        </span>
                    </button>
                </div>
            </form>
            <div v-if="error" class="mt-4 text-center text-red-600">
                {{ error }}
            </div>
            <div v-if="success" class="mt-4 text-center text-v2-success">
                {{ success }}
            </div>

            <div class="mt-4 text-center">
                <p class="text-sm text-gray-600">
                    Retourner à la
                    <NuxtLink to="/login" class="font-medium text-v2-teal hover:text-v2-primary">
                        page de connexion
                    </NuxtLink>
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '~/store/auth'
import { useRoute } from 'vue-router'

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

useHead({
  title: 'Réinitialiser votre mot de passe - Kadeel',
  meta: [
    { name: 'description', content: 'Réinitialisez votre mot de passe sur Kadeel' }
  ]
})
</script> 