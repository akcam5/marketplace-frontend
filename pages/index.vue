<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Hero Section -->
    <div class="relative mb-8 max-w-4xl mx-auto">
      <div class="absolute inset-0 bg-gradient-to-r from-indigo-50 to-red-50 rounded-xl"></div>
      
      <div class="relative px-6 py-8">
        <div class="flex flex-col sm:flex-row items-center justify-between gap-6">
          <!-- Text Content -->
          <div class="text-center sm:text-left">
            <h1 class="mb-2">
              <span class="text-lg sm:text-xl font-medium text-gray-600 block">Bienvenue sur</span>
              <span class="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-teal-500 tracking-tight">Katchall</span>
            </h1>
            <p class="text-gray-600 mt-2">Tout ce que vous voulez en un seul endroit.</p>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <button 
              @click="navigateToCreateListing"
              class="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transform hover:-translate-y-0.5 transition-all duration-150 shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              Créer une annonce
            </button>
            
            <button 
              @click="scrollToListings"
              class="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 bg-white text-gray-700 font-medium rounded-lg hover:bg-gray-50 border border-gray-200 transform hover:-translate-y-0.5 transition-all duration-150 shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Explorer les annonces
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Carousel Section -->
    <div class="mb-12 rounded-2xl overflow-hidden shadow-sm">
      <AutoCarousel :images="carouselImages" />
    </div>

    <!-- Search Section -->
    <SearchFilter @search="handleSearch" class="mb-12" />

    <!-- Main Content -->
    <div class="flex flex-col md:flex-row md:space-x-8">
      <!-- Categories Section -->
      <div class="w-full md:w-1/4 mb-8 md:mb-0">
        <div class="bg-white rounded-xl shadow-sm p-6">
          <h2 class="text-2xl font-semibold mb-4">Catégories</h2>
          <CategoryList @select="handleCategorySelect" :selectedCategory="selectedCategory" />
        </div>
      </div>

      <!-- Listings Section -->
      <div ref="listingsSection" class="w-full md:w-3/4">
        <div class="bg-white rounded-xl shadow-sm p-6">
          <h2 class="text-2xl font-semibold mb-6">Annonces</h2>
          <div v-if="isLoading" class="text-center py-8">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          </div>
          <ListingList v-else-if="listings.length" :listings="listings" @select="handleListingSelect" />
          <div v-else class="text-center py-8">
            <div class="mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20 mx-auto text-gray-300" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">
              Aucune annonce disponible
            </h3>
            <p class="text-gray-500">
              Il n'y a pas encore d'annonces dans cette catégorie
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SearchFilter from '~/components/SearchFilter.vue'
import CategoryList from '~/components/CategoryList.vue'
import ListingList from '~/components/ListingList.vue'
import AutoCarousel from '~/components/AutoCarousel.vue'
import { useListingsStore } from '~/store/listings'
import { storeToRefs } from 'pinia'

const listingsStore = useListingsStore()
const { listings, isLoading } = storeToRefs(listingsStore)
const { fetchListings, fetchListingsByCategory, searchListings } = listingsStore

onNuxtReady(async () => {
  await useAsyncData('initialListings', () => fetchListings())
})

const selectedCategory = ref('')
const listingsSection = ref(null)

// TODO: Trouver un moyen d'automatiser l'ajout des images du carousel
const carouselImages = ref([
  '/images/placeholder-carousel-image1.jpg',
  '/images/placeholder-carousel-image2.jpg',
  '/images/placeholder-carousel-image3.jpg',
  '/images/placeholder-carousel-image4.jpg',
  '/images/placeholder-carousel-image5.jpg',
  '/images/placeholder-carousel-image6.jpg',
  '/logos/KatchallLogoBlueBackgroundNoText.svg',
])

const handleSearch = async (searchParams) => {
  await searchListings(searchParams)
}

const handleCategorySelect = async (category) => {
  selectedCategory.value = category
  await fetchListingsByCategory(category)
}

const handleListingSelect = (listingId) => {
  navigateTo(`/listings/${listingId}`)
}

const navigateToCreateListing = () => {
  localStorage.setItem('redirectAfterLogin', '/create-listing')
  navigateTo('/create-listing')
}

const scrollToListings = () => {
  listingsSection.value?.scrollIntoView({ 
    behavior: 'smooth',
    block: 'start'
  })
}

</script>