import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useApi } from '~/composables/useApi'

export const useListingsStore = defineStore('listings', () => {
  // State as refs for better reactivity
  const listings = ref([])
  const recentListings = ref([])
  const sellerInfo = ref(null)
  const featuredListings = ref([])
  const isLoading = ref(true)
  const error = ref(null)

  const { get, post, put, delete:del } = useApi()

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
      console.error('Erreur lors du chargement des annonces par catégorie:', err)
      error.value = err.message || 'Une erreur est survenue lors du filtrage par catégorie.'
    } finally {
      isLoading.value = false
    }
  }

  const fetchSellerListings = async (sellerId) => {
    isLoading.value = true
    error.value = null
    
    try {
      const { data, error: apiError } = await get(`/listings/seller/${sellerId}`)
      if (apiError.value) throw apiError.value
      
      listings.value = data.value.listings
      sellerInfo.value = data.value.seller
    } catch (err) {
      console.error('Erreur lors du chargement des annonces du vendeur', err)
      error.value = err.message || 'Une erreur est survenue lors du chargement des annonces du vendeur.'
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

  const updateListing = async (id, { title, description, price, mainCategory, subCategory, subSubCategory }) => {
    isLoading.value = true
    error.value = null
    
    try {
      const { data, error: apiError } = await put(`/listings/${id}`, {
        title,
        description, 
        price,
        mainCategory,
        subCategory,
        subSubCategory
      })
      
      if (apiError.value) throw apiError.value
      return data.value
    } catch (err) {
      error.value = "Erreur lors de la mise à jour de l'annonce"
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  const updateListingImages = async (id, { imagesToAdd, imagesToRemove }) => {
    isLoading.value = true
    error.value = null
    
    try {
      const { data, error: apiError } = await put(`/listings/${id}/images`, {
        imagesToAdd,
        imagesToRemove
      })
      
      if (apiError.value) throw apiError.value
      return data.value
    } catch (err) {
      error.value = "Erreur lors de la mise à jour des images"
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  const deleteListing = async (id) => {
    try {
      await del(`/listings/${id}`)
      listings.value = listings.value.filter(listing => listing._id !== id)
    } catch (err) {
      error.value = "Erreur lors de la suppression de l'annonce"
      throw err
    }
  }

  const fetchRecentListings = async () => {
    isLoading.value = true
    error.value = null
    
    try {
      const { data, error: apiError } = await get('/listings/recent')
      if (apiError.value) throw apiError.value
      
      recentListings.value = data.value
    } catch (err) {
      console.error('Failed to fetch recent listings:', err)
      error.value = err.message || 'Une erreur est survenue lors du chargement des annonces récentes.'
    } finally {
      isLoading.value = false
    }
  }

  // Getters as computed properties
  const filteredListings = computed(() => listings.value)
  
  return {
    // State
    listings,
    recentListings,
    sellerInfo,
    featuredListings,
    isLoading,
    error,
    
    // Actions
    fetchListings,
    searchListings,
    fetchListingsByCategory,
    fetchSellerListings,
    fetchRecentListings,
    createListing,
    updateListing,
    updateListingImages,
    deleteListing,
    
    // Getters
    filteredListings,
  }
})