<template>
  <div class="flex flex-col h-full chat-messages-container">
    <!-- Empty State -->
    <div 
      v-if="!currentConversation" 
      class="h-full flex flex-col items-center justify-center p-4 text-center"
    >
      <div class="mb-4 rounded-full p-4">
        <svg class="w-10 h-10 text-v2-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">Pas de conversation sélectionnée</h3>
      <p class="text-sm text-gray-500">Sélectionnez une conversation pour commencer à discuter</p>
    </div>

    <!-- Conversation View -->
    <template v-else>
      <!-- Chat Header -->
      <div class="border-b border-gray-200 px-4 py-3 flex-shrink-0">
        <div class="flex items-center gap-3">
          <!-- Clickable User Avatar -->
          <NuxtLink 
            v-if="otherParticipant?._id"
            :to="`/seller/${otherParticipant._id}`"
            class="flex-shrink-0"
          >
            <UserAvatar 
              :user="otherParticipant" 
              size="md"
            />
          </NuxtLink>
          <UserAvatar 
            v-else
            :user="otherParticipant" 
            size="md"
          />
          
          <div class="flex-1 min-w-0">
            <!-- Clickable User Name -->
            <NuxtLink 
              v-if="otherParticipant?._id"
              :to="`/seller/${otherParticipant._id}`"
              class="font-medium text-gray-900 hover:text-v2-teal transition-colors truncate block"
            >
              {{ otherParticipant?.name || 'Utilisateur inconnu' }}
            </NuxtLink>
            <h3 v-else class="font-medium text-gray-900 truncate">
              {{ otherParticipant?.name || 'Utilisateur inconnu' }}
            </h3>
            
            <!-- Clickable listing info -->
            <NuxtLink 
              v-if="currentConversation.listing?._id"
              :to="`/listings/${currentConversation.listing._id}`"
              class="text-sm text-gray-500 hover:text-v2-teal transition-colors truncate block"
            >
              {{ currentConversation.listing?.title || 'Annonce introuvable' }} - 
              {{ formatPrice(currentConversation.listing?.price || 0) }} FG
            </NuxtLink>
            <p v-else class="text-sm text-gray-500 truncate">
              Annonce introuvable
            </p>
          </div>
          
          <!-- Action buttons -->
          <div class="flex items-center gap-2">
            <!-- Listing Status Badge -->
            <div 
              v-if="currentConversation.listing?.state && currentConversation.listing.state !== 'active'"
              class="px-2 py-1 rounded-full text-sm font-medium"
              :class="{
                'bg-yellow-100 text-yellow-800': currentConversation.listing.state === 'onhold',
                'bg-red-100 text-red-800': currentConversation.listing.state === 'sold'
              }"
            >
              {{ currentConversation.listing.state === 'onhold' ? 'En attente' : 'Vendu' }}
            </div>
            
            <!-- View Listing Button -->
            <NuxtLink 
              v-if="currentConversation.listing?._id"
              :to="`/listings/${currentConversation.listing._id}`"
              class="p-2 rounded-full hover:bg-gray-100 transition-colors group/listing relative"
            >
              <svg class="w-5 h-5 text-gray-500 group-hover/listing:text-v2-teal transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              
              <!-- Tooltip -->
              <div class="absolute right-0 -bottom-8 hidden group-hover/listing:block">
                <div class="bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                  Voir l'annonce
                </div>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Messages Container -->
      <div 
        ref="messagesContainer"
        class="flex-1 overflow-y-auto p-4 space-y-4 messages-scroll-area"
        @scroll="handleScroll"
      >
        <!-- Load More Messages -->
        <div v-if="hasMoreMessages" class="text-center mb-2">
          <button
            @click="loadMoreMessages"
            class="px-4 py-2 text-sm text-v2-teal hover:text-v2-primary transition-colors"
            :class="{ 'opacity-50 cursor-not-allowed': isLoadingMessages }"
            :disabled="isLoadingMessages"
          >
            <span v-if="isLoadingMessages" class="flex items-center justify-center gap-2">
              <div class="spinner-sm"></div>
              Chargement...
            </span>
            <span v-else>Charger les messages précédents</span>
          </button>
        </div>

        <!-- Messages -->
        <template v-for="(message, index) in messages" :key="message._id">
          <!-- Date Separator -->
          <div 
            v-if="shouldShowDate(message, messages[index - 1])"
            class="flex justify-center my-6"
          >
            <span class="px-3 py-1 text-xs text-gray-500 rounded-full">
              {{ formatDateSeparator(message.createdAt) }}
            </span>
          </div>

          <!-- Message Bubble -->
          <div
            class="flex gap-2"
            :class="{ 
              'justify-end': isOwnMessage(message),
              'justify-start': !isOwnMessage(message)
            }"
          >
            <!-- Sender Avatar (only for received messages) -->
            <NuxtLink 
              v-if="!isOwnMessage(message) && message.sender?._id" 
              :to="`/seller/${message.sender._id}`"
              class="flex-shrink-0"
            >
              <UserAvatar 
                :user="message.sender"
                size="sm"
              />
            </NuxtLink>
            <UserAvatar 
              v-else-if="!isOwnMessage(message)"
              :user="message.sender"
              size="sm"
            />

            <!-- Message Content -->
            <div
              class="message-bubble rounded-2xl px-4 py-2 shadow-sm"
              :class="[
                isOwnMessage(message)
                  ? 'message-own bg-v2-teal text-white rounded-br-none'
                  : 'message-received bg-white text-gray-900 rounded-bl-none'
              ]"
            >
              <p class="whitespace-pre-wrap break-words text-sm">{{ message.content }}</p>
              <div 
                class="text-xs mt-1"
                :class="[
                  isOwnMessage(message)
                    ? 'text-blue-100'
                    : 'text-gray-500'
                ]"
              >
                {{ formatMessageTime(message.createdAt) }}
              </div>
            </div>
          </div>
        </template>
      </div>

      <!-- Message Input -->
      <div class="p-4 border-t border-gray-200 flex-shrink-0">
        <form @submit.prevent="sendMessage" class="flex gap-2">
          <div class="flex-1 relative">
            <input
              v-model="newMessage"
              type="text"
              placeholder="Entrez votre message..."
              class="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-v2-teal focus:border-transparent disabled:bg-gray-50 disabled:cursor-not-allowed"
              :disabled="isSendingMessage"
              @keydown.enter.prevent="sendMessage"
            />
            <div 
              v-if="isSendingMessage"
              class="absolute right-4 top-1/2 transform -translate-y-1/2"
            >
              <div class="spinner-sm"></div>
            </div>
          </div>
          <button
            type="submit"
            style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
            class="px-6 py-2 text-white rounded-full hover:shadow-md hover:translate-y-[-2px] focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            :disabled="!newMessage.trim() || isSendingMessage"
          >
            <span class="sr-only">Envoyer le message</span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { storeToRefs } from 'pinia'
import { useChatStore } from '~/store/chat'
import { useAuthStore } from '~/store/auth'
import UserAvatar from '~/components/UserAvatar.vue'

const chatStore = useChatStore()
const authStore = useAuthStore()

const {
  messages,
  currentConversation,
  isLoadingMessages,
  hasMoreMessages,
  isSendingMessage
} = storeToRefs(chatStore)

const messagesContainer = ref(null)
const newMessage = ref('')
const autoScrollEnabled = ref(true)
const currentUserId = ref(null)

// Computed
const otherParticipant = computed(() => {
  if (!authStore.user || !currentConversation.value?.participants) return {}
  return currentConversation.value.participants.find(
    p => p._id !== authStore.user._id
  ) || {}
})

// Helper Functions
const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price)
}

const isOwnMessage = (message) => {
  return currentUserId.value && message.sender?._id === currentUserId.value
}

const formatMessageTime = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })
}

const formatDateSeparator = (date) => {
  if (!date) return ''
  const messageDate = new Date(date)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (messageDate.toDateString() === today.toDateString()) return 'Aujourd\'hui'
  if (messageDate.toDateString() === yesterday.toDateString()) return 'Hier'
  
  return messageDate.toLocaleDateString('fr-FR', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  })
}

const shouldShowDate = (currentMessage, previousMessage) => {
  if (!previousMessage) return true
  
  const currentDate = new Date(currentMessage.createdAt).toDateString()
  const previousDate = new Date(previousMessage.createdAt).toDateString()
  
  return currentDate !== previousDate
}

// Actions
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

// Watchers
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

watch(() => authStore.user, (newUser) => {
  if (newUser) {
    currentUserId.value = newUser._id
  }
}, { immediate: true })

// Initialization
onNuxtReady(async () => {
  if (authStore.user) {
    currentUserId.value = authStore.user._id
  }
  
  if (messagesContainer.value && currentConversation.value) {
    await chatStore.fetchMessages(currentConversation.value._id)
    await scrollToBottom()
  }
})
</script>

<style scoped>
.spinner-sm {
  width: 1rem;
  height: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 9999px;
  border-top-color: #71A1A4; /* v2 teal color */
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Message bubbles */
.message-bubble {
  max-width: 75%;
  transition: max-width 0.2s ease-in-out;
}

@media (min-width: 768px) {
  .message-bubble {
    max-width: 60%;
  }
}

@media (max-width: 767px) {
  .message-bubble {
    max-width: 85%;
  }
  
  /* Target the chat-messages-container to take full parent height minus back button */
  .chat-messages-container {
    /* 
    Take full height of parent div minus back button header
    Back button header is approximately 4rem (padding + content + border)
    */
    height: calc(100% - 4rem);
    max-height: calc(100% - 4rem);
  }
  
  .messages-scroll-area {
    /* Ensure messages area can scroll properly within the container */
    flex: 1;
    overflow-y: auto;
  }
}

/* Custom scrollbar */
.overflow-y-auto {
  scrollbar-width: thin;
  scrollbar-color: #CBD5E1 transparent;
}

.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: transparent;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background-color: #CBD5E1;
  border-radius: 3px;
}

/* Message animations */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.message-enter-active {
  animation: slideIn 0.3s ease-out;
}

/* Smooth tooltip transition */
.group-hover\/listing\:block {
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>