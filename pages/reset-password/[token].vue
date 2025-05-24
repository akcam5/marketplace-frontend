<template>
    <div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-md w-full space-y-8">
            <div>
                <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Définir un nouveau mot de passe
                </h2>
                <p class="mt-2 text-center text-sm text-gray-600">
                    Veuillez entrer votre nouveau mot de passe
                </p>
            </div>
            <form class="mt-8 space-y-6" @submit.prevent="handleResetPassword">
                <div class="rounded-md shadow-sm -space-y-px">
                    <div class="relative">
                        <label for="password" class="sr-only">Nouveau mot de passe</label>
                        <input id="password" name="password" :type="showPassword ? 'text' : 'password'" required
                            class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-2 focus:ring-v2-teal focus:border-v2-teal focus:z-10 sm:text-sm"
                            placeholder="Nouveau mot de passe" v-model="password"
                            :disabled="isLoading">
                        <button type="button" @click="showPassword = !showPassword"
                            class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-v2-teal transition-colors"
                            tabindex="-1">
                            <svg v-if="showPassword" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                            </svg>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </button>
                    </div>
                    <div class="relative">
                        <label for="confirmPassword" class="sr-only">Confirmer le mot de passe</label>
                        <input id="confirmPassword" name="confirmPassword" :type="showConfirmPassword ? 'text' : 'password'" required
                            class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-2 focus:ring-v2-teal focus:border-v2-teal focus:z-10 sm:text-sm"
                            placeholder="Confirmer le mot de passe" v-model="confirmPassword"
                            :disabled="isLoading">
                        <button type="button" @click="showConfirmPassword = !showConfirmPassword"
                            class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-v2-teal transition-colors"
                            tabindex="-1">
                            <svg v-if="showConfirmPassword" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                            </svg>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div>
                    <button type="submit"
                        style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
                        class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded text-white hover:shadow-md hover:translate-y-[-2px] focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                        :disabled="isLoading || !isPasswordValid">
                        <span v-if="isLoading" class="absolute left-0 inset-y-0 flex items-center pl-3">
                            <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        </span>
                        {{ isLoading ? 'Modification en cours...' : 'Modifier le mot de passe' }}
                    </button>
                </div>
            </form>

            <div v-if="error" class="mt-4 text-center text-red-600">
                {{ error }}
            </div>
            <div v-if="success" class="mt-4 text-center text-v2-success">
                {{ success }}
                <div class="mt-2">
                    <NuxtLink to="/login" class="font-medium text-v2-teal hover:text-v2-primary transition-colors">
                        Retourner à la page de connexion
                    </NuxtLink>
                </div>
            </div>

            <!-- Password requirements -->
            <div class="mt-4 bg-[#DDCDBA33] p-4 rounded-lg">
                <h3 class="text-sm font-medium text-gray-700 mb-2">Le mot de passe doit contenir :</h3>
                <ul class="space-y-1 text-sm text-gray-600">
                    <li class="flex items-center" :class="{ 'text-v2-success': hasMinLength }">
                        <span class="mr-2">{{ hasMinLength ? '✓' : '○' }}</span>
                        Au moins 8 caractères
                    </li>
                    <li class="flex items-center" :class="{ 'text-v2-success': hasUpperCase }">
                        <span class="mr-2">{{ hasUpperCase ? '✓' : '○' }}</span>
                        Une lettre majuscule
                    </li>
                    <li class="flex items-center" :class="{ 'text-v2-success': hasLowerCase }">
                        <span class="mr-2">{{ hasLowerCase ? '✓' : '○' }}</span>
                        Une lettre minuscule
                    </li>
                    <li class="flex items-center" :class="{ 'text-v2-success': hasNumber }">
                        <span class="mr-2">{{ hasNumber ? '✓' : '○' }}</span>
                        Un chiffre
                    </li>
                    <li class="flex items-center" :class="{ 'text-v2-success': passwordsMatch }">
                        <span class="mr-2">{{ passwordsMatch ? '✓' : '○' }}</span>
                        Les mots de passe correspondent
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '~/store/auth'
import { useRoute, useRouter } from 'vue-router'

definePageMeta({
  layout: 'v2'
})

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const success = ref('')
const isLoading = ref(false)
const token = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)

// Password validation computed properties
const hasMinLength = computed(() => password.value.length >= 8)
const hasUpperCase = computed(() => /[A-Z]/.test(password.value))
const hasLowerCase = computed(() => /[a-z]/.test(password.value))
const hasNumber = computed(() => /[0-9]/.test(password.value))
const passwordsMatch = computed(() => password.value === confirmPassword.value && password.value !== '')

const isPasswordValid = computed(() => 
    hasMinLength.value && 
    hasUpperCase.value && 
    hasLowerCase.value && 
    hasNumber.value && 
    passwordsMatch.value
)

onMounted(() => {
    // Get token from URL
    token.value = route.params.token
    if (!token.value) {
        error.value = 'Token de réinitialisation invalide.'
        return
    }
})

const handleResetPassword = async () => {
    if (isLoading.value || !isPasswordValid.value) return

    try {
        isLoading.value = true
        error.value = ''
        success.value = ''

        await authStore.resetPassword(token.value, password.value)

        success.value = 'Votre mot de passe a été modifié avec succès.'
        password.value = ''
        confirmPassword.value = ''

        // Redirect to login after 3 seconds
        setTimeout(() => {
            router.push('/login')
        }, 3000)
    } catch (err) {
        error.value = err.response?.data?.message || 'Une erreur est survenue. Veuillez réessayer.'
        console.error('Password reset failed', err)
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