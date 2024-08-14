import { defineStore } from 'pinia'
import { useApi } from '~/composables/useApi'

export const useListingsStore = defineStore('listings', {
  state: () => ({
    listings: [],
    featuredListings: [],
    isLoading: false,
    error: null
  }),
  
  actions: {
    setListings(listings) {
      this.listings = listings
    },
    
    setFeaturedListings(featuredListings) {
      this.featuredListings = featuredListings
    },
    
    setLoading(status) {
      this.isLoading = status
    },
    
    setError(error) {
      this.error = error
    },
    
    async fetchListings() {
      this.setLoading(true)
      this.setError(null)
      const { get } = useApi()
      
      try {
        const { data, error } = await get('/api/listings')
        if (error.value) throw error.value
        
        if (data.value) {
          this.setListings(data.value)
        }
      } catch (err) {
        console.error('Failed to fetch listings:', err)
        this.setError('Failed to fetch listings. Please try again.')
      } finally {
        this.setLoading(false)
      }
    },
    
    async fetchFeaturedListings() {
      this.setLoading(true)
      this.setError(null)
      const { get } = useApi()
      
      try {
        const { data, error } = await get('/api/listings/featured')
        if (error.value) throw error.value
        
        if (data.value) {
          this.setFeaturedListings(data.value)
        }
      } catch (err) {
        console.error('Failed to fetch featured listings:', err)
        this.setError('Failed to fetch featured listings. Please try again.')
      } finally {
        this.setLoading(false)
      }
    },
    
    async createListing(listingData) {
      this.setLoading(true)
      this.setError(null)
      const { post } = useApi()
      
      try {
        const { data, error } = await post('/api/listings', listingData)
        if (error.value) throw error.value
        
        if (data.value) {
          // Optionally update the listings array with the new listing
          this.listings.push(data.value)
        }
        return data.value
      } catch (err) {
        console.error('Failed to create listing:', err)
        this.setError('Failed to create listing. Please try again.')
        throw err
      } finally {
        this.setLoading(false)
      }
    }
  },
  
  getters: {
    getListingById: (state) => (id) => {
      return state.listings.find(listing => listing.id === id)
    },
    
    getFeaturedListings: (state) => {
      return state.featuredListings
    },
    
    isListingsLoading: (state) => {
      return state.isLoading
    },
    
    getListingsError: (state) => {
      return state.error
    }
  }
})