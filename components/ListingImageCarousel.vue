<!-- components/SimpleCarousel.vue -->
<template>
    <div class="relative w-full">
      <!-- Main Image Container -->
      <div class="relative custom-image-container">
        <div 
          class="absolute inset-0 overflow-hidden rounded-lg"
          @touchstart="handleTouchStart"
          @touchmove="handleTouchMove"
          @touchend="handleTouchEnd"
        >
          <div
            class="flex transition-transform duration-300 ease-out h-full"
            :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
          >
            <div
              v-for="(image, index) in images"
              :key="index"
              class="flex-shrink-0 w-full h-full relative cursor-pointer"
              @click="$emit('click-image', index)"
            >
              <img
                :src="image"
                :alt="`Image ${index + 1}`"
                class="w-full h-full object-cover"
                :class="{ 'opacity-75': listingState !== 'active' }"
                draggable="false"
              />
            </div>
          </div>
  
          <!-- State Overlay -->
          <div 
            v-if="listingState !== 'active'"
            class="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <span 
              class="px-6 py-2 text-xl font-bold rounded-full transform rotate-45"
              :class="{
                'bg-yellow-500 text-white': listingState === 'onhold',
                'bg-red-500 text-white': listingState === 'sold'
              }"
            >
              {{ listingState === 'onhold' ? 'En attente' : 'Vendu' }}
            </span>
          </div>
  
          <!-- Navigation Buttons -->
          <button
            v-if="images.length > 1 && currentSlide > 0"
            @click.stop="previousSlide"
            class="absolute left-1.5 md:left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1.5 md:p-2 rounded-full hover:bg-black/70 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            v-if="images.length > 1 && currentSlide < images.length - 1"
            @click.stop="nextSlide"
            class="absolute right-1.5 md:right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1.5 md:p-2 rounded-full hover:bg-black/70 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
  
          <!-- Image Counter -->
          <div class="absolute top-3 md:top-4 right-3 md:right-4 bg-black/50 text-white px-2 md:px-3 py-0.5 md:py-1 rounded-full text-xs md:text-sm">
            {{ currentSlide + 1 }} / {{ images.length }}
          </div>
        </div>
      </div>
  
      <!-- Thumbnails -->
      <div class="flex justify-center mt-3 md:mt-4 gap-1.5 md:gap-2 px-2 md:px-4">
        <img 
          v-for="(image, index) in images" 
          :key="index" 
          :src="image" 
          @click.stop="currentSlide = index"
          class="thumbnail-image object-cover rounded cursor-pointer transition-all duration-200"
          :class="{ 
            'ring-2 ring-v2-teal ring-offset-2': currentSlide === index,
            'opacity-75 hover:opacity-100': currentSlide !== index,
            'opacity-75': listingState !== 'active'
          }"
          draggable="false"
        />
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  
  const props = defineProps({
    images: {
      type: Array,
      required: true
    },
    listingState: {
      type: String,
      default: 'active'
    }
  })
  
  defineEmits(['click-image'])
  
  const currentSlide = ref(0)
  const touchStartX = ref(0)
  const touchEndX = ref(0)
  let isDragging = false
  let startTranslate = 0
  const containerRef = ref(null)
  
  const handleTouchStart = (event) => {
    isDragging = true
    touchStartX.value = event.touches[0].clientX
    touchEndX.value = event.touches[0].clientX
    startTranslate = -currentSlide.value * 100
  }
  
  const handleTouchMove = (event) => {
    if (!isDragging) return
    
    touchEndX.value = event.touches[0].clientX
    event.preventDefault()
  }
  
  const handleTouchEnd = () => {
    if (!isDragging) return
  
    const swipeDistance = touchStartX.value - touchEndX.value
    const minSwipeDistance = 50
  
    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0 && currentSlide.value < props.images.length - 1) {
        nextSlide()
      } else if (swipeDistance < 0 && currentSlide.value > 0) {
        previousSlide()
      }
    }
  
    isDragging = false
  }
  
  const nextSlide = () => {
    if (currentSlide.value < props.images.length - 1) {
      currentSlide.value++
    }
  }
  
  const previousSlide = () => {
    if (currentSlide.value > 0) {
      currentSlide.value--
    }
  }
  </script>
  
  <style scoped>
  .transition-transform {
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }

  .custom-image-container {
    width: 320px;
    height: 300px;
    max-width: 100%;
    margin: 0 auto;
  }

  @media (min-width: 768px) {
    .custom-image-container {
      width: 550px;
      height: 500px;
    }
  }

  /* Thumbnails */
  .thumbnail-image {
    width: 22vw;
    height: 22vw;
    max-width: 90px;
    max-height: 90px;
  }

  @media (min-width: 768px) {
    .thumbnail-image {
      width: 80px;
      height: 80px;
    }
  }
  </style>