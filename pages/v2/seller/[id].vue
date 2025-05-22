<template>
  <div class="max-w-7xl mx-auto px-4">
    <div class="flex gap-6 py-6">
      <!-- Left sidebar container - fixed width -->
      <div class="w-72 relative h-full">
        <!-- Sidebar content with position sticky -->
        <div class="sticky top-6 md:h-[80vh]">
          <SellerSidebar 
            :isOwner="isOwner" 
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
          <div class="mb-6">
            <SellerProfileHeader 
              :sellerName="sellerInfo?.name || 'Vendeur'"
              :location="(sellerInfo?.neighborhood || 'Quartier') + ', ' + (sellerInfo?.town || 'Ville')"
              :profileImage="sellerInfo?.profilePicture || ''"
              :sellerSince="sellerInfo?.createdAt ? new Date(sellerInfo.createdAt).getFullYear() : ''"
              :totalListings="listings.length.toString()"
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

onNuxtReady(async () => {
  await useAsyncData('sellerListings', () => fetchSellerListings(sellerId))
})

definePageMeta({
  layout: 'v2'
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
</style>
