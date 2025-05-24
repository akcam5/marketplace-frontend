<template>
  <!-- Adjusted height to account for sticky navbar -->
  <div class="md:h-[calc(100vh-4rem-3.5rem)] h-auto flex flex-col">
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
        <!-- Conversation List -->
        <div 
          :class="{
            'md:fixed md:top-16 md:inset-x-0 md:bottom-14 md:z-10': isMobile, 
            'hidden': isMobile && !showConversationList,
            'w-full md:w-1/3 md:relative': true
          }"
        >
          <ChatConversationList @conversation-selected="handleConversationSelect" />
        </div>

        <!-- Messages Area -->
        <div 
          :class="{
            'md:fixed md:top-16 md:inset-x-0 md:bottom-14 md:z-10': isMobile,
            'hidden': isMobile && showConversationList,
            'w-full md:w-2/3 md:relative': true
          }"
        >
          <!-- Mobile Back Button Header -->
          <div 
            v-if="isMobile && currentConversation" 
            class="md:hidden flex items-center gap-2 p-4 border-b border-gray-200"
          >
            <button 
              @click="showConversationList = true"
              class="flex items-center gap-2 text-gray-600 hover:text-v2-primary"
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
import { ref, onMounted, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useChatStore } from '~/store/chat'
import { useAuthStore } from '~/store/auth'

definePageMeta({
  layout: 'v2'
})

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
  
  // On mobile, show conversation list by default, unless there's an active conversation
  if (isMobile.value && currentConversation.value) {
    showConversationList.value = false
  } else if (!isMobile.value) {
    showConversationList.value = true
  }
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

useHead({
  title: 'Chat - Kadeel',
  meta: [
    { name: 'description', content: 'Chat avec un vendeur ou un acheteur sur Kadeel' }
  ]
})
</script>

<style scoped>
.spinner {
  @apply border-4 border-gray-200 rounded-full w-10 h-10;
  border-top-color: #71A1A4; /* Changed to v2 teal color */
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@media (max-width: 767px) {
  .flex-1.flex.overflow-hidden {
    min-height: calc(100vh - 8rem); /* Account for header and footer */
    overflow: visible;
  }
}
</style>