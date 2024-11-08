import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useApi } from '~/composables/useApi'

export const useListingsStore = defineStore('listings', () => {
  // State as refs for better reactivity
  const listings = ref([])
  const featuredListings = ref([])
  const isLoading = ref(true)
  const error = ref(null)

  const { get, post } = useApi()

  // Actions
  const fetchListings = async () => {
    isLoading.value = true
    error.value = null
    
    try {
      const { data, error: apiError } = await get('/listings')
      if (apiError.value) throw apiError.value
      
      listings.value = data.value
    } catch (err) {
      console.error('Failed to fetch listings:', err)
      error.value = err.message || 'Une erreur est survenue lors du chargement des annonces.'
    } finally {
      isLoading.value = false
    }
  }

  const searchListings = async (searchParams) => {
    isLoading.value = true
    error.value = null
    
    try {
      const { data, error: apiError } = await get('/listings/search', { params: searchParams})
      if (apiError.value) throw apiError.value
      listings.value = data.value
    } catch (err) {
      console.error('Failed to search listings:', err)
      error.value = err.message || 'Une erreur est survenue lors de la recherche.'
    } finally {
      isLoading.value = false
    }
  }

  const fetchListingsByCategory = async (category) => {
    isLoading.value = true
    error.value = null
    
    try {
      // If no category is selected, fetch all listings
      if (!category) {
        return await fetchListings()
      }

      const { data, error: apiError } = await get('/listings/search', { 
        params: { mainCategory: category } 
      })
      if (apiError.value) throw apiError.value
      
      listings.value = data.value
    } catch (err) {
      console.error('Failed to fetch listings by category:', err)
      error.value = err.message || 'Une erreur est survenue lors du filtrage par catégorie.'
    } finally {
      isLoading.value = false
    }
  }

  const createListing = async (listingData) => {
    isLoading.value = true
    error.value = null
    
    try {
      const { data, error: apiError } = await post('/listings', listingData)
      if (apiError.value) throw apiError.value
      
      // Add the new listing to the start of the array
      listings.value = [data.value, ...listings.value]
      return data.value
    } catch (err) {
      console.error('Failed to create listing:', err)
      error.value = err.message || 'Une erreur est survenue lors de la création de l\'annonce.'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // Getters as computed properties
  const filteredListings = computed(() => listings.value)
  
  return {
    // State
    listings,
    featuredListings,
    isLoading,
    error,
    
    // Actions
    fetchListings,
    searchListings,
    fetchListingsByCategory,
    createListing,
    
    // Getters
    filteredListings,
  }
})