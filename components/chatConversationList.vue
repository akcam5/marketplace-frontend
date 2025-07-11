<template>
  <div class="flex flex-col h-full">
    <!-- Header -->
    <div class="p-4 border-b border-gray-200 flex items-center justify-between flex-shrink-0">
      <div class="flex items-center gap-3">
        <!-- Back Arrow for Mobile -->
        <button 
          @click="goBackToHome"
          class="md:hidden p-1 -ml-1 rounded-full hover:bg-gray-100 transition-colors"
        >
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <h2 class="text-lg font-semibold text-gray-900">Messages</h2>
      </div>
      
      <span 
        v-if="conversations.length > 0"
        class="text-sm text-gray-500"
      >
        {{ conversations.length }} conversation{{ conversations.length > 1 ? 's' : '' }}
      </span>
    </div>

    <!-- Loading State -->
    <div 
      v-if="isLoadingConversations && conversations.length === 0" 
      class="flex-1 flex items-center justify-center p-4"
    >
      <div class="text-center">
        <div class="spinner mb-3"></div>
        <p class="text-sm text-gray-500">Chargement des conversations...</p>
      </div>
    </div>

    <!-- Empty State -->
    <div 
      v-else-if="conversations.length === 0" 
      class="flex-1 flex flex-col items-center justify-center p-4 text-center"
    >
      <div class="mb-3 rounded-full p-3">
        <svg class="w-8 h-8 text-v2-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </div>
      <h3 class="text-gray-900 font-medium mb-1">Pas encore de conversations</h3>
      <p class="text-sm text-gray-500 mb-4">Veuillez visiter une annonce pour parler aux vendeurs</p>
      <NuxtLink 
        to="/listings" 
        class="text-sm text-v2-teal hover:text-v2-primary font-medium"
      >
        Visitez les annonces
      </NuxtLink>
    </div>

    <!-- Conversations List -->
    <div v-else class="flex-1 overflow-y-auto">
      <div 
        v-for="conv in conversations"
        :key="conv._id"
        class="group relative"
      >
        <div 
          class="p-4 hover:bg-v2-teal/10 transition-colors border-b border-gray-100 cursor-pointer"
          :class="{'bg-v2-teal/20': isMobile && currentConversation && currentConversation._id === conv._id}"
          @click="$emit('conversation-selected'); selectConversation(conv)"
        >
          <!-- User Info -->
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-3">
              <UserAvatar 
                :user="getOtherParticipant(conv)" 
                size="md"
              />
              
              <div class="flex-1 min-w-0">
                <h3 class="font-medium text-gray-900 truncate">
                  {{ getOtherParticipant(conv)?.name || 'Unknown User' }}
                </h3>
                <p class="text-xs text-gray-500">
                  {{ formatLastActivity(conv.lastMessage) }}
                </p>
              </div>
            </div>

            <div 
              v-if="conv.unreadCount > 0"
              class="px-2 py-1 bg-v2-teal/20 text-v2-teal rounded-full text-xs font-medium"
            >
              {{ conv.unreadCount }}
            </div>
          </div>

          <!-- Listing Preview with Compact Link -->
          <div class="flex items-start gap-3">
            <!-- Listing Preview (Non-clickable) -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2">
                <span 
                  v-if="conv.listing?.state && conv.listing.state !== 'active'"
                  class="px-1.5 py-0.5 text-xs rounded-full shrink-0"
                  :class="{
                    'bg-yellow-100 text-yellow-800': conv.listing.state === 'onhold',
                    'bg-red-100 text-red-800': conv.listing.state === 'sold'
                  }"
                >
                  {{ conv.listing.state === 'onhold' ? 'En attente' : 'Vendu' }}
                </span>
                <h4 class="font-medium text-sm text-gray-900 truncate">
                  {{ conv.listing?.title || 'Annonce introuvable' }}
                </h4>
              </div>
              <p class="text-sm font-medium text-gray-900 mt-1">
                {{ formatPrice(conv.listing?.price || 0) }} FG
              </p>
            </div>

            <!-- Listing Link (Compact) -->
            <NuxtLink 
              :to="`/listings/${conv.listing?._id}`"
              class="flex-shrink-0 group/link relative"
              @click.stop
            >
              <!-- Image with Hover Overlay -->
              <div class="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 relative">
                <img
                  v-if="conv.listing?.images?.[0]"
                  :src="conv.listing.images[0]"
                  :alt="conv.listing.title"
                  class="w-full h-full object-cover"
                />
                <div
                  v-else
                  class="w-full h-full bg-gray-100 flex items-center justify-center"
                >
                  <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                
                <!-- Hover Overlay -->
                <div class="absolute inset-0 bg-black/0 group-hover/link:bg-black/20 transition-colors flex items-center justify-center">
                  <svg 
                    class="w-5 h-5 text-white opacity-0 group-hover/link:opacity-100 transform scale-75 group-hover/link:scale-100 transition-all"
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
              </div>

              <!-- Tooltip -->
              <div class="absolute right-0 -top-8 hidden group-hover/link:block">
                <div class="bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                  Voir l'annonce
                </div>
              </div>
            </NuxtLink>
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
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price)
}

const goBackToHome = async () => {
  await navigateTo('/', { external: true })
}

const formatLastActivity = (date) => {
  if (!date) return 'Pas encore de messages'
  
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
  
  return messageDate.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<style scoped>
.spinner {
  @apply border-4 border-gray-200 rounded-full w-8 h-8;
  border-top-color: #71A1A4; /* v2 teal color */
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Custom scrollbar for webkit browsers */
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

/* Smooth tooltip transition */
.group-hover\/link\:block {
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