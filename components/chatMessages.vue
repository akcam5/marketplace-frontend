<template>
    <div class="flex-1 flex flex-col h-full">
        <div class="flex-1 overflow-y-auto p-4" ref="messagesContainer">
            <div v-if="!currentConversation" class="h-full flex items-center justify-center text-gray-500">
                Select a conversation to start chatting
            </div>
            <template v-else>
                <div v-if="hasMoreMessages" class="text-center mb-4">
                    <button @click="loadMoreMessages" class="text-blue-500 hover:underline" :disabled="isLoading">
                        Load more messages
                    </button>
                </div>
                <div v-for="message in messages" :key="message._id" class="mb-4 flex"
                    :class="{ 'justify-end': isOwnMessage(message) }">
                    <div class="max-w-[70%] rounded-lg px-4 py-2" :class="[
                        isOwnMessage(message)
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-900'
                    ]">
                        <div class="text-sm mb-1">
                            {{ message.sender.username }}
                        </div>
                        <div>{{ message.content }}</div>
                        <div class="text-xs mt-1 opacity-75">
                            {{ formatDate(message.createdAt) }}
                        </div>
                    </div>
                </div>
            </template>
        </div>
        <div v-if="currentConversation" class="p-4 border-t border-gray-200">
            <form @submit.prevent="sendMessage" class="flex gap-2">
                <input v-model="newMessage" type="text" placeholder="Type your message..."
                    class="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:border-blue-500" />
                <button type="submit"
                    class="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50"
                    :disabled="!newMessage.trim() || isSending">
                    Send
                </button>
            </form>
        </div>
    </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useChatStore } from '~/store/chat'
import { useAuthStore } from '~/store/auth'
import { onNuxtReady, useAsyncData } from '#app'
import { nextTick } from 'vue'

const chatStore = useChatStore()
const authStore = useAuthStore()
const { messages, currentConversation, isLoading, hasMoreMessages } = storeToRefs(chatStore)

const messagesContainer = ref(null)
const newMessage = ref('')
const isSending = ref(false)

const isOwnMessage = (message) => {
    return message.sender._id === authStore.user._id
}

const formatDate = (date) => {
    return new Date(date).toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit'
    })
}

const sendMessage = async () => {
    if (!newMessage.value.trim() || isSending.value) return

    try {
        isSending.value = true
        await chatStore.sendMessage(currentConversation.value._id, newMessage.value)
        newMessage.value = ''
        await scrollToBottom()
    } catch (err) {
        // Error is handled in store
    } finally {
        isSending.value = false
    }
}

const loadMoreMessages = async () => {
    if (currentConversation.value) {
        await chatStore.fetchMessages(currentConversation.value._id, chatStore.currentPage + 1)
    }
}

const scrollToBottom = async () => {
    await nextTick()
    if (messagesContainer.value) {
        messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
}

// Fetch messages on Nuxt ready
onNuxtReady(async () => {
    if (currentConversation.value) {
        await useAsyncData('initialMessages', () => chatStore.fetchMessages(currentConversation.value._id))
        await scrollToBottom()
    }
})

// Watch for conversation changes and load messages
watch(currentConversation, async (newConv) => {
    if (newConv) {
        await useAsyncData(`messages-${newConv._id}`, () => chatStore.fetchMessages(newConv._id))
        await scrollToBottom()
    }
})
</script>