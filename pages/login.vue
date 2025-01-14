<template>
    <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-md w-full space-y-8">
            <div>
                <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Connectez-vous à votre compte
                </h2>
            </div>
            <form class="mt-8 space-y-6" @submit.prevent="handleLogin">
                <div class="rounded-md shadow-sm -space-y-px">
                    <div>
                        <label for="email-address" class="sr-only">Adresse email</label>
                        <input id="email-address" name="email" type="email" autocomplete="email" required
                            class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                            placeholder="Adresse email" v-model="email">
                    </div>
                    <div>
                        <label for="password" class="sr-only">Mot de passe</label>
                        <input id="password" name="password" type="password" autocomplete="current-password" required
                            class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                            placeholder="Mot de passe" v-model="password">
                    </div>
                </div>

                <div class="flex items-center justify-end">
                    <NuxtLink :to="'/forgot-password' + (email ? `?email=${encodeURIComponent(email)}` : '')" class="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                        Mot de passe oublié ?
                    </NuxtLink>
                </div>

                <div>
                    <button type="submit"
                        class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        Se connecter
                    </button>
                </div>
            </form>
            <div v-if="authStore.error" class="mt-4 text-center text-red-600">
                {{ authStore.error }}
            </div>

            <div class="mt-4 text-center">
                <p class="text-sm text-gray-600">
                    Vous n'avez pas de compte ?
                    <NuxtLink to="/signup" class="font-medium text-indigo-600 hover:text-indigo-500">
                        Créer un compte
                    </NuxtLink>
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '~/store/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')

const handleLogin = async () => {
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
    }
}
</script>