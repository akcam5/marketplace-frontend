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
  
  // Pagination state
  const pagination = ref({
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    hasNextPage: false,
    hasPrevPage: false,
    limit: 0
  })
  const currentSortBy = ref('recent')

  const { get, post, put, delete:del } = useApi()

  // Helper function to handle API response format
  const handleListingsResponse = (data) => {
    if (data && typeof data === 'object' && data.listings) {
      // Paginated response format
      listings.value = data.listings
      pagination.value = data.pagination
      currentSortBy.value = data.sortBy || 'recent'
    } else if (Array.isArray(data)) {
      // Legacy response format (array of listings)
      listings.value = data
      // Reset pagination for non-paginated responses
      pagination.value = {
        currentPage: 1,
        totalPages: 1,
        totalCount: data.length,
        hasNextPage: false,
        hasPrevPage: false,
        limit: 0
      }
    } else {
      listings.value = []
    }
  }

  // Actions
  const fetchListings = async (options = {}) => {
    isLoading.value = true
    error.value = null
    
    try {
      const params = {}
      
      // Add pagination parameters if specified
      if (options.page) params.page = options.page
      if (options.limit) params.limit = options.limit
      if (options.sortBy) params.sortBy = options.sortBy
      
      const { data, error: apiError } = await get('/listings', { params })
      if (apiError.value) throw apiError.value
      
      handleListingsResponse(data.value)
    } catch (err) {
      console.error('Failed to fetch listings:', err)
      error.value = err.message || 'Une erreur est survenue lors du chargement des annonces.'
    } finally {
      isLoading.value = false
    }
  }

  const searchListings = async (searchParams, options = {}) => {
    isLoading.value = true
    error.value = null
    
    try {
      const params = { ...searchParams }
      
      // Add pagination parameters if specified
      if (options.page) params.page = options.page
      if (options.limit) params.limit = options.limit
      if (options.sortBy) params.sortBy = options.sortBy
      
      const { data, error: apiError } = await get('/listings/search', { params })
      if (apiError.value) throw apiError.value
      
      handleListingsResponse(data.value)
    } catch (err) {
      console.error('Failed to search listings:', err)
      error.value = err.message || 'Une erreur est survenue lors de la recherche.'
    } finally {
      isLoading.value = false
    }
  }

  const fetchListingsByCategory = async (category, options = {}) => {
    isLoading.value = true
    error.value = null
    
    try {
      // If no category is selected, fetch all listings
      if (!category) {
        return await fetchListings(options)
      }

      const params = { mainCategory: category }
      
      // Add pagination parameters if specified
      if (options.page) params.page = options.page
      if (options.limit) params.limit = options.limit
      if (options.sortBy) params.sortBy = options.sortBy
      
      const { data, error: apiError } = await get('/listings/search', { params })
      if (apiError.value) throw apiError.value
      
      handleListingsResponse(data.value)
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
    pagination,
    currentSortBy,
    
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