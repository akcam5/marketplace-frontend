<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold mb-2">Bienvenue sur Guinea Marketplace</h1>
    <p class="text-xl text-gray-600 mb-8">Découvrez des trésors uniques de la Guinée, directement de vendeurs locaux.
    </p>


    <!-- Bouton de création d'annonce -->
    <div class="mb-8">
      <button @click="navigateToCreateListing"
        class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
        Créer une annonce
      </button>
    </div>

    <!-- Carrousel d'images -->
    <div class="mb-12">
      <AutoCarousel :images="carouselImages" />
    </div>

    <!-- Composant de recherche -->
    <SearchFilter @search="handleSearch" class="mb-6" />

    <div class="flex flex-col md:flex-row md:space-x-8">
      <!-- Liste des catégories -->
      <div class="w-full md:w-1/4 mb-8 md:mb-0">
        <h2 class="text-2xl font-semibold mb-4">Catégories</h2>
        <CategoryList @select="handleCategorySelect" :selectedCategory="selectedCategory" />
      </div>

      <!-- Liste des annonces -->
      <div class="w-full md:w-3/4">
        <h2 class="text-2xl font-semibold mb-4">Annonces</h2>
        <div v-if="isLoading">Chargement des annonces...</div>
        <ListingList v-else-if="listings.length" :listings="listings" @select="handleListingSelect" />
        <div v-else>Aucune annonce trouvée.</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import SearchFilter from '~/components/SearchFilter.vue'
import CategoryList from '~/components/CategoryList.vue'
import ListingList from '~/components/ListingList.vue'
import AutoCarousel from '~/components/AutoCarousel.vue'
import { useApi } from '~/composables/useApi'

const { get } = useApi()

const listings = ref([])
const isLoading = ref(true)
const error = ref(null)
const selectedCategory = ref('')

// TODO: Trouver un moyen d'automatiser l'ajout des images du carousel
const carouselImages = ref([
  '/images/placeholder-carousel-image1.jpg',
  '/images/placeholder-carousel-image2.jpg',
  '/images/placeholder-carousel-image3.jpg',
  '/images/placeholder-carousel-image4.jpg',
  '/images/placeholder-carousel-image5.jpg',
  '/images/placeholder-carousel-image6.jpg'
])

const fetchListings = async () => {
  isLoading.value = true
  error.value = null
  try {
    const { data } = await get('/listings')
    listings.value = data._rawValue
  } catch (err) {
    console.error('Error fetching listings:', err)
    error.value = err.message || 'Une erreur est survenue lors du chargement des annonces'
  } finally {
    isLoading.value = false
  }
}

onMounted(async () => {
  await fetchListings()
})

const handleSearch = async (searchParams) => {
  isLoading.value = true
  error.value = null
  try {
    const { data } = await get('/listings/search', { params: searchParams })
    listings.value = data._rawValue
  } catch (err) {
    console.error('Error searching listings:', err)
    error.value = err.message || 'Erreur lors de la recherche'
  } finally {
    isLoading.value = false
  }
}

const handleCategorySelect = async (category) => {
  selectedCategory.value = category
  isLoading.value = true
  error.value = null
  try {
    if (category === '') {
      // Si "Toutes les catégories" est sélectionné, récupérer toutes les annonces
      await fetchListings()
    } else {
      // Sinon, filtrer par catégorie
      const { data } = await get('/listings/search', { params: { mainCategory: category } })
      listings.value = data._rawValue
    }
  } catch (err) {
    console.error('Error filtering by category:', err)
    error.value = err.message || 'Erreur lors du filtrage par catégorie'
  } finally {
    isLoading.value = false
  }
}

const handleListingSelect = (listingId) => {
  navigateTo(`/listings/${listingId}`)
}

const navigateToCreateListing = () => {
  navigateTo('/create-listing')
}
</script>