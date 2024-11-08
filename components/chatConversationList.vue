<template>
    <div class="w-full md:w-1/3 border-r border-gray-200 h-full overflow-y-auto">
        <div v-if="conversations.length === 0" class="p-4 text-center text-gray-500">
            No conversations yet
        </div>
        <div v-for="conv in conversations" :key="conv._id" @click="selectConversation(conv)"
            class="p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50"
            :class="{ 'bg-gray-100': currentConversation?._id === conv._id }">
            <div class="flex items-start justify-between">
                <div>
                    <div class="flex items-center">
                        <h3 class="font-semibold">
                            {{ getOtherParticipant(conv).username }}
                        </h3>
                        <span v-if="conv.unreadCount > 0"
                            class="ml-2 px-2 py-1 text-xs bg-blue-500 text-white rounded-full">
                            {{ conv.unreadCount }}
                        </span>
                    </div>
                    <p class="text-sm text-gray-500">{{ conv.listing.title }}</p>
                    <p class="text-sm text-gray-500">Price: ${{ conv.listing.price }}</p>
                </div>
                <img v-if="conv.listing.images?.[0]" :src="conv.listing.images[0]"
                    class="w-16 h-16 object-cover rounded" alt="Listing image" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useChatStore } from '~/store/chat'
import { useAuthStore } from '~/store/auth'

const { conversations, currentConversation } = storeToRefs(useChatStore())
const { setCurrentConversation } = useChatStore()
const authStore = useAuthStore()

const getOtherParticipant = (conversation) => {
    return conversation.participants.find(p => p._id !== authStore.user._id)
}

const selectConversation = (conversation) => {
    setCurrentConversation(conversation)
}
</script>