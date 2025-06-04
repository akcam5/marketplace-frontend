<template>
  <div class="w-full bg-[#DDCDBA33] rounded-[20px] p-4 md:p-6 p-2 mb-0">
    <!-- Seller info and create ad button -->
    <div class="flex justify-between items-center md:mb-6 mb-1">
      <div class="flex items-center gap-4 md:gap-4 gap-2">
        <!-- Avatar placeholder instead of image -->
        <img v-if="profileImage" :src="profileImage" alt="Profile Image" class="md:w-16 md:h-16 w-10 h-10 rounded-full object-cover">
        <div v-else class="md:w-16 md:h-16 w-10 h-10 rounded-full bg-gray-200 text-teal-600 flex items-center justify-center font-bold md:text-xl text-lg">
          {{ sellerInitials }}
        </div>
        <div>
          <h2 class="md:text-2xl text-base text-teal-700 font-medium">{{ sellerName }}</h2>
          
          <!-- Phone number under the name -->
          <div class="flex items-center gap-1.5 mt-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#71A1A4" class="md:w-4 md:h-4 w-3 h-3">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
            </svg>
            
            <!-- Show phone number if authenticated and available -->
            <span v-if="isAuthenticated && phoneNumber" class="text-gray-600 md:text-sm text-xs font-medium">
              {{ phoneNumber }}
            </span>
            
            <!-- Show "not available" if authenticated but no phone number -->
            <span v-else-if="isAuthenticated && !phoneNumber" class="text-gray-500 md:text-sm text-xs italic">
              Non disponible
            </span>
            
            <!-- Show "connect to see" if not authenticated -->
            <span v-else class="text-gray-500 md:text-sm text-xs italic">
              Connectez-vous pour voir le numéro de téléphone
            </span>
          </div>
        </div>
      </div>
      
      <div class="text-gray-500 flex items-center md:text-base text-[10px] -ml-2 md:-ml-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="md:w-5 md:h-5 w-3.5 h-3.5 mr-0.5 md:mr-1">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          <span class="md:inline block max-w-full md:max-w-none truncate">{{ location }}</span>
        </div>
        
        <!-- Desktop button with text - only show for current user -->
        <NuxtLink 
          v-if="isCurrentUser"
          to="/create-listing"
          style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
          class="hidden md:flex text-white py-2 px-4 rounded-[10px] items-center gap-2 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Créer une annonce
        </NuxtLink>
        
        <!-- Mobile button with + icon only - only show for current user -->
        <NuxtLink 
          v-if="isCurrentUser"
          to="/create-listing"
          style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
          class="md:hidden flex text-white p-1.5 rounded-full items-center justify-center transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </NuxtLink>
    </div>
    
    <!-- Separator -->
    <div class="border-t border-gray-200 md:my-4 my-1.5"></div>
    
    <!-- Statistics -->
    <div class="grid grid-cols-2 md:gap-6 gap-2 relative">
      <!-- Seller since -->
      <div class="flex items-center justify-center md:gap-3 gap-1.5">
        <div class="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-md">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#71A1A4" class="md:w-6 md:h-6 w-4 h-4 text-blue-600">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
          </svg>
        </div>
        <div>
          <div class="text-gray-500 md:text-sm text-[10px]">Vendeur depuis</div>
          <div class="md:text-xl text-sm font-medium">{{ sellerSince }}</div>
        </div>
      </div>
      
      <!-- Vertical separator -->
      <div class="absolute left-1/2 transform -translate-x-1/2 h-full flex items-center">
        <div class="h-2/3 w-px bg-gray-200"></div>
      </div>
      
      <!-- Total listings -->
      <div class="flex items-center justify-center md:gap-3 gap-1.5">
        <div class="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-md">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#71A1A4" class="md:w-6 md:h-6 w-4 h-4 text-blue-600">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z" />
          </svg>
        </div>
        <div>
          <div class="text-gray-500 md:text-sm text-[10px]">Total annonces</div>
          <div class="md:text-xl text-sm font-medium">{{ totalListings }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  profileImage: {
    type: String,
    default: ''
  },
  sellerName: {
    type: String,
    default: 'Moussa Diallo'
  },
  location: {
    type: String,
    default: 'Conakry, Guinée.'
  },
  phoneNumber: {
    type: String
  },
  sellerSince: {
    type: String,
    default: '2025'
  },
  totalListings: {
    type: [String, Number],
    default: '30'
  },
  isCurrentUser: {
    type: Boolean,
    default: false
  },
  isAuthenticated: {
    type: Boolean,
    default: false
  }
})

// Generate initials from seller name
const sellerInitials = computed(() => {
  return props.sellerName
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
})
</script>

<style scoped>
@media (max-width: 768px) {
  .truncate {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style> 