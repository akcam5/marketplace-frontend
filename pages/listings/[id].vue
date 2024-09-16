<template>
    <div v-if="listing" class="container mx-auto px-4 py-8">
      <div class="flex flex-wrap -mx-4">
        <div class="w-full md:w-1/2 px-4 mb-8">
          <div class="relative" style="padding-bottom: 100%;">
            <img :src="listing.images[currentImage] || '/placeholder-image.jpg'" 
                 :alt="listing.title"
                 class="absolute inset-0 w-full h-full object-cover rounded-lg shadow-md">
          </div>
          <div class="flex mt-4 space-x-2 overflow-x-auto">
            <img v-for="(image, index) in listing.images" 
                 :key="index" 
                 :src="image" 
                 @click="currentImage = index"
                 class="w-20 h-20 object-cover rounded cursor-pointer"
                 :class="{ 'border-2 border-blue-500': currentImage === index }">
          </div>
        </div>
        <div class="w-full md:w-1/2 px-4">
          <h1 class="text-3xl font-bold mb-4">{{ listing.title }}</h1>
          <p class="text-2xl font-bold text-blue-600 mb-4">{{ listing.price }} €</p>
          <p class="text-gray-600 mb-4">{{ listing.description }}</p>
          <p class="mb-2"><strong>Catégorie:</strong> {{ listing.mainCategory }}</p>
          <p class="mb-2"><strong>Sous-catégorie:</strong> {{ listing.subCategory }}</p>
          <p class="mb-4"><strong>Vendeur:</strong> {{ listing.createdBy.name }}</p>
          <button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Contacter le vendeur
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import { useApi } from '~/composables/useApi'
  
  const route = useRoute()
  const { get } = useApi()
  
  const listing = ref(null)
  const currentImage = ref(0)
  
  onMounted(async () => {
    try {
      const response = await get(`/api/listings/${route.params.id}`)
      listing.value = response.data
    } catch (error) {
      console.error('Erreur lors du chargement de l\'annonce:', error)
    }
  })
  </script>