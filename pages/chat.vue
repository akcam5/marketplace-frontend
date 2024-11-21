<template>
  <!-- Adjusted height to account for sticky navbar -->
  <div class="h-[calc(100vh-4rem-3.5rem)] flex flex-col bg-gray-50">
    <div class="flex-1 flex overflow-hidden">
      <!-- Loading State -->
      <div v-if="isLoadingConversations && conversations.length === 0" 
           class="w-full flex items-center justify-center">
        <div class="text-center">
          <div class="spinner mb-4"></div>
          <p>Chargement des conversations...</p>
        </div>
      </div>

      <!-- Main Chat Interface -->
      <div v-else class="flex w-full h-full relative">
        <!-- Conversation List - Adjusted for sticky navbar -->
        <div 
          :class="{
            'fixed top-16 inset-x-0 bottom-14 z-10 bg-white': isMobile, // Adjusted to work with sticky nav
            'hidden': isMobile && !showConversationList,
            'w-full md:w-1/3 md:relative': true
          }"
        >
          <ChatConversationList @conversation-selected="handleConversationSelect" />
        </div>

        <!-- Messages Area - Adjusted for sticky navbar -->
        <div 
          :class="{
            'fixed top-16 inset-x-0 bottom-14 z-10 bg-white': isMobile, // Adjusted to work with sticky nav
            'hidden': isMobile && showConversationList,
            'w-full md:w-2/3 md:relative': true
          }"
        >
          <!-- Mobile Back Button Header -->
          <div 
            v-if="isMobile && currentConversation" 
            class="md:hidden flex items-center gap-2 p-4 bg-white border-b border-gray-200"
          >
            <button 
              @click="showConversationList = true"
              class="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
              <span class="font-medium">Messages</span>
            </button>
          </div>
          <ChatMessages />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useChatStore } from '~/store/chat'
import { useAuthStore } from '~/store/auth'

const chatStore = useChatStore()
const authStore = useAuthStore()
const router = useRouter()

const { isLoadingConversations, conversations, currentConversation } = storeToRefs(chatStore)
const showConversationList = ref(true)
const isMobile = ref(false)

const pollInterval = ref(null)
const isPageInitialized = ref(false)

// Handle mobile view
const checkMobile = () => {
  isMobile.value = window.innerWidth < 768
}

// Handle conversation selection on mobile
const handleConversationSelect = () => {
  if (isMobile.value) {
    showConversationList.value = false
  }
}

// Initialize page
const initializePage = async () => {
  if (isPageInitialized.value) return
  
  chatStore.resetState()
  
  if (!authStore.isAuthenticated) {
    await authStore.fetchUser()
  }
  
  if (!authStore.user) {
    console.error('User not loaded')
    router.push('/login')
    return
  }

  await chatStore.fetchConversations()
  await chatStore.fetchUnreadCount()
  
  isPageInitialized.value = true
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
  if (pollInterval.value) {
    clearInterval(pollInterval.value)
    pollInterval.value = null
  }
  chatStore.resetState()
})

// Initialize on page load
onNuxtReady(async () => {
  await initializePage()
  
  pollInterval.value = setInterval(async () => {
    if (chatStore.currentConversation && authStore.user) {
      await chatStore.checkNewMessages(chatStore.currentConversation._id)
    }
    await chatStore.fetchUnreadCount()
  }, 10000)
})
</script>

<style scoped>
.spinner {
  @apply border-4 border-gray-200 rounded-full w-10 h-10;
  border-top-color: #3b82f6;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>