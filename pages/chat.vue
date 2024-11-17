<template>
  <div class="flex flex-col h-screen">
    <div class="flex-1 flex">
      <div v-if="isLoadingConversations && conversations.length === 0" class="w-full flex items-center justify-center">
        <div class="text-center">
          <div class="spinner mb-4"></div>
          <p>Conversations en cours de chargement...</p>
        </div>
      </div>
      <template v-else>
        <ChatConversationList />
        <ChatMessages />
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useChatStore } from '~/store/chat'
import { useAuthStore } from '~/store/auth'

const chatStore = useChatStore()
const authStore = useAuthStore()
const router = useRouter()
const { isLoadingConversations, conversations } = storeToRefs(chatStore)

const pollInterval = ref(null)
const isPageInitialized = ref(false)

// Fonction d'initialisation principale
const initializePage = async () => {
  if (isPageInitialized.value) return
  
  // Réinitialiser complètement l'état du chat
  chatStore.resetState()
  
  // Attendre que l'authentification soit prête
  if (!authStore.isAuthenticated) {
    await authStore.fetchUser()
  }
  
  // S'assurer que nous avons bien l'utilisateur
  if (!authStore.user) {
    console.error('User not loaded')
    router.push('/login')
    return
  }

  // Charger les conversations
  await chatStore.fetchConversations()
  await chatStore.fetchUnreadCount()
  
  isPageInitialized.value = true
}

// Initialisation au chargement de la page
onNuxtReady(async () => {
  await initializePage()
  
  // Configurer le polling une fois la page initialisée
  pollInterval.value = setInterval(async () => {
    if (chatStore.currentConversation && authStore.user) {
      await chatStore.checkNewMessages(chatStore.currentConversation._id)
    }
    await chatStore.fetchUnreadCount()
  }, 10000)
})

// Nettoyage lors du démontage
onUnmounted(() => {
  if (pollInterval.value) {
    clearInterval(pollInterval.value)
    pollInterval.value = null
  }
  // Réinitialiser l'état
  chatStore.resetState()
})

// // Middleware de page
// definePageMeta({
//   middleware: ['auth']
// })
</script>

<style scoped>
.spinner {
  border: 4px solid rgba(0, 0, 0, 0.1);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border-left-color: #3b82f6;
  animation: spin 1s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>