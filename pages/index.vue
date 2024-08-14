<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold mb-4">Welcome to our Marketplace</h1>
    <p class="text-xl mb-8">Find great deals on the items you love!</p>
    <NuxtLink to="/search" class="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
      Start Browsing
    </NuxtLink>
    <div v-if="featuredListings.length > 0" class="mt-12">
      <h2 class="text-2xl font-semibold mb-4">Featured Listings</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="listing in featuredListings" :key="listing.id" class="bg-white rounded-lg shadow-md p-4">
          <img :src="listing.image" :alt="listing.title" class="w-full h-48 object-cover rounded mb-4">
          <h3 class="text-lg font-semibold mb-2">{{ listing.title }}</h3>
          <p class="text-gray-600 mb-2">{{ listing.description }}</p>
          <p class="text-lg font-bold text-indigo-600">{{ listing.price }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useApi } from '~/composables/useApi'

const { get } = useApi()
const featuredListings = ref([])

onMounted(async () => {
  try {
    const response = await get('/api/listings/featured')
    featuredListings.value = response.listings
  } catch (error) {
    console.error('Failed to fetch featured listings:', error)
  }
})
</script>