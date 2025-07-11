<template>
  <div class="w-full">
    <div class="w-[95%] md:w-[85%] mx-auto py-4 md:py-8">
      <!-- Page Header -->
      <div class="mb-6 md:mb-8">
        <div class="flex items-center gap-3 mb-2">
          <!-- Back Arrow for Mobile -->
          <button 
            @click="goBackToHome"
            class="md:hidden p-1 -ml-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <h1 class="text-2xl md:text-4xl font-bold text-gray-800">
            Toutes les <span class="text-v2-teal">annonces</span>
          </h1>
        </div>
        <p class="text-gray-600 text-sm md:text-base">
          Découvrez tous les produits et services disponibles sur notre plateforme
        </p>
      </div>

      <!-- Search and Filter Section -->
      <div class="mb-4 md:mb-6">
        <div class="bg-white rounded-xl shadow-sm p-1 md:p-4">
          <!-- Mobile Search Trigger -->
          <div class="md:hidden">
            <button 
              @click="isSearchVisible = !isSearchVisible"
              class="w-full flex items-center justify-between px-3 py-1.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div class="flex items-center text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Filtrer les annonces
              </div>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                class="h-4 w-4 transition-transform" 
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
            <div class="flex items-center justify-between mb-2 md:mb-3">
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

            <form @submit.prevent="handleSearch" class="space-y-2 md:space-y-3">
              <!-- Keyword Search -->
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 md:h-5 md:w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input 
                  v-model="searchParams.keyword" 
                  type="text" 
                  placeholder="Rechercher un article..." 
                  class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#94B0B3] focus:border-[#94B0B3] transition-colors"
                >
              </div>

              <!-- Category and Price Filters -->
              <div class="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3">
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
                    class="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#94B0B3] focus:border-[#94B0B3] transition-colors"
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
                    class="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#94B0B3] focus:border-[#94B0B3] transition-colors"
                  >
                </div>
              </div>

              <!-- Search Button -->
              <button 
                type="submit" 
                class="w-full bg-[#94B0B3] text-white px-4 py-2 rounded-lg hover:bg-[#71A1A4] focus:ring-2 focus:ring-offset-2 focus:ring-[#94B0B3] transition-colors flex items-center justify-center font-medium"
                style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px);"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 md:h-5 md:w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Rechercher
              </button>

              <!-- Active Search Filters -->
              <div v-if="searchParams.keyword || searchParams.minPrice || searchParams.maxPrice" class="mt-3 flex flex-wrap gap-2">
                <span v-if="searchParams.keyword" class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  "{{ searchParams.keyword }}"
                  <button 
                    @click="searchParams.keyword = ''"
                    class="ml-1 hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
                <span v-if="searchParams.minPrice" class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Min: {{ formatPrice(searchParams.minPrice) }} FG
                  <button 
                    @click="searchParams.minPrice = null"
                    class="ml-1 hover:bg-green-200 rounded-full p-0.5 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
                <span v-if="searchParams.maxPrice" class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Max: {{ formatPrice(searchParams.maxPrice) }} FG
                  <button 
                    @click="searchParams.maxPrice = null"
                    class="ml-1 hover:bg-green-200 rounded-full p-0.5 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              </div>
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
                ? 'bg-v2-teal text-white' 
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
                ? 'bg-v2-teal text-white' 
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
                    ? 'bg-v2-teal text-white' 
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
                    ? 'bg-v2-teal text-white' 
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
          <!-- Results Header with Controls -->
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
            <div>
              <h2 class="text-lg md:text-xl font-semibold text-gray-800">
                {{ getResultsTitle() }}
              </h2>
              <p class="text-sm text-gray-600 mt-1">
                {{ getTotalResultsText() }}
              </p>
              <!-- Active Category Indicator -->
              <div v-if="selectedCategory" class="mt-2">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-v2-teal text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.99 1.99 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  {{ selectedCategory }}
                  <button 
                    @click="handleCategorySelect('')"
                    class="ml-2 hover:bg-white hover:bg-opacity-20 rounded-full p-0.5 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              </div>
            </div>
            
            <!-- Controls Row -->
            <div class="flex flex-row gap-2 sm:gap-3 items-center flex-wrap">
              <!-- Items per page selector -->
              <div class="flex items-center gap-1 sm:gap-2">
                <label class="text-xs sm:text-sm text-gray-600 whitespace-nowrap">Afficher:</label>
                <select 
                  v-model="itemsPerPage"
                  @change="handleItemsPerPageChange"
                  class="appearance-none bg-white border border-gray-300 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 pr-6 sm:pr-8 text-xs sm:text-sm focus:ring-2 focus:ring-[#94B0B3] focus:border-[#94B0B3] transition-colors"
                >
                  <option value="12">12</option>
                  <option value="24">24</option>
                  <option value="48">48</option>
                  <option value="0">Tout</option>
                </select>
              </div>
              
              <!-- Sort Options -->
              <div class="flex items-center gap-1 sm:gap-2">
                <label class="text-xs sm:text-sm text-gray-600 whitespace-nowrap">Trier par:</label>
                <select 
                  v-model="sortBy"
                  @change="handleSort"
                  class="appearance-none bg-white border border-gray-300 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 pr-6 sm:pr-8 text-xs sm:text-sm focus:ring-2 focus:ring-[#94B0B3] focus:border-[#94B0B3] transition-colors"
                >
                  <option value="recent">Plus récent</option>
                  <option value="older">Plus ancien</option>
                  <option value="priceAsc">Prix croissant</option>
                  <option value="priceDesc">Prix décroissant</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Loading State -->
          <div v-if="isLoading" class="text-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#94B0B3] mx-auto"></div>
            <p class="text-gray-600 mt-4">Chargement des annonces...</p>
          </div>

          <!-- Listings Grid -->
          <div v-else-if="listings.length" class="space-y-6 mx-auto">
            <div class="grid gap-3 grid-cols-2 sm:gap-4 lg:grid-cols-3 px-2 sm:px-0 mx-auto">
              <div 
                v-for="listing in listings" 
                :key="listing._id" 
                @click="handleListingSelect(listing._id)"
                class="bg-white shadow-sm rounded-xl overflow-hidden cursor-pointer transition-shadow duration-300 group relative"
              >
                <img 
                  :src="listing.images && listing.images.length > 0 ? listing.images[0] : '/listings/placeholder-image.jpg'" 
                  :alt="listing.title" 
                  class="w-full h-40 object-cover rounded-t-xl transition-transform duration-300 group-hover:scale-110"
                >
                <div class="absolute top-2 right-2">
                  <span class="text-black px-2 py-0.5 rounded-full text-xs font-medium" style="background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(10px);">
                    {{ listing.mainCategory || 'Général' }}
                  </span>
                </div>
                <div class="p-3">
                  <h3 class="text-base font-semibold mb-1 line-clamp-1 text-gray-800">{{ listing.title }}</h3>
                  <p class="text-gray-600 mb-2 text-sm line-clamp-1 md:line-clamp-2">{{ listing.description.length > 80 ? listing.description.substring(0, 80) + '...' : listing.description }}</p>
                  <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                    <p class="text-base font-bold text-v2-teal whitespace-nowrap">{{ formatPrice(listing.price) }} FG</p>
                    <button 
                      @click.stop="handleListingSelect(listing._id)"
                      class="bg-[#94B0B3] text-white px-3 py-1 rounded-lg text-sm hover:bg-[#71A1A4] transition-colors w-full md:w-auto"
                      style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px);"
                    >
                      Détails
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Pagination Controls -->
            <div v-if="pagination.limit > 0" class="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-gray-200">
              <!-- Page Info -->
              <div class="text-sm text-gray-600">
                Page {{ pagination.currentPage }} sur {{ pagination.totalPages }}
                ({{ pagination.totalCount }} {{ pagination.totalCount === 1 ? 'résultat' : 'résultats' }})
              </div>
              
              <!-- Pagination Buttons -->
              <div class="flex items-center gap-2">
                <!-- Previous Button -->
                <button
                  @click="goToPage(pagination.currentPage - 1)"
                  :disabled="!pagination.hasPrevPage"
                  :class="[
                    'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    pagination.hasPrevPage
                      ? 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  ]"
                >
                  Précédent
                </button>
                
                <!-- Page Numbers -->
                <div class="flex items-center gap-1">
                  <button
                    v-for="page in getVisiblePages()"
                    :key="page"
                    @click="goToPage(page)"
                    :class="[
                      'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      page === pagination.currentPage
                        ? 'bg-v2-teal text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    ]"
                  >
                    {{ page }}
                  </button>
                </div>
                
                <!-- Next Button -->
                <button
                  @click="goToPage(pagination.currentPage + 1)"
                  :disabled="!pagination.hasNextPage"
                  :class="[
                    'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    pagination.hasNextPage
                      ? 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  ]"
                >
                  Suivant
                </button>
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
              class="bg-v2-teal text-white px-6 py-2.5 rounded-lg hover:bg-[#71A1A4] transition-colors font-medium"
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
import { ref, computed, onMounted, watch } from 'vue'
import { useListingsStore } from '~/store/listings'
import { useCategories } from '~/composables/useCategories'
import { storeToRefs } from 'pinia'

// Set page meta for v2 layout
definePageMeta({
  layout: 'v2'
})

// Store and composables
const listingsStore = useListingsStore()
const { listings, isLoading, pagination } = storeToRefs(listingsStore)
const { fetchListings, fetchListingsByCategory, searchListings } = listingsStore
const { getCategories, getCategoryIcon } = useCategories()

// Reactive data
const isSearchVisible = ref(false)
const selectedCategory = ref('')
const sortBy = ref('recent')
const itemsPerPage = ref(12)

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
         searchParams.value.minPrice !== null || 
         searchParams.value.maxPrice !== null ||
         selectedCategory.value !== ''
})

// Methods
const goBackToHome = async () => {
  await navigateTo('/', { external: true })
}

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

const getTotalResultsText = () => {
  const total = pagination.value.totalCount || listings.value.length
  if (pagination.value.limit > 0) {
    const start = (pagination.value.currentPage - 1) * pagination.value.limit + 1
    const end = Math.min(pagination.value.currentPage * pagination.value.limit, total)
    return `Affichage de ${start}-${end} sur ${total} ${total === 1 ? 'résultat' : 'résultats'}`
  }
  return `${total} ${total === 1 ? 'résultat trouvé' : 'résultats trouvés'}`
}

const getVisiblePages = () => {
  const current = pagination.value.currentPage
  const total = pagination.value.totalPages
  const pages = []
  
  // Show max 5 pages around current page
  const start = Math.max(1, current - 2)
  const end = Math.min(total, current + 2)
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
}

const getPaginationOptions = () => {
  return {
    page: pagination.value.currentPage,
    limit: parseInt(itemsPerPage.value),
    sortBy: sortBy.value
  }
}

const handleSearch = async () => {
  isSearchVisible.value = false
  
  // Clear category selection when searching with keywords
  if (searchParams.value.keyword) {
    selectedCategory.value = ''
    searchParams.value.category = ''
  }
  
  const options = getPaginationOptions()
  options.page = 1 // Reset to first page on search
  
  // Update URL with search parameter
  const router = useRouter()
  const route = useRoute()
  
  if (searchParams.value.keyword) {
    // Add search parameter to URL and remove category if present
    const newQuery = { ...route.query }
    newQuery.search = searchParams.value.keyword
    delete newQuery.category
    await router.replace({ query: newQuery })
  } else {
    // Remove search parameter from URL if search is empty
    const newQuery = { ...route.query }
    delete newQuery.search
    await router.replace({ query: newQuery })
  }
  
  // If we have search parameters, use search endpoint
  if (searchParams.value.keyword || searchParams.value.minPrice || searchParams.value.maxPrice) {
    await searchListings(searchParams.value, options)
  } else if (selectedCategory.value) {
    // If only category is selected, use category endpoint
    await fetchListingsByCategory(selectedCategory.value, options)
  } else {
    // No filters, fetch all listings
    await fetchListings(options)
  }
}

const handleCategorySelect = async (category) => {
  selectedCategory.value = category
  
  // Clear search parameters when selecting a category
  searchParams.value = {
    keyword: '',
    category: category,
    minPrice: null,
    maxPrice: null
  }
  
  // Close mobile search if open
  isSearchVisible.value = false
  
  const options = getPaginationOptions()
  options.page = 1 // Reset to first page on category change
  
  if (category) {
    await fetchListingsByCategory(category, options)
  } else {
    await fetchListings(options)
  }
}

const handleListingSelect = (listingId) => {
  navigateTo(`/listings/${listingId}`)
}

const handleSort = async () => {
  const options = getPaginationOptions()
  options.page = 1 // Reset to first page on sort change
  
  // Determine which endpoint to use based on current state
  if (searchParams.value.keyword || searchParams.value.minPrice || searchParams.value.maxPrice) {
    // Use search endpoint if we have search parameters
    await searchListings(searchParams.value, options)
  } else if (selectedCategory.value) {
    // Use category endpoint if only category is selected
    await fetchListingsByCategory(selectedCategory.value, options)
  } else {
    // No filters, fetch all listings
    await fetchListings(options)
  }
}

const handleItemsPerPageChange = async () => {
  const options = getPaginationOptions()
  options.page = 1 // Reset to first page on items per page change
  
  // Determine which endpoint to use based on current state
  if (searchParams.value.keyword || searchParams.value.minPrice || searchParams.value.maxPrice) {
    // Use search endpoint if we have search parameters
    await searchListings(searchParams.value, options)
  } else if (selectedCategory.value) {
    // Use category endpoint if only category is selected
    await fetchListingsByCategory(selectedCategory.value, options)
  } else {
    // No filters, fetch all listings
    await fetchListings(options)
  }
}

const goToPage = async (page) => {
  if (page < 1 || page > pagination.value.totalPages) return
  
  const options = getPaginationOptions()
  options.page = page
  
  // Determine which endpoint to use based on current state
  if (searchParams.value.keyword || searchParams.value.minPrice || searchParams.value.maxPrice) {
    // Use search endpoint if we have search parameters
    await searchListings(searchParams.value, options)
  } else if (selectedCategory.value) {
    // Use category endpoint if only category is selected
    await fetchListingsByCategory(selectedCategory.value, options)
  } else {
    // No filters, fetch all listings
    await fetchListings(options)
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
  sortBy.value = 'recent'
  itemsPerPage.value = 12
  isSearchVisible.value = false
  
  const options = getPaginationOptions()
  options.page = 1
  await fetchListings(options)
  
  // Update URL to remove all query parameters
  const router = useRouter()
  await router.replace({ query: {} })
}

// Lifecycle
onNuxtReady(async () => {
  // Check for category parameter in URL
  const route = useRoute()
  const router = useRouter()
  const options = getPaginationOptions()
  
  // Check for search query parameter from header search
  if (route.query.search) {
    const decodedSearch = decodeURIComponent(route.query.search)
    searchParams.value.keyword = decodedSearch
    await searchListings(searchParams.value, options)
  } else if (route.query.category) {
    const decodedCategory = decodeURIComponent(route.query.category)
    selectedCategory.value = decodedCategory
    searchParams.value.category = decodedCategory
    await fetchListingsByCategory(decodedCategory, options)
  } else {
    await fetchListings(options)
  }
})

// Watch for category changes to update URL
watch(selectedCategory, async (newCategory, oldCategory) => {
  // Only update URL if the change wasn't triggered by URL navigation
  if (newCategory !== oldCategory) {
    const router = useRouter()
    const route = useRoute()
    
    if (newCategory) {
      // Update URL with category parameter
      if (route.query.category !== newCategory) {
        await router.replace({ query: { category: newCategory } })
      }
    } else {
      // Remove category parameter from URL
      if (route.query.category) {
        const newQuery = { ...route.query }
        delete newQuery.category
        await router.replace({ query: newQuery })
      }
    }
  }
})

// Watch for route query changes to handle direct URL navigation
watch(() => useRoute().query, async (newQuery, oldQuery) => {
  const options = getPaginationOptions()
  options.page = 1
  
  // Handle search parameter changes
  if (newQuery.search !== oldQuery.search) {
    if (newQuery.search) {
      const decodedSearch = decodeURIComponent(newQuery.search)
      searchParams.value.keyword = decodedSearch
      selectedCategory.value = ''
      searchParams.value.category = ''
      await searchListings(searchParams.value, options)
    } else if (!newQuery.category) {
      // If no search and no category, fetch all listings
      searchParams.value.keyword = ''
      await fetchListings(options)
    }
  }
  
  // Handle category parameter changes
  if (newQuery.category !== oldQuery.category) {
    if (newQuery.category) {
      const decodedCategory = decodeURIComponent(newQuery.category)
      selectedCategory.value = decodedCategory
      searchParams.value.category = decodedCategory
      searchParams.value.keyword = ''
      await fetchListingsByCategory(decodedCategory, options)
    } else if (!newQuery.search) {
      // If no category and no search, fetch all listings
      selectedCategory.value = ''
      searchParams.value.category = ''
      await fetchListings(options)
    }
  }
}, { deep: true })

useHead({
  title: 'Produits & Services - Kadeel',
  meta: [
    { name: 'description', content: 'Produits et services sur Kadeel' }
  ]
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