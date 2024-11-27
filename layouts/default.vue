<template>
  <div class="relative min-h-screen flex flex-col bg-gray-50">
    <!-- Dark overlay for mobile menu -->
    <div v-show="mobileMenuOpen" class="fixed inset-0 bg-black opacity-50 z-30 transition-opacity" @click="closeMobileMenu">
    </div>

    <!-- Sidebar for mobile menu -->
    <div
      :class="['fixed inset-y-0 left-0 z-40 w-64 bg-white transform transition-transform', mobileMenuOpen ? 'translate-x-0' : '-translate-x-full']">
      <div class="flex justify-between items-center p-4 border-b border-gray-200">
        <img class="h-8 w-auto" src="/logo.svg" alt="Katchall Logo" />
        <button @click="closeMobileMenu" class="text-gray-700 hover:text-gray-900 focus:outline-none">
          <X class="h-6 w-6" />
        </button>
      </div>
      <div class="pt-2 pb-3 space-y-1">
        <NuxtLink to="/" class="block pl-3 pr-4 py-2 text-base font-medium border-l-4"
          :class="[$route.path === '/' ? 'border-indigo-500 text-indigo-700 bg-indigo-50' : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300']"
          @click="closeMobileMenu">
          Accueil
        </NuxtLink>
        <!-- Mobile Chat link with notification badge -->
        <div v-if="isAuthenticated" class="relative">
          <button 
            class="block w-full pl-3 pr-4 py-2 text-base font-medium border-l-4 text-left"
            :class="[$route.path === '/chat' ? 'border-indigo-500 text-indigo-700 bg-indigo-50' : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300']"
            @click="navigateToChat"
          >
            <div class="flex items-center">
              <MessageSquare class="w-4 h-4 mr-2" />
              Chat
              <span 
                v-if="unreadCount > 0"
                class="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-0.5 min-w-[1.25rem] text-center"
              >
                {{ unreadCount }}
              </span>
            </div>
          </button>
        </div>
        <template v-if="isAuthenticated">
          <NuxtLink to="/profile" class="block pl-3 pr-4 py-2 text-base font-medium border-l-4"
            :class="[$route.path === '/profile' ? 'border-indigo-500 text-indigo-700 bg-indigo-50' : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300']"
            @click="closeMobileMenu">
            <div class="flex items-center">
              <User class="w-4 h-4 mr-2" />
              Profil
            </div>
          </NuxtLink>
          <button @click="logout"
            class="block w-full text-left pl-3 pr-4 py-2 text-base font-medium border-l-4 border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300">
            <div class="flex items-center">
              <LogOut class="w-4 h-4 mr-2" />
              Se déconnecter
            </div>
          </button>
        </template>
        <template v-else>
          <NuxtLink to="/login"
            class="block pl-3 pr-4 py-2 text-base font-medium border-l-4 border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300"
            @click="closeMobileMenu">
            Se connecter
          </NuxtLink>
          <NuxtLink to="/signup"
            class="block pl-3 pr-4 py-2 text-base font-medium border-l-4 border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300"
            @click="closeMobileMenu">
            S'inscrire
          </NuxtLink>
        </template>
      </div>
    </div>

    <!-- Sticky navbar wrapper -->
    <div class="sticky top-0 z-20">
      <!-- Main content with navigation bar -->
      <nav class="bg-white border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <!-- Mobile section (hidden on desktop) -->
            <div class="flex items-center sm:hidden">
              <button @click="toggleMobileMenu"
                class="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                <Menu v-if="!mobileMenuOpen" class="h-6 w-6" />
                <X v-else class="h-6 w-6" />
              </button>
              <NuxtLink to="/" class="flex-shrink-0 flex items-center ml-4">
                <img class="h-8 w-auto" src="/logo.svg" alt="katchall Logo" />
              </NuxtLink>
            </div>

            <!-- Desktop navigation -->
            <div class="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
              <!-- Left side -->
              <div class="flex items-center space-x-8">
                <NuxtLink to="/" class="flex-shrink-0">
                  <img class="h-8 w-auto" src="/logo.svg" alt="Katchall Logo" />
                </NuxtLink>
                <NuxtLink 
                  to="/" 
                  class="inline-flex items-center px-1 pt-1 text-sm font-medium border-b-2 transition-colors"
                  :class="[$route.path === '/' ? 'border-indigo-500 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700']"
                >
                  Accueil
                </NuxtLink>
                <div v-if="isAuthenticated" class="relative">
                  <button 
                    @click="navigateToChat"
                    class="inline-flex items-center px-1 pt-1 text-sm font-medium border-b-2 transition-colors"
                    :class="[$route.path === '/chat' ? 'border-indigo-500 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700']"
                  >
                    <MessageSquare class="w-4 h-4 mr-1.5" />
                    Chat
                    <span 
                      v-if="unreadCount > 0"
                      class="absolute -top-1 -right-4 bg-red-500 text-white text-xs rounded-full px-2 py-0.5 min-w-[1.25rem] text-center"
                    >
                      {{ unreadCount }}
                    </span>
                  </button>
                </div>
              </div>

              <!-- Right side -->
              <div class="flex items-center space-x-4">
                <template v-if="isAuthenticated">
                  <NuxtLink 
                    to="/profile"
                    class="inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors"
                    :class="[$route.path === '/profile' ? 'text-gray-900 bg-gray-100' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50']"
                  >
                    <User class="w-4 h-4 mr-1.5" />
                    Profil
                  </NuxtLink>
                  <button 
                    @click="logout"
                    class="inline-flex items-center px-3 py-2 text-sm font-medium rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <LogOut class="w-4 h-4 mr-1.5" />
                    Se déconnecter
                  </button>
                </template>
                <template v-else>
                  <NuxtLink 
                    to="/login"
                    class="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Se connecter
                  </NuxtLink>
                  <NuxtLink 
                    to="/signup"
                    class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm"
                  >
                    S'inscrire
                  </NuxtLink>
                </template>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>

    <!-- Main content -->
    <main class="flex-grow overflow-hidden bg-gradient-to-r from-red-50 to-indigo-200">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-gray-200">
      <div class="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <p class="text-sm text-gray-500 text-center">&copy; {{ new Date().getFullYear() }} Katchall, Inc. All rights
          reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useChatStore } from '~/store/chat'
import { useAuthStore } from '~/store/auth'
import { MessageSquare, User, LogOut, Menu, X } from 'lucide-vue-next'

const chatStore = useChatStore()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)
const router = useRouter()

const isAuthenticated = computed(() => authStore.isAuthenticated)
const { unreadCount } = storeToRefs(chatStore)

// Set up polling for unread messages if user is authenticated
const pollInterval = ref(null)

onMounted(() => {
  if (isAuthenticated.value) {
    pollInterval.value = setInterval(async () => {
      await chatStore.fetchUnreadCount()
    }, 30000) // Poll every 30 seconds
  }
})

onUnmounted(() => {
  if (pollInterval.value) {
    clearInterval(pollInterval.value)
  }
})

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const logout = async () => {
  await router.push('/')
  authStore.logout()
  closeMobileMenu()
  window.location.reload()
}

const navigateToChat = async () => {
  closeMobileMenu()
  chatStore.resetState()
  await router.push('/chat')
  window.location.reload()
}
</script>

<style scoped>
.transition-transform {
  transition: transform 0.3s ease-in-out;
}

/* Optional: Add a subtle shadow to the sticky navbar */
.sticky {
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}
</style>