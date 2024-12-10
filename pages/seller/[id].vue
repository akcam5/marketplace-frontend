<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Back Button -->
    <button @click="goBack" class="mb-6 text-gray-600 hover:text-gray-900 flex items-center">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      Retour
    </button>
    <div class="max-w-6xl mx-auto">
      <!-- Profile Header -->
      <div class="bg-white shadow-md rounded-lg overflow-hidden mb-6">
        <div class="bg-gradient-to-r from-blue-500 to-indigo-600 h-32"></div>
        <div class="px-6 pb-6">
          <div class="relative -mt-16 mb-4">
            <!-- Default profile picture or actual image -->
            <div v-if="!sellerInfo?.profilePicture" 
              class="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-gray-200 mx-auto flex items-center justify-center">
              <svg class="w-20 h-20 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <img v-else
              :src="sellerInfo.profilePicture"
              :alt="`Photo de profil de ${sellerInfo.name}`"
              class="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover mx-auto"
            >
          </div>
          <h1 class="text-center text-2xl font-bold text-gray-900">{{ sellerInfo?.name || 'Vendeur' }}</h1>
          <p class="text-center text-sm text-gray-500 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {{ sellerInfo?.neighborhood || 'Quartier non spécifié' }}, {{ sellerInfo?.town || 'Ville non spécifiée' }}
          </p>
        </div>
      </div>

      <!-- Listings Section -->
      <div class="space-y-6">
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-2xl font-semibold text-gray-900">Annonces</h2>
            <p class="text-gray-600 mt-1">{{ listings.length }} annonce{{ listings.length !== 1 ? 's' : '' }}</p>
          </div>
          <NuxtLink 
            v-if="isOwner"
            to="/create-listing"
            class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <svg class="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Créer une annonce
          </NuxtLink>
        </div>
        
        <!-- Loading State -->
        <div v-if="isLoading" class="text-center py-8">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
        </div>

        <!-- No Listings State -->
        <div v-else-if="!listings.length" class="text-center py-8 bg-white rounded-lg shadow">
          <p class="text-gray-500">Ce vendeur n'a pas encore d'annonces.</p>
        </div>

        <!-- Listings Grid -->
        <div v-else class="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <NuxtLink 
            v-for="listing in listings" 
            :key="listing._id"
            :to="`/listings/${listing._id}`"
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-[280px] sm:h-[340px] flex flex-col group"
          >
            <div class="relative h-40 sm:h-48">
              <img v-if="listing.images?.[0]" 
                :src="listing.images[0]" 
                :alt="listing.title"
                class="w-full h-full object-cover"
                :class="{ 'opacity-50': listing.state === 'sold' }"
              >
              <!-- Sold Banner -->
              <div v-if="listing.state === 'sold'"
                class="absolute inset-0 overflow-hidden">
                <div class="bg-red-500 text-white font-bold py-1 text-center w-[150%] absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 transform rotate-[-35deg] shadow-md">
                  VENDU
                </div>
              </div>
            </div>
            <div class="p-3 flex flex-col flex-grow">
              <div class="flex-grow">
                <h3 class="text-lg font-semibold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                  {{ listing.title }}
                </h3>
                <p class="text-gray-600 line-clamp-2 text-sm sm:text-base mt-1">{{ listing.description }}</p>
              </div>
              <p class="text-lg font-bold text-indigo-600 pt-2">{{ listing.price }} FG</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute,useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useListingsStore } from '~/store/listings'
import { useAuthStore } from '~/store/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const listingsStore = useListingsStore()
const {listings, sellerInfo, isLoading} = storeToRefs(listingsStore)
console.log(sellerInfo.value)
const {fetchSellerListings} = listingsStore

const user = ref(authStore.getCurrentUser)
const isOwner = computed(() => {
  return authStore.isAuthenticated && sellerInfo?.value?._id === user.value?._id
})

onNuxtReady(async () => {
  await useAsyncData('sellerListings', () => fetchSellerListings(route.params.id))
})

const goBack = () => {
  if (window.history.length > 2) {
    router.go(-1)
  } else {
    router.push('/')
  }
}
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>