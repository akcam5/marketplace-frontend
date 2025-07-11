<template>
  <div class="max-w-7xl mx-auto px-4 md:px-4 px-2">
    <!-- Mobile layout - only visible on small screens -->
    <div class="md:hidden py-1 w-full">
      <!-- Back Arrow for Mobile -->
      <div class="flex items-center gap-3 mb-3">
        <button 
          @click="goBack"
          class="p-1 -ml-1 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
        >
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 class="text-lg font-semibold text-gray-900">Profil vendeur</h1>
      </div>
      
      <!-- ProfileHeader takes full width on mobile -->
      <div class="w-full mb-2" v-if="!isLoading">
        <SellerProfileHeader 
          :sellerName="sellerInfo?.name || 'Vendeur'"
          :location="(sellerInfo?.neighborhood || 'Quartier') + ', ' + (sellerInfo?.town || 'Ville')"
          :profileImage="sellerInfo?.profilePicture || ''"
          :sellerSince="sellerInfo?.createdAt ? new Date(sellerInfo.createdAt).getFullYear() : ''"
          :totalListings="listings.length.toString()"
          :isCurrentUser="isOwner"
          :phoneNumber="sellerInfo?.phoneNumber"
          :isAuthenticated="authStore.isAuthenticated"
        />
      </div>
      
      <!-- Mobile layout with thin sidebar on left and listings on right -->
      <div class="flex gap-2 w-full">
        <!-- Thin sidebar with icons only -->
        <div class="w-12 mr-0">
          <SellerSidebar :isOwner="isOwner" :iconsOnly="true" />
        </div>
        
        <!-- Mobile listings -->
        <div class="flex-1 mobile-listings-container w-full">
          <!-- Loading state -->
          <div v-if="isLoading" class="flex justify-center py-8">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
          </div>
          
          <div v-else class="mobile-listings w-full">
            <SellerProductListings :listings="listings" />
          </div>
        </div>
      </div>
      
      <!-- Mobile logout button - only show if owner -->
      <div v-if="isOwner" class="w-full mt-4 mb-6">
        <button 
          style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
          class="w-[80%] text-white py-2 px-4 rounded-[10px] items-center justify-center gap-2 transition-colors flex mx-auto"
          @click="logout"
        >
          Se déconnecter
        </button>
      </div>
    </div>

    <!-- Desktop layout - hidden on small screens -->
    <div class="hidden md:flex gap-6 py-6">
      <!-- Left sidebar container - fixed width -->
      <div class="w-72 relative h-full">
        <!-- Sidebar content with position sticky -->
        <div class="sticky top-6 md:h-[80vh]">
          <SellerSidebar 
            :isOwner="isOwner" 
            :iconsOnly="false"
          />
        </div>
      </div>
      
      <!-- Main content container - fixed width for better centering -->
      <div class="flex-1 w-full relative flex flex-col">
        <!-- Loading state -->
        <div v-if="isLoading" class="flex justify-center py-8">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
        </div>
        
        <template v-else>
          <!-- Fixed profile header on top -->
          <div class="mb-4">
            <SellerProfileHeader 
              :sellerName="sellerInfo?.name || 'Vendeur'"
              :location="(sellerInfo?.neighborhood || 'Quartier') + ', ' + (sellerInfo?.town || 'Ville')"
              :profileImage="sellerInfo?.profilePicture || ''"
              :sellerSince="sellerInfo?.createdAt ? new Date(sellerInfo.createdAt).getFullYear() : ''"
              :totalListings="listings.length.toString()"
              :isCurrentUser="isOwner"
              :phoneNumber="sellerInfo?.phoneNumber"
              :isAuthenticated="authStore.isAuthenticated"
            />
          </div>
          
          <!-- Scrollable listings container with fixed height -->
          <div class="overflow-y-auto md:h-[calc(80vh-220px)] pr-2 custom-scrollbar">
            <SellerProductListings :listings="listings" />
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useListingsStore } from '~/store/listings'
import { useAuthStore } from '~/store/auth'
import SellerSidebar from '~/components/v2/seller/Sidebar.vue'
import SellerProfileHeader from '~/components/v2/seller/ProfileHeader.vue'
import SellerProductListings from '~/components/v2/seller/ProductListings.vue'

const route = useRoute()
const authStore = useAuthStore()
const listingsStore = useListingsStore()
const { listings, sellerInfo, isLoading } = storeToRefs(listingsStore)
const { fetchSellerListings } = listingsStore

const sellerId = route.params.id
const user = ref(authStore.getCurrentUser)
const isOwner = computed(() => {
  return authStore.isAuthenticated && sellerInfo?.value?._id === user.value?._id
})

// Navigation functions
const goBack = () => {
  if (window.history.length > 2) {
    window.history.back()
  } else {
    navigateTo('/')
  }
}

// Logout function
const logout = async () => {
  await authStore.logout()
  navigateTo('/')
}

onNuxtReady(async () => {
  await useAsyncData('sellerListings', () => fetchSellerListings(sellerId))
})

definePageMeta({
  layout: 'v2'
})

useHead({
  title: 'Profil vendeur - Kadeel',
  meta: [
    { name: 'description', content: 'Profil vendeur sur Kadeel' }
  ]
})
</script>

<style scoped>
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 #f1f5f9;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 8px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #cbd5e1;
  border-radius: 8px;
}

/* Mobile specific styles */
@media (max-width: 768px) {
  .mobile-listings {
    max-height: calc(100vh - 300px);
    overflow-y: auto;
    padding-right: 4px;
    margin-bottom: 16px;
    width: 100%;
  }
  
  .mobile-listings-container {
    width: calc(100% - 48px);
    padding-left: 0;
    padding-right: 0;
  }
  
  .mobile-listings::-webkit-scrollbar {
    width: 3px;
  }
  
  .mobile-listings::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 6px;
  }
  
  .mobile-listings::-webkit-scrollbar-thumb {
    background-color: #cbd5e1;
    border-radius: 6px;
  }
  
  /* Thin sidebar styles */
  .w-12 {
    min-width: 48px;
    height: calc(100vh - 300px);
  }
  
  /* Reduce outer container padding */
  .px-2 {
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
}
</style>
