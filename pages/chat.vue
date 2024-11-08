<template>
  <div class="flex flex-col h-screen">
    <div class="flex-1 flex">
      <div v-if="isLoading" class="w-full flex items-center justify-center">
        <div class="text-center">
          <div class="spinner mb-4"></div>
          <p>Loading conversations...</p>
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
import { storeToRefs } from 'pinia'
import { useChatStore } from '~/store/chat'
import { onNuxtReady, useAsyncData } from '#app'

const chatStore = useChatStore()
const { isLoading } = storeToRefs(chatStore)

// Fetch conversations and unread count on Nuxt ready
onNuxtReady(async () => {
  await useAsyncData('initialConversations', () => chatStore.fetchConversations())
  await useAsyncData('unreadCount', () => chatStore.fetchUnreadCount())
})

// Set up polling for new messages and unread count
const pollInterval = ref(null)

onNuxtReady(() => {
  pollInterval.value = setInterval(async () => {
    if (chatStore.currentConversation) {
      await chatStore.fetchMessages(chatStore.currentConversation._id)
    }
    await chatStore.fetchUnreadCount()
  }, 10000) // Poll every 10 seconds
})

onUnmounted(() => {
  if (pollInterval.value) {
    clearInterval(pollInterval.value)
  }
})

definePageMeta({
  middleware: ['auth']
})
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
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
