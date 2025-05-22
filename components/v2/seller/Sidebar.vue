<template>
  <div class="w-full h-full bg-[#DDCDBA33] rounded-[20px] p-6 flex flex-col justify-between" :class="{ 'p-3': iconsOnly }">
    <!-- Top menu items -->
    <div class="space-y-6" :class="{ 'space-y-8': iconsOnly }">
      <!-- Menu items -->
      <div class="space-y-4 md:ml-4" :class="{ 'space-y-8 ml-0': iconsOnly }">
        <!-- Profile link -->
        <NuxtLink to="#" class="flex items-center gap-3 text-v2-teal font-medium mt-2" :class="{ 'justify-center': iconsOnly }">
          <span class="w-6 h-6 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
          </span>
          <span v-if="!iconsOnly">Profil vendeur</span>
        </NuxtLink>
        
        <!-- Settings link - only show if owner -->
        <NuxtLink 
          v-if="isOwner"
          to="/v2/profile" 
          class="flex items-center gap-3 text-[#6C6C6C] hover:text-v2-teal transition-colors"
          :class="{ 'justify-center': iconsOnly }"
        >
          <span class="w-6 h-6 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 0 1 0-.255c.007-.378-.138-.75-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
          </span>
          <span v-if="!iconsOnly">Paramètres</span>
        </NuxtLink>
      </div>
    </div>
    
    <!-- Logout button - only show if owner and not in icons-only mode -->
    <button 
      v-if="isOwner && !iconsOnly"
      style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
      class="w-[80%] text-white py-2 px-4 rounded-[10px] items-center justify-center gap-2 transition-colors flex mx-auto"
      @click="logout"
    >
      Se déconnecter
    </button>
  </div>
</template>

<script setup>
import { useAuthStore } from '~/store/auth'
import { useRouter } from 'vue-router'

const props = defineProps({
  isOwner: {
    type: Boolean,
    default: false
  },
  iconsOnly: {
    type: Boolean,
    default: false
  }
})

const authStore = useAuthStore()
const router = useRouter()

const logout = async () => {
  await authStore.logout()
  router.push('/')
}
</script>

<style scoped>
@media (max-width: 768px) {
  /* For mobile: make sidebar more compact */
  .w-full.h-full {
    padding: 1rem;
  }
  
  /* Icons-only mode styling */
  .w-full.h-full.p-3 {
    height: 100%;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  /* Make icons slightly larger when in icons-only mode */
  .w-full.h-full.p-3 .w-5.h-5 {
    width: 1.5rem;
    height: 1.5rem;
  }
  
  /* Add some visual distinction to the active link */
  .w-full.h-full.p-3 .text-v2-teal {
    background-color: rgba(113, 161, 164, 0.1);
    border-radius: 8px;
    padding: 8px;
  }
}
</style> 