<template>
    <div v-if="listing" class="container mx-auto px-4 py-8">
      <!-- Minimalist Return button -->
      <button @click="goBack" class="mb-6 text-gray-600 hover:text-gray-900 transition-colors duration-200 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Retour
      </button>
  
      <div class="flex flex-wrap -mx-4">
        <div class="w-full md:w-1/2 px-4 mb-8">
          <div class="relative" style="padding-bottom: 100%;">
            <img :src="listing.images[currentImage] || 'placeholder-image.jpg'" 
                 :alt="listing.title"
                 @click="openCarousel(currentImage)"
                 class="absolute inset-0 w-full h-full object-cover rounded-lg shadow-md cursor-pointer">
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
          <p class="text-2xl font-bold text-blue-600 mb-4">{{ listing.price }} Francs guinéens</p>
          <p class="text-gray-600 mb-4">{{ listing.description }}</p>
          <p class="mb-2"><strong>Catégorie:</strong> {{ listing.mainCategory }}</p>
          <p class="mb-2"><strong>Sous-catégorie:</strong> {{ listing.subCategory }}</p>
          <p class="mb-4"><strong>Vendeur:</strong> {{ listing.createdBy.name }}</p>
          <button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Contacter le vendeur
          </button>
        </div>
      </div>
  
      <ImageCarouselModal 
        :images="listing.images"
        :initialIndex="carouselIndex"
        :isOpen="isCarouselOpen"
        @close="closeCarousel"
      />
    </div>
  </template>
  
  <script setup>
  import { ref, onBeforeMount } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { useApi } from '~/composables/useApi'
  import ImageCarouselModal from '~/components/ImageCarouselModal.vue'
  
  const route = useRoute()
  const router = useRouter()
  const { get } = useApi()
  
  const listing = ref(null)
  const currentImage = ref(0)
  const isCarouselOpen = ref(false)
  const carouselIndex = ref(0)
  
  onBeforeMount(async () => {
    try {
      const { data } = await get(`/listings/${route.params.id}`)
      listing.value = data._rawValue
    } catch (error) {
      console.error('Erreur lors du chargement de l\'annonce:', error)
    }
  })
  
  const goBack = () => {
    if (window.history.length > 2) {
      router.go(-1)
    } else {
      router.push('/')
    }
  }
  
  const openCarousel = (index) => {
    carouselIndex.value = index
    isCarouselOpen.value = true
  }
  
  const closeCarousel = () => {
    isCarouselOpen.value = false
  }
  </script>