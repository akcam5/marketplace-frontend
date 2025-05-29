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
      <div class="mt-3 md:mt-4 px-2 md:px-0">
        <div 
          class="flex gap-2 md:gap-3 justify-start overflow-x-auto scrollbar-hide max-w-[344px] md:max-w-[574px] mx-auto py-3 px-3"
          style="scroll-behavior: smooth;"
        >
          <div
            v-for="(image, index) in images" 
            :key="index" 
            @click.stop="scrollToThumbnail(index)"
            class="thumbnail-image object-cover rounded-lg cursor-pointer transition-all duration-300 ease-out flex-shrink-0 relative overflow-hidden"
            :class="{ 
              'ring-2 ring-v2-teal ring-offset-2 scale-110 shadow-lg z-10': currentSlide === index,
              'hover:scale-105 hover:shadow-md': currentSlide !== index,
              'opacity-60': listingState !== 'active'
            }"
            :ref="el => { if (el) thumbnailRefs[index] = el }"
          >
            <img 
              :src="image" 
              :alt="`Thumbnail ${index + 1}`"
              class="w-full h-full object-cover"
              draggable="false"
            />
            <!-- Dark overlay for inactive thumbnails -->
            <div 
              v-if="currentSlide !== index"
              class="absolute inset-0 bg-black bg-opacity-40 rounded-lg transition-all duration-300 ease-out hover:bg-opacity-20"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, nextTick } from 'vue'
  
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
  const thumbnailRefs = ref([])
  let isDragging = false
  let startTranslate = 0
  const containerRef = ref(null)
  
  const scrollToThumbnail = async (index) => {
    currentSlide.value = index
    
    // Wait for DOM update
    await nextTick()
    
    // Scroll the thumbnail into view on all screen sizes
    if (thumbnailRefs.value[index]) {
      const thumbnail = thumbnailRefs.value[index]
      const container = thumbnail.parentElement
      
      if (container) {
        // Add a small delay to ensure the scale transition has started
        setTimeout(() => {
          const thumbnailRect = thumbnail.getBoundingClientRect()
          const containerRect = container.getBoundingClientRect()
          
          // Calculate scroll position to center the active thumbnail
          const thumbnailCenter = thumbnail.offsetLeft + (thumbnail.offsetWidth / 2)
          const containerCenter = containerRect.width / 2
          const scrollLeft = thumbnailCenter - containerCenter
          
          container.scrollTo({
            left: Math.max(0, scrollLeft),
            behavior: 'smooth'
          })
        }, 50)
      }
    }
  }
  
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
      scrollToThumbnail(currentSlide.value + 1)
    }
  }
  
  const previousSlide = () => {
    if (currentSlide.value > 0) {
      scrollToThumbnail(currentSlide.value - 1)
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

  /* Hide scrollbar for webkit browsers */
  .scrollbar-hide {
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
  }
  
  .scrollbar-hide::-webkit-scrollbar {
    display: none;  /* Chrome, Safari and Opera */
  }

  /* Thumbnails */
  .thumbnail-image {
    width: 18vw;
    height: 18vw;
    max-width: 60px;
    max-height: 60px;
    transform-origin: center;
  }

  @media (min-width: 768px) {
    .thumbnail-image {
      width: 65px;
      height: 65px;
      min-width: 65px;
    }
  }

  /* All scaling is done via transform to prevent layout shifts */
  .thumbnail-image:hover {
    transform: scale(1.05);
  }
  
  /* Active thumbnail gets larger scale */
  .thumbnail-image.scale-110 {
    transform: scale(1.1);
  }
  
  .thumbnail-image.scale-110:hover {
    transform: scale(1.15);
  }
  </style>