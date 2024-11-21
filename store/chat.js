import { defineStore } from 'pinia'
import { useApi } from '~/composables/useApi'

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [],
    currentConversation: null,
    messages: [],
    isLoadingConversations: false,
    isLoadingMessages: false,
    isSendingMessage: false,
    error: null,
    unreadCount: 0,
    hasMoreMessages: false,
    currentPage: 1,
    lastMessageTimestamp: null
  }),

  actions: {
    resetState() {
      this.conversations = []
      this.currentConversation = null
      this.messages = []
      this.isLoadingConversations = false
      this.isLoadingMessages = false
      this.isSendingMessage = false
      this.error = null
      this.unreadCount = 0
      this.hasMoreMessages = false
      this.currentPage = 1
      this.lastMessageTimestamp = null
    },

    async fetchConversations() {
      if (this.isLoadingConversations) return
      this.isLoadingConversations = true
      
      try {
        const { get } = useApi()
        const { data, error } = await get('/chat/conversations')
        if (error.value) throw error.value
        
        this.conversations = data.value
      } catch (err) {
        console.error('Failed to fetch conversations:', err)
        this.error = 'Failed to load conversations'
      } finally {
        this.isLoadingConversations = false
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

    async fetchMessages(conversationId, page = 1) {
      if (page === 1) {
        this.isLoadingMessages = true
      }
      
      try {
        const { get } = useApi()
        const { data, error } = await get(`/chat/conversations/${conversationId}/messages`, {
          query: { page, limit: 50 }
        })
        if (error.value) throw error.value
        
        if (page === 1) {
          this.messages = data.value.messages
        } else {
          this.messages = [...data.value.messages, ...this.messages]
        }
        
        if (this.messages.length > 0) {
          this.lastMessageTimestamp = this.messages[this.messages.length - 1].createdAt
        }
        
        this.hasMoreMessages = data.value.hasMore
        this.currentPage = data.value.currentPage
      } catch (err) {
        console.error('Failed to fetch messages:', err)
        this.error = 'Failed to load messages'
      } finally {
        this.isLoadingMessages = false
      }
    },

    async sendMessage(conversationId, content) {
      this.isSendingMessage = true
      
      try {
        const { post } = useApi()
        const { data, error } = await post('/chat/messages', {
          conversationId,
          content
        })
        if (error.value) throw error.value
        
        this.messages.push(data.value)
        this.lastMessageTimestamp = data.value.createdAt
        
        // Mettre à jour lastMessage dans la conversation
        const conversationIndex = this.conversations.findIndex(c => c._id === conversationId)
        if (conversationIndex !== -1) {
          this.conversations[conversationIndex].lastMessage = new Date()
        }
      } catch (err) {
        console.error('Failed to send message:', err)
        this.error = 'Failed to send message'
        throw err
      } finally {
        this.isSendingMessage = false
      }
    },

    async checkNewMessages(conversationId) {
      if (!this.lastMessageTimestamp) return
      
      try {
        const { get } = useApi()
        const { data, error } = await get(`/chat/conversations/${conversationId}/messages`, {
          query: { 
            after: this.lastMessageTimestamp,
            limit: 50 
          }
        })
        if (error.value) throw error.value
        
        if (data.value.messages.length > 0) {
          this.messages = [...this.messages, ...data.value.messages]
          this.lastMessageTimestamp = this.messages[this.messages.length - 1].createdAt
        }
      } catch (err) {
        console.error('Failed to check new messages:', err)
      }
    },

    async fetchUnreadCount() {
      try {
        const { get } = useApi()
        const { data, error } = await get('/chat/messages/unread')
        if (error.value) throw error.value
        
        this.unreadCount = data.value.unreadCount
      } catch (err) {
        console.error('Failed to fetch unread count:', err)
      }
    },

    setCurrentConversation(conversation) {
      // Réinitialiser les messages avant de changer de conversation
      this.messages = []
      this.lastMessageTimestamp = null
      this.currentPage = 1
      this.hasMoreMessages = false
      this.isLoadingMessages = false
      this.currentConversation = conversation
    }
  }
})