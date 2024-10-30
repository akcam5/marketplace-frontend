<template>
  <div class="relative min-h-screen flex flex-col bg-gray-50">
    <!-- Dark overlay for mobile menu -->
    <div 
      v-show="mobileMenuOpen" 
      class="fixed inset-0 bg-black opacity-50 z-30 transition-opacity"
      @click="closeMobileMenu"
    ></div>

    <!-- Sidebar for mobile menu -->
    <div 
      :class="['fixed inset-y-0 left-0 z-40 w-64 bg-white transform transition-transform', mobileMenuOpen ? 'translate-x-0' : '-translate-x-full']"
    >
      <div class="flex justify-between items-center p-4 border-b border-gray-200">
        <img class="h-8 w-auto" src="/logo.png" alt="Marketplace Logo" />
        <button 
          @click="closeMobileMenu"
          class="text-gray-700 hover:text-gray-900 focus:outline-none"
        >
          <X class="h-6 w-6" />
        </button>
      </div>
      <div class="pt-2 pb-3 space-y-1">
        <NuxtLink
          to="/"
          class="block pl-3 pr-4 py-2 text-base font-medium border-l-4"
          :class="[$route.path === '/' ? 'border-indigo-500 text-indigo-700 bg-indigo-50' : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300']"
          @click="closeMobileMenu"
        >
          Accueil
        </NuxtLink>
        <!-- Mobile Chat link only shown when authenticated -->
        <NuxtLink
          v-if="isAuthenticated"
          to="/chat"
          class="block pl-3 pr-4 py-2 text-base font-medium border-l-4"
          :class="[$route.path === '/chat' ? 'border-indigo-500 text-indigo-700 bg-indigo-50' : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300']"
          @click="closeMobileMenu"
        >
          Chat
        </NuxtLink>
        <template v-if="isAuthenticated">
          <NuxtLink
            to="/profile"
            class="block pl-3 pr-4 py-2 text-base font-medium border-l-4"
            :class="[$route.path === '/profile' ? 'border-indigo-500 text-indigo-700 bg-indigo-50' : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300']"
            @click="closeMobileMenu"
          >
            Profil
          </NuxtLink>
          <button
            @click="logout"
            class="block w-full text-left pl-3 pr-4 py-2 text-base font-medium border-l-4 border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300"
          >
            Se déconnecter
          </button>
        </template>
        <template v-else>
          <NuxtLink
            to="/login"
            class="block pl-3 pr-4 py-2 text-base font-medium border-l-4 border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300"
            @click="closeMobileMenu"
          >
            Se connecter
          </NuxtLink>
          <NuxtLink
            to="/signup"
            class="block pl-3 pr-4 py-2 text-base font-medium border-l-4 border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300"
            @click="closeMobileMenu"
          >
            S'inscrire
          </NuxtLink>
        </template>
      </div>
    </div>

    <!-- Main content with navigation bar -->
    <nav class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <!-- Toggle and Logo for Mobile -->
          <div class="flex items-center sm:hidden">
            <button 
              @click="toggleMobileMenu"
              class="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
            >
              <Menu v-if="!mobileMenuOpen" class="h-6 w-6" />
              <X v-else class="h-6 w-6" />
            </button>
            <NuxtLink to="/" class="flex-shrink-0 flex items-center ml-4">
              <img class="h-8 w-auto" src="/logo.png" alt="Marketplace Logo" />
            </NuxtLink>
          </div>

          <!-- Desktop Left section -->
          <div class="hidden sm:flex">
            <NuxtLink to="/" class="flex-shrink-0 flex items-center">
              <img class="h-8 w-auto" src="/logo.png" alt="Marketplace Logo" />
            </NuxtLink>
            <div class="hidden sm:ml-6 sm:flex sm:space-x-4">
              <NuxtLink 
                to="/" 
                class="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 border-b-2"
                :class="[$route.path === '/' ? 'border-indigo-500' : 'border-transparent hover:border-gray-300']"
              >
                Accueil
              </NuxtLink>
              <NuxtLink 
                v-if="isAuthenticated"
                to="/chat" 
                class="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 border-b-2"
                :class="[$route.path === '/chat' ? 'border-indigo-500' : 'border-transparent hover:border-gray-300']"
              >
                <MessageSquare class="w-4 h-4 mr-1" />
                Chat
              </NuxtLink>
            </div>
          </div>

          <!-- Right section -->
          <div class="flex items-center">
            <!-- Desktop menu -->
            <div class="hidden sm:flex sm:items-center sm:space-x-2">
              <template v-if="isAuthenticated">
                <NuxtLink 
                  to="/profile"
                  class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  :class="[$route.path === '/profile' ? 'border-b-2 border-indigo-500 text-gray-900' : '']"
                >
                  <div class="flex items-center space-x-1">
                    <User class="w-4 h-4" />
                    <span>Profil</span>
                  </div>
                </NuxtLink>
                <button 
                  @click="logout"
                  class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  <div class="flex items-center space-x-1">
                    <LogOut class="w-4 h-4" />
                    <span>Se déconnecter</span>
                  </div>
                </button>
              </template>
              <template v-else>
                <NuxtLink
                  to="/login"
                  class="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Se connecter
                </NuxtLink>
                <NuxtLink
                  to="/signup"
                  class="ml-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm"
                >
                  S'inscrire
                </NuxtLink>
              </template>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <main class="flex-grow">
      <slot />
    </main>

    <footer class="bg-white border-t border-gray-200">
      <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <p class="text-sm text-gray-500 text-center">&copy; {{ new Date().getFullYear() }} Marketplace, Inc. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '~/store/auth'
import { useRoute } from 'vue-router'
import { MessageSquare, User, LogOut, Menu, X } from 'lucide-vue-next'

const route = useRoute()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const isAuthenticated = computed(() => authStore.isAuthenticated)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const logout = () => {
  authStore.logout()
  closeMobileMenu()
  navigateTo('/')
}
</script>

<style scoped>
.transition-transform {
  transition: transform 0.3s ease-in-out;
}
</style>
