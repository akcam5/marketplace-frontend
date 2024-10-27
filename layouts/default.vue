<template>
  <div class="min-h-screen flex flex-col bg-gray-100">
    <nav class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex">
            <NuxtLink to="/" class="flex-shrink-0 flex items-center">
              <img class="h-8 w-auto" src="/logo.png" alt="Marketplace Logo" />
            </NuxtLink>
            <div class="hidden sm:ml-6 sm:flex sm:space-x-8">
              <NuxtLink to="/" class="border-indigo-500 text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Accueil
              </NuxtLink>
            </div>
          </div>

          <!-- Button to toggle the mobile menu -->
          <div class="-mr-2 flex items-center sm:hidden">
            <button @click="mobileMenuOpen = !mobileMenuOpen" class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:text-gray-500">
              <svg class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>

          <div class="hidden sm:ml-6 sm:flex sm:items-center">
            <template v-if="isAuthenticated">
              <NuxtLink to="/profile" class="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">
                Profil
              </NuxtLink>
              <button @click="logout" class="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">
                Se déconnecter
              </button>
            </template>
            <template v-else>
              <NuxtLink to="/login" class="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">
                Se connecter
              </NuxtLink>
              <NuxtLink to="/signup" class="ml-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                S'inscrire
              </NuxtLink>
            </template>
          </div>
        </div>
      </div>

      <!-- Mobile menu -->
      <div v-if="mobileMenuOpen" class="sm:hidden">
        <div class="pt-2 pb-3 space-y-1">
          <NuxtLink to="/" class="border-indigo-500 text-gray-900 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">
            Home
          </NuxtLink>
          <template v-if="isAuthenticated">
            <NuxtLink to="/profile" class="text-gray-500 hover:bg-gray-50 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">
              Profil
            </NuxtLink>
            <button @click="logout" class="text-gray-500 hover:bg-gray-50 hover:text-gray-700 block w-full text-left pl-3 pr-4 py-2 border-l-4 text-base font-medium">
              Se déconnecter
            </button>
          </template>
          <template v-else>
            <NuxtLink to="/login" class="text-gray-500 hover:bg-gray-50 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">
              Se connecter
            </NuxtLink>
            <NuxtLink to="/signup" class="text-gray-500 hover:bg-gray-50 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">
              S'inscrire
            </NuxtLink>
          </template>
        </div>
      </div>
    </nav>

    <main class="flex-grow">
      <slot />
    </main>
    <footer class="bg-white">
      <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 md:flex md:items-center md:justify-between lg:px-8">
        <div class="mt-8 md:mt-0 md:order-1">
          <p class="text-center text-sm text-gray-400">&copy; {{ new Date().getFullYear() }} Marketplace, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>


<script setup>
import { useAuthStore } from '~/store/auth'

const authStore = useAuthStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)

const mobileMenuOpen = ref(false)

const logout = () => {
  authStore.logout()
  navigateTo('/')
}
</script>