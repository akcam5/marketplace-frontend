<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold mb-8">Bienvenue sur notre Marketplace</h1>
    
    <!-- Composant de recherche -->
    <SearchFilter @search="handleSearch" />
    
    <div class="flex mt-8">
      <!-- Liste des catégories -->
      <div class="w-1/4 pr-4">
        <h2 class="text-2xl font-semibold mb-4">Catégories</h2>
        <CategoryList @select="handleCategorySelect" />
      </div>
      
      <!-- Liste des annonces -->
      <div class="w-3/4">
        <h2 class="text-2xl font-semibold mb-4">Annonces</h2>
        <div v-if="isLoading">Chargement des annonces...</div>
        <div v-else-if="error">Une erreur s'est produite : {{ error }}</div>
        <ListingList v-else :listings="listings" @select="handleListingSelect" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SearchFilter from '~/components/SearchFilter.vue'
import CategoryList from '~/components/CategoryList.vue'
import ListingList from '~/components/ListingList.vue'
import { useApi } from '~/composables/useApi'

const router = useRouter()
const { get } = useApi()

const listings = ref([])
const isLoading = ref(true)
const error = ref(null)

// Fonction pour charger les annonces
const fetchListings = async () => {
  isLoading.value = true
  error.value = null
  try {
    const response = await get('/listings')
    listings.value = response.data
  } catch (err) {
    error.value = err.message || 'Une erreur est survenue'
  } finally {
    isLoading.value = false
  }
}

// Charger les annonces au montage du composant
fetchListings()

console.log("listings returned", listings.value)

const handleSearch = async (searchParams) => {
  isLoading.value = true
  error.value = null
  try {
    const response = await get('/listings/search', { params: searchParams })
    listings.value = response.data
  } catch (err) {
    error.value = err.message || 'Erreur lors de la recherche'
  } finally {
    isLoading.value = false
  }
}

const handleCategorySelect = async (category) => {
  isLoading.value = true
  error.value = null
  try {
    const response = await get('/listings/search', { params: { mainCategory: category } })
    listings.value = response.data
  } catch (err) {
    error.value = err.message || 'Erreur lors du filtrage par catégorie'
  } finally {
    isLoading.value = false
  }
}

const handleListingSelect = (listingId) => {
  router.push(`/listings/${listingId}`)
}
</script>