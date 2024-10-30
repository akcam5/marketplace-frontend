import { defineStore } from 'pinia'
import { useApi } from '~/composables/useApi'

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [],
    currentConversation: null,
    messages: [],
    isLoading: false,
    error: null,
    unreadCount: 0,
    hasMoreMessages: false,
    currentPage: 1
  }),

  actions: {
    async fetchConversations() {
      this.isLoading = true
      const { get } = useApi()
      
      try {
        const { data, error } = await get('/chat/conversations')
        if (error.value) throw error.value
        
        this.conversations = data.value
      } catch (err) {
        console.error('Failed to fetch conversations:', err)
        this.error = 'Failed to load conversations'
      } finally {
        this.isLoading = false
      }
    },

    async fetchMessages(conversationId, page = 1) {
      this.isLoading = true
      const { get } = useApi()
      
      try {
        const { data, error } = await get(`/chat/conversations/${conversationId}/messages`, {
          query: { page, limit: 50 }
        })
        if (error.value) throw error.value
        
        if (page === 1) {
          this.messages = data.value.messages
        } else {
          this.messages = [...data.value.messages, ...this.messages]
        }
        
        this.hasMoreMessages = data.value.hasMore
        this.currentPage = data.value.currentPage
      } catch (err) {
        console.error('Failed to fetch messages:', err)
        this.error = 'Failed to load messages'
      } finally {
        this.isLoading = false
      }
    },

    async sendMessage(conversationId, content) {
      const { post } = useApi()
      
      try {
        const { data, error } = await post('/chat/messages', {
          conversationId,
          content
        })
        if (error.value) throw error.value
        
        this.messages.push(data.value)
      } catch (err) {
        console.error('Failed to send message:', err)
        this.error = 'Failed to send message'
        throw err
      }
    },

    async createConversation(listingId, sellerId) {
      const { post } = useApi()
      
      try {
        const { data, error } = await post('/chat/conversations', {
          listingId,
          sellerId
        })
        if (error.value) throw error.value
        
        this.conversations.unshift(data.value)
        return data.value
      } catch (err) {
        console.error('Failed to create conversation:', err)
        this.error = 'Failed to start conversation'
        throw err
      }
    },

    async fetchUnreadCount() {
      const { get } = useApi()
      
      try {
        const { data, error } = await get('/chat/messages/unread')
        if (error.value) throw error.value
        
        this.unreadCount = data.value.unreadCount
      } catch (err) {
        console.error('Failed to fetch unread count:', err)
      }
    },

    setCurrentConversation(conversation) {
      this.currentConversation = conversation
    }
  }
})