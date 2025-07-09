<template>
  <div>
    <!-- Admin Mode Indicator -->
    <div v-if="isAdminMode" class="fixed top-4 right-4 z-50 bg-red-500 text-white px-3 py-2 rounded-lg shadow-lg flex items-center space-x-2">
      <span>Mode Admin</span>
      <button @click="exitAdminMode" class="ml-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded p-1">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
    
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '~/store/auth'
import { useToast } from '~/composables/useToast'

const authStore = useAuthStore()
const { success } = useToast()

const isAdminMode = computed(() => authStore.isAdminMode)

const exitAdminMode = () => {
  authStore.exitAdminMode()
  success('Mode admin désactivé')
}
</script>