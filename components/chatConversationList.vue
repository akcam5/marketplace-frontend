<template>
    <div class="w-full md:w-1/3 border-r border-gray-200 h-full overflow-y-auto bg-white">
      <!-- État de chargement -->
      <div v-if="isLoadingConversations && conversations.length === 0" class="p-4 text-center text-gray-500">
        <div class="spinner mb-2"></div>
        Conversations en cours de chargement...
      </div>
      
      <!-- Aucune conversation -->
      <div v-else-if="conversations.length === 0" class="p-4 text-center text-gray-500">
        <div class="mb-2">
          <svg class="w-12 h-12 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <p class="text-sm">Pas de conversation pour le moment</p>
        <p class="text-xs mt-1 text-gray-400">Veuillez visiter une annonce pour commencer à chatter</p>
      </div>
  
      <!-- Liste des conversations -->
      <div v-else>
        <div
          v-for="conv in conversations"
          :key="conv._id"
          @click="selectConversation(conv)"
          class="p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
          :class="{ 'bg-blue-50': currentConversation?._id === conv._id }"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1 min-w-0"> <!-- min-w-0 pour permettre la troncature -->
              <div class="flex items-center gap-2">
                <h3 class="font-medium text-gray-900 truncate">
                  {{ getOtherParticipant(conv)?.name || 'Unknown User' }}
                </h3>
                <span
                  v-if="conv.unreadCount > 0"
                  class="px-2 py-0.5 text-xs bg-blue-500 text-white rounded-full"
                >
                  {{ conv.unreadCount }}
                </span>
              </div>
              
              <div class="mt-1">
                <p class="text-sm text-gray-700 truncate font-medium">
                  {{ conv.listing?.title || 'Annonce introuvable' }}
                </p>
                <p class="text-sm text-gray-500">
                  {{ formatPrice(conv.listing?.price || 0) }} FG
                </p>
              </div>
  
              <div class="mt-2 text-xs text-gray-500">
                Dernière activité: {{ formatLastActivity(conv.lastMessage) }}
              </div>
            </div>
  
            <div class="flex-shrink-0">
              <img
                v-if="conv.listing?.images?.[0]"
                :src="conv.listing.images[0]"
                :alt="conv.listing.title"
                class="w-16 h-16 object-cover rounded-lg border border-gray-200"
              />
              <div
                v-else
                class="w-16 h-16 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center"
              >
                <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { storeToRefs } from 'pinia'
  import { useChatStore } from '~/store/chat'
  import { useAuthStore } from '~/store/auth'
  
  const chatStore = useChatStore()
  const authStore = useAuthStore()
  
  const { 
    conversations, 
    currentConversation,
    isLoadingConversations 
  } = storeToRefs(chatStore)
  
  const { setCurrentConversation } = chatStore
  
  const getOtherParticipant = (conversation) => {
    if (!authStore.user || !conversation?.participants) return {}
    return conversation.participants.find(p => p._id !== authStore.user._id) || {}
  }
  
  const selectConversation = async (conversation) => {
    if (authStore.user) {
      setCurrentConversation(conversation)
    }
  }
  
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price)
  }
  
  const formatLastActivity = (date) => {
    if (!date) return 'No messages yet'
    
    const now = new Date()
    const messageDate = new Date(date)
    const diffTime = Math.abs(now - messageDate)
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60))
    const diffMinutes = Math.floor(diffTime / (1000 * 60))
  
    if (diffMinutes < 1) return 'Maintenant'
    if (diffMinutes < 60) return `Il y a ${diffMinutes} minutes`
    if (diffHours < 24) return `Il y a ${diffHours}h`
    if (diffDays === 1) return 'Hier'
    if (diffDays < 7) return `Il y a ${diffDays} jours`
    
    return messageDate.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }
  </script>
  
  <style scoped>
  .spinner {
    border: 2px solid rgba(59, 130, 246, 0.1);
    border-radius: 50%;
    border-top: 2px solid #3b82f6;
    width: 20px;
    height: 20px;
    animation: spin 1s linear infinite;
    margin: 0 auto;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  </style>