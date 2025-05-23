<template>
    <div v-if="isOpen" class="fixed inset-0 flex items-center justify-center z-50 px-4 sm:px-0">
      <!-- Overlay -->
      <div class="absolute inset-0 bg-black bg-opacity-50" @click="close"></div>
      
      <!-- Modal -->
      <div class="bg-white rounded-[20px] p-4 sm:p-6 w-full max-w-[90%] sm:max-w-md relative z-10 shadow-lg">
        <h2 class="text-xl font-medium text-gray-900 mb-4">Contacter le vendeur</h2>
        
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <textarea
              v-model="message"
              placeholder="Écrivez votre message..."
              class="w-full p-3 border border-gray-300 rounded-[10px] resize-none h-32 focus:outline-none focus:ring-2 focus:ring-v2-teal"
              :disabled="isLoading"
            ></textarea>
            <p v-if="error" class="text-red-500 text-sm mt-1">{{ error }}</p>
          </div>
          
          <div class="flex justify-end space-x-3">
            <button
              type="button"
              @click="close"
              class="px-3 sm:px-4 py-2 text-gray-600 hover:text-gray-800 focus:outline-none"
              :disabled="isLoading"
            >
              Annuler
            </button>
            <button
              type="submit"
              class="px-3 sm:px-4 py-2 bg-gradient-to-b from-v2-teal to-v2-teal-shadow text-white rounded-[10px] hover:bg-v2-teal-dark transition-colors duration-200 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-v2-teal-shadow"
              :disabled="isLoading || !message.trim()"
            >
              {{ isLoading ? 'Envoi...' : 'Envoyer' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useChatStore } from '~/store/chat'
  
  const props = defineProps({
    isOpen: {
      type: Boolean,
      required: true
    },
    listingId: {
      type: String,
      required: true
    },
    sellerId: {
      type: String,
      required: true
    }
  })
  
  const emit = defineEmits(['close'])
  
  const router = useRouter()
  const chatStore = useChatStore()
  const message = ref('')
  const error = ref('')
  const isLoading = ref(false)
  
  const close = () => {
    message.value = ''
    error.value = ''
    emit('close')
  }
  
  const handleSubmit = async () => {
    if (!message.value.trim()) return
    
    isLoading.value = true
    error.value = ''
    
    try {
      // Créer une nouvelle conversation
      const conversation = await chatStore.createConversation(props.listingId, props.sellerId)
      
      // Envoyer le premier message
      await chatStore.sendMessage(conversation._id, message.value)
      
      // Fermer le modal
      close()
      
      // Rediriger vers la page de chat
      router.push(`/chat`)
    } catch (err) {
      error.value = 'Une erreur est survenue. Veuillez réessayer.'
    } finally {
      isLoading.value = false
    }
  }
  </script>

<style scoped>
/* Smooth transitions */
.fixed.inset-0 {
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Button hover effects */
button {
  transition: all 0.2s ease;
}

button:hover:not(:disabled) {
  transform: translateY(-1px);
}
</style>