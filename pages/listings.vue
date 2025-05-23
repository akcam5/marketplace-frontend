<template>
  <div class="w-full">
    <div class="w-[85%] mx-auto py-4 md:py-8">
      <!-- Page Header -->
      <div class="mb-6 md:mb-8">
        <h1 class="text-2xl md:text-4xl font-bold text-gray-800 mb-2">
          Toutes les <span class="text-[#94B0B3]">annonces</span>
        </h1>
        <p class="text-gray-600 text-sm md:text-base">
          Découvrez tous les produits et services disponibles sur notre plateforme
        </p>
      </div>

      <!-- Search and Filter Section -->
      <div class="mb-6 md:mb-8">
        <div class="bg-white rounded-xl shadow-sm p-4 md:p-6">
          <!-- Mobile Search Trigger -->
          <div class="md:hidden">
            <button 
              @click="isSearchVisible = !isSearchVisible"
              class="w-full flex items-center justify-between px-3 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div class="flex items-center text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Filtrer les annonces
              </div>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                class="h-5 w-5 transition-transform" 
                :class="{ 'rotate-180': isSearchVisible }"
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          <!-- Search Form -->
          <div :class="{ 'hidden md:block': !isSearchVisible }">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-lg md:text-xl font-semibold text-gray-800 hidden md:block">Filtrer les résultats</h2>
              <button 
                v-if="hasActiveFilters"
                @click="clearFilters"
                class="text-[#94B0B3] hover:text-[#71A1A4] text-sm flex items-center transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                Réinitialiser
              </button>
            </div>

            <form @submit.prevent="handleSearch" class="space-y-3 md:space-y-4">
              <!-- Keyword Search -->
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input 
                  v-model="searchParams.keyword" 
                  type="text" 
                  placeholder="Rechercher un article..." 
                  class="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#94B0B3] focus:border-[#94B0B3] transition-colors"
                >
              </div>

              <!-- Category and Price Filters -->
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                <!-- Category Select -->
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </div>
                  <select 
                    v-model="searchParams.category" 
                    class="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-[#94B0B3] focus:border-[#94B0B3] transition-colors"
                  >
                    <option value="">Toutes les catégories</option>
                    <option v-for="category in categories" :key="category.name" :value="category.name">{{ category.name }}</option>
                  </select>
                  <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <!-- Price Inputs -->
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span class="text-gray-400 text-sm">FG</span>
                  </div>
                  <input 
                    v-model.number="searchParams.minPrice" 
                    type="number"
                    min="0"
                    placeholder="Prix min" 
                    class="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#94B0B3] focus:border-[#94B0B3] transition-colors"
                  >
                </div>

                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span class="text-gray-400 text-sm">FG</span>
                  </div>
                  <input 
                    v-model.number="searchParams.maxPrice" 
                    type="number"
                    min="0"
                    placeholder="Prix max" 
                    class="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#94B0B3] focus:border-[#94B0B3] transition-colors"
                  >
                </div>
              </div>

              <!-- Search Button -->
              <button 
                type="submit" 
                class="w-full bg-[#94B0B3] text-white px-4 py-2.5 rounded-lg hover:bg-[#71A1A4] focus:ring-2 focus:ring-offset-2 focus:ring-[#94B0B3] transition-colors flex items-center justify-center font-medium"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Rechercher
              </button>
            </form>
          </div>
        </div>
      </div>

      <!-- Category Filter Pills (Mobile) -->
      <div class="md:hidden mb-4">
        <div class="flex overflow-x-auto pb-2 gap-2 hide-scrollbar">
          <button
            @click="handleCategorySelect('')"
            :class="[
              'flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors',
              selectedCategory === '' 
                ? 'bg-[#94B0B3] text-white' 
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
            ]"
          >
            Toutes
          </button>
          <button
            v-for="category in categories"
            :key="category.name"
            @click="handleCategorySelect(category.name)"
            :class="[
              'flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap',
              selectedCategory === category.name 
                ? 'bg-[#94B0B3] text-white' 
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
            ]"
          >
            {{ category.name }}
          </button>
        </div>
      </div>

      <!-- Main Content -->
      <div class="flex flex-col lg:flex-row lg:gap-8">
        <!-- Categories Sidebar (Desktop) -->
        <div class="hidden lg:block w-1/4">
          <div class="bg-white rounded-xl shadow-sm p-4 sticky top-4">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Catégories</h3>
            <div class="space-y-2">
              <button
                @click="handleCategorySelect('')"
                :class="[
                  'w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center',
                  selectedCategory === '' 
                    ? 'bg-[#94B0B3] text-white' 
                    : 'text-gray-600 hover:bg-gray-50'
                ]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                Toutes les catégories
              </button>
              <button
                v-for="category in categories"
                :key="category.name"
                @click="handleCategorySelect(category.name)"
                :class="[
                  'w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center',
                  selectedCategory === category.name 
                    ? 'bg-[#94B0B3] text-white' 
                    : 'text-gray-600 hover:bg-gray-50'
                ]"
              >
                <component :is="getCategoryIcon(category.name)" class="w-5 h-5 mr-3" />
                {{ category.name }}
              </button>
            </div>
          </div>
        </div>

        <!-- Listings Section -->
        <div class="w-full lg:w-3/4">
          <!-- Results Header -->
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="text-lg md:text-xl font-semibold text-gray-800">
                {{ getResultsTitle() }}
              </h2>
              <p class="text-sm text-gray-600 mt-1">
                {{ listings.length }} {{ listings.length === 1 ? 'résultat trouvé' : 'résultats trouvés' }}
              </p>
            </div>
            
            <!-- Sort Options -->
            <div class="relative">
              <select 
                v-model="sortBy"
                @change="handleSort"
                class="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:ring-2 focus:ring-[#94B0B3] focus:border-[#94B0B3] transition-colors"
              >
                <option value="newest">Plus récent</option>
                <option value="oldest">Plus ancien</option>
                <option value="price-low">Prix croissant</option>
                <option value="price-high">Prix décroissant</option>
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <!-- Loading State -->
          <div v-if="isLoading" class="text-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#94B0B3] mx-auto"></div>
            <p class="text-gray-600 mt-4">Chargement des annonces...</p>
          </div>

          <!-- Listings Grid -->
          <div v-else-if="listings.length" class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            <div 
              v-for="listing in listings" 
              :key="listing._id" 
              @click="handleListingSelect(listing._id)"
              class="bg-white shadow-sm rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
            >
              <div class="relative">
                <img 
                  :src="listing.images && listing.images.length > 0 ? listing.images[0] : '/listings/placeholder-image.jpg'" 
                  :alt="listing.title" 
                  class="w-full h-48 object-cover"
                >
                <div class="absolute top-2 right-2">
                  <span class="bg-[#94B0B3] text-white px-2 py-1 rounded-full text-xs font-medium">
                    {{ listing.category || 'Général' }}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3 class="text-lg font-semibold mb-2 line-clamp-1 text-gray-800">{{ listing.title }}</h3>
                <p class="text-gray-600 mb-3 text-sm line-clamp-2">{{ listing.description }}</p>
                <div class="flex items-center justify-between">
                  <p class="text-xl font-bold text-[#94B0B3]">{{ formatPrice(listing.price) }} FG</p>
                  <button 
                    @click.stop="handleListingSelect(listing._id)"
                    class="bg-[#94B0B3] text-white px-3 py-1.5 rounded-lg text-sm hover:bg-[#71A1A4] transition-colors"
                  >
                    Voir détails
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else class="text-center py-12">
            <div class="mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-24 w-24 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-2">
              Aucune annonce trouvée
            </h3>
            <p class="text-gray-600 mb-6">
              Essayez de modifier vos critères de recherche ou explorez d'autres catégories
            </p>
            <button 
              @click="clearFilters"
              class="bg-[#94B0B3] text-white px-6 py-2.5 rounded-lg hover:bg-[#71A1A4] transition-colors font-medium"
            >
              Réinitialiser les filtres
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useListingsStore } from '~/store/listings'
import { useCategories } from '~/composables/useCategories'
import { storeToRefs } from 'pinia'

// Set page meta for v2 layout
definePageMeta({
  layout: 'v2'
})

// Store and composables
const listingsStore = useListingsStore()
const { listings, isLoading } = storeToRefs(listingsStore)
const { fetchListings, fetchListingsByCategory, searchListings } = listingsStore
const { getCategories, getCategoryIcon } = useCategories()

// Reactive data
const isSearchVisible = ref(false)
const selectedCategory = ref('')
const sortBy = ref('newest')

const searchParams = ref({
  keyword: '',
  category: '',
  minPrice: null,
  maxPrice: null
})

// Computed properties
const categories = computed(() => getCategories())

const hasActiveFilters = computed(() => {
  return searchParams.value.keyword !== '' || 
         searchParams.value.category !== '' || 
         searchParams.value.minPrice !== null || 
         searchParams.value.maxPrice !== null ||
         selectedCategory.value !== ''
})

// Methods
const formatPrice = (price) => {
  return price.toLocaleString()
}

const getResultsTitle = () => {
  if (selectedCategory.value) {
    return `Annonces - ${selectedCategory.value}`
  }
  if (searchParams.value.keyword) {
    return `Résultats pour "${searchParams.value.keyword}"`
  }
  return 'Toutes les annonces'
}

const handleSearch = async () => {
  isSearchVisible.value = false
  await searchListings(searchParams.value)
}

const handleCategorySelect = async (category) => {
  selectedCategory.value = category
  searchParams.value.category = category
  
  if (category) {
    await fetchListingsByCategory(category)
  } else {
    await fetchListings()
  }
}

const handleListingSelect = (listingId) => {
  navigateTo(`/listings/${listingId}`)
}

const handleSort = () => {
  // Sort logic would be implemented here
  // For now, we'll just trigger a re-fetch
  if (selectedCategory.value) {
    fetchListingsByCategory(selectedCategory.value)
  } else {
    fetchListings()
  }
}

const clearFilters = async () => {
  searchParams.value = {
    keyword: '',
    category: '',
    minPrice: null,
    maxPrice: null
  }
  selectedCategory.value = ''
  sortBy.value = 'newest'
  isSearchVisible.value = false
  await fetchListings()
}

// Lifecycle
onNuxtReady(async () => {
  // Check for category parameter in URL
  const route = useRoute()
  if (route.query.category) {
    selectedCategory.value = route.query.category
    searchParams.value.category = route.query.category
    await fetchListingsByCategory(route.query.category)
  } else {
    await fetchListings()
  }
})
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

.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Mobile optimizations */
@media (max-width: 768px) {
  .w-full > div {
    width: 95%;
  }
}

/* Smooth transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}
</style> 