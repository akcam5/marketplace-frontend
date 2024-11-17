<template>
    <div class="flex-1 flex flex-col h-full">
      <div class="flex-1 overflow-y-auto p-4" ref="messagesContainer" @scroll="handleScroll">
        <div v-if="!currentConversation" class="h-full flex items-center justify-center text-gray-500">
          Sélecionnez une conversation pour commencer à discuter
        </div>
        <template v-else>
          <div v-if="isLoadingMessages && messages.length === 0" class="text-center mb-4">
            <div class="spinner"></div>
          </div>
          <template v-else>
            <div v-if="hasMoreMessages" class="text-center mb-4">
              <button
                @click="loadMoreMessages"
                class="text-blue-500 hover:underline transition-colors"
                :disabled="isLoadingMessages"
              >
                {{ isLoadingMessages ? 'Loading...' : 'Load more messages' }}
              </button>
            </div>
            <div
              v-for="message in messages"
              :key="message._id"
              class="mb-4 flex"
              :class="{ 'justify-end': isOwnMessage(message) }"
            >
              <div
                class="max-w-[70%] rounded-lg px-4 py-2 shadow-sm"
                :class="[
                  isOwnMessage(message)
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-900 border border-gray-100'
                ]"
              >
                <!-- <div class="text-sm mb-1 font-medium">
                  {{ isOwnMessage(message) ? 'You' : message.sender?.name || 'Unknown' }}
                </div> -->
                <div class="break-words">{{ message.content }}</div>
                <div class="text-xs mt-1 opacity-75">
                  {{ formatDate(message.createdAt) }}
                </div>
              </div>
            </div>
          </template>
        </template>
      </div>
      <div v-if="currentConversation" class="p-4 border-t border-gray-200 bg-white">
        <form @submit.prevent="sendMessage" class="flex gap-2">
          <input
            v-model="newMessage"
            type="text"
            placeholder="Type your message..."
            class="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:border-blue-500 disabled:bg-gray-50"
            :disabled="isSendingMessage"
            @keydown.enter.prevent="sendMessage"
          />
          <button
            type="submit"
            class="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:hover:bg-blue-500 transition-colors"
            :disabled="!newMessage.trim() || isSendingMessage"
          >
            {{ isSendingMessage ? 'Sending...' : 'Send' }}
          </button>
        </form>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, watch, nextTick } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useChatStore } from '~/store/chat'
  import { useAuthStore } from '~/store/auth'
  
  const chatStore = useChatStore()
  const authStore = useAuthStore()
  const { messages, currentConversation, isLoadingMessages, hasMoreMessages, isSendingMessage } = storeToRefs(chatStore)
  
  const messagesContainer = ref(null)
  const newMessage = ref('')
  const autoScrollEnabled = ref(true)
  let currentUserId = ref(null)
  
  // Initialisation au chargement de la page
  onNuxtReady(async () => {
    if (authStore.user) {
      currentUserId.value = authStore.user._id
    }
    
    if (messagesContainer.value && currentConversation.value) {
      await chatStore.fetchMessages(currentConversation.value._id)
      await scrollToBottom()
    }
  })
  
  const isOwnMessage = (message) => {
    return currentUserId.value && message.sender?._id === currentUserId.value
  }
  
  const formatDate = (date) => {
    if (!date) return ''
    
    const messageDate = new Date(date)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    
    if (messageDate.toDateString() === today.toDateString()) {
      return messageDate.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit'
      })
    }
    
    if (messageDate.toDateString() === yesterday.toDateString()) {
      return `Hier ${messageDate.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit'
      })}`
    }
    
    return messageDate.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  const sendMessage = async () => {
    if (!newMessage.value.trim() || isSendingMessage.value) return
    
    try {
      await chatStore.sendMessage(currentConversation.value._id, newMessage.value)
      newMessage.value = ''
      autoScrollEnabled.value = true
      await scrollToBottom()
    } catch (err) {
      // Error is handled in store
    }
  }
  
  const loadMoreMessages = async () => {
    if (currentConversation.value && !isLoadingMessages.value) {
      const scrollHeight = messagesContainer.value.scrollHeight
      await chatStore.fetchMessages(currentConversation.value._id, chatStore.currentPage + 1)
      
      await nextTick()
      const newScrollHeight = messagesContainer.value.scrollHeight
      messagesContainer.value.scrollTop = newScrollHeight - scrollHeight
    }
  }
  
  const scrollToBottom = async () => {
    await nextTick()
    if (messagesContainer.value && autoScrollEnabled.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  }
  
  const handleScroll = () => {
    if (!messagesContainer.value) return
    
    const { scrollTop, scrollHeight, clientHeight } = messagesContainer.value
    const scrolledToBottom = scrollHeight - scrollTop - clientHeight < 50
    autoScrollEnabled.value = scrolledToBottom
  }
  
  watch(currentConversation, async (newConv) => {
    if (newConv) {
      autoScrollEnabled.value = true
      await chatStore.fetchMessages(newConv._id)
      await scrollToBottom()
    }
  })
  
  watch(messages, async () => {
    if (autoScrollEnabled.value) {
      await scrollToBottom()
    }
  })
  
  // Watch pour les changements d'utilisateur
  watch(() => authStore.user, (newUser) => {
    if (newUser) {
      currentUserId.value = newUser._id
    }
  }, { immediate: true })
  </script>
  
  <style scoped>
  .spinner {
    border: 3px solid rgba(59, 130, 246, 0.1);
    border-radius: 50%;
    border-top: 3px solid #3b82f6;
    width: 24px;
    height: 24px;
    animation: spin 1s linear infinite;
    margin: 0 auto;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  </style>