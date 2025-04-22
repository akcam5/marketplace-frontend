<template>
  <div class="my-12 full-width-container">
    <div class="content-wrapper">
      <div class="flex items-center justify-between mb-6">
        <h2 class="section-title">Les tendances <span class="section-title-highlight">du moment !</span></h2>
        <a href="#" class="section-link text-[#94B0B3] text-base underline">Voir tout</a>
      </div>

      <div v-if="isLoading" class="text-center py-8">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
      </div>

      <div v-else-if="recentListings.length" class="relative">
        <!-- Slider container -->
        <div class="flex flex-col">
          <div 
            ref="sliderContainer" 
            class="overflow-x-auto pb-1 hide-scrollbar-mobile cursor-grab active:cursor-grabbing overflow-visible full-width-slider" 
            @scroll="checkScrollPosition"
            @mousedown="startDrag"
            @mousemove="onDrag"
            @mouseup="stopDrag"
            @mouseleave="stopDrag"
            @touchstart.passive="startDrag"
            @touchmove.passive="onDrag"
            @touchend.passive="stopDrag"
          >
            <div class="relative flex gap-4 md:gap-6 min-w-max pt-2 pb-4 slider-inner">
              <div 
                v-for="listing in recentListings" 
                :key="listing._id" 
                class="product-card"
              >
                <div class="image-container">
                  <img 
                    :src="listing.images && listing.images.length > 0 ? listing.images[0] : '/listings/placeholder-image.jpg'" 
                    :alt="listing.title" 
                    class="product-image"
                  />
                </div>
                
                <div class="contact-button-container">
                  <div class="contact-button flex items-center justify-center text-white my-4">
                    Contactez le vendeur
                  </div>
                </div>
                
                <div class="product-info">
                  <div class="flex justify-between items-start">
                    <div>
                      <h3 class="font-bold text-lg line-clamp-1">{{ listing.title }}</h3>
                      <p class="text-sm text-gray-600 line-clamp-2">{{ listing.description }}</p>
                    </div>
                    <div class="text-right">
                      <p class="font-bold">{{ formatPrice(listing.price) }} FG</p>
                    </div>
                  </div>
                </div>
              </div>
              <!-- Spacer element to ensure proper right padding that's screen width dependent -->
              <div class="right-spacer pr-8 md:pr-[calc(min(100vw-85%,100px))]"></div>
            </div>
          </div>
          
          <!-- Scrollbar indicator (desktop only) - draggable -->
          <div class="hidden md:block relative h-[2px] mx-auto w-full mt-1 bg-gray-200 rounded-full overflow-hidden cursor-pointer"
               ref="scrollTrack"
               @mousedown="startScrollbarDrag">
            <div 
              ref="scrollIndicator" 
              class="absolute top-0 left-0 h-full bg-[#94B0B3] rounded-full transition-all duration-150 cursor-grab active:cursor-grabbing" 
              :style="{ width: indicatorWidth + '%', left: indicatorPosition + '%' }"
              @mousedown.stop="startScrollbarDrag"
            ></div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-8">
        <p class="text-gray-500">Aucune annonce récente n'est disponible pour le moment.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useListingsStore } from '~/store/listings'
import { storeToRefs } from 'pinia'

const listingsStore = useListingsStore()
const { recentListings, isLoading } = storeToRefs(listingsStore)
const { fetchRecentListings } = listingsStore

onNuxtReady(async () => {
  await useAsyncData('recentListings', () => fetchRecentListings())
})

// Function to navigate to the listing detail page
const navigateToListing = (listingId) => {
  navigateTo(`/listings/${listingId}`)
}

// Function to format price with commas for thousands and add FG
const formatPrice = (price) => {
  return price.toLocaleString()
}

// Refs for scrolling functionality
const sliderContainer = ref(null)
const scrollTrack = ref(null)
const scrollIndicator = ref(null)
const isAtStart = ref(true)
const isAtEnd = ref(false)
const indicatorWidth = ref(20) // Default width as percentage
const indicatorPosition = ref(0) // Default position as percentage

// Drag scroll functionality for content
const isDragging = ref(false)
const startX = ref(0)
const scrollLeft = ref(0)

// Start the drag operation for content
const startDrag = (e) => {
  if (!sliderContainer.value) return
  
  // Store the target element to check if we should initiate dragging
  const target = e.target || e.touches?.[0]?.target
  
  // If user is clicking directly on a link or button, don't initiate drag
  if (target?.tagName === 'A' || target?.tagName === 'BUTTON' || 
      target?.closest('a') || target?.closest('button')) {
    return
  }
  
  isDragging.value = true
  
  // Get current mouse or touch position
  const pageX = e.pageX || (e.touches && e.touches[0].pageX)
  startX.value = pageX - sliderContainer.value.offsetLeft
  scrollLeft.value = sliderContainer.value.scrollLeft
  
  // Change cursor style
  sliderContainer.value.style.cursor = 'grabbing'
}

// Handle the drag operation for content
const onDrag = (e) => {
  if (!isDragging.value || !sliderContainer.value) return
  
  // Prevent default to avoid text selection during drag
  e.preventDefault?.()
  
  // Get current mouse or touch position
  const pageX = e.pageX || (e.touches && e.touches[0].pageX)
  const x = pageX - sliderContainer.value.offsetLeft
  const walk = (x - startX.value) * 1.5 // Multiply by 1.5 for faster scrolling
  
  // Scroll the container
  sliderContainer.value.scrollLeft = scrollLeft.value - walk
}

// End the drag operation for content
const stopDrag = () => {
  isDragging.value = false
  
  if (sliderContainer.value) {
    sliderContainer.value.style.cursor = 'grab'
  }
}

// Scrollbar drag functionality
const isScrollbarDragging = ref(false)
const startScrollbarX = ref(0)
const startScrollbarPosition = ref(0)

// Start the scrollbar drag operation
const startScrollbarDrag = (e) => {
  e.preventDefault()
  
  if (!sliderContainer.value || !scrollTrack.value) return
  
  isScrollbarDragging.value = true
  startScrollbarX.value = e.clientX
  startScrollbarPosition.value = indicatorPosition.value
  
  // Add document-level event listeners for dragging beyond element boundaries
  document.addEventListener('mousemove', dragScrollbar)
  document.addEventListener('mouseup', stopScrollbarDrag)
}

// Handle the scrollbar drag
const dragScrollbar = (e) => {
  if (!isScrollbarDragging.value || !sliderContainer.value || !scrollTrack.value) return
  
  const trackWidth = scrollTrack.value.clientWidth
  const delta = e.clientX - startScrollbarX.value
  const deltaPercent = (delta / trackWidth) * 100
  
  // Calculate new position with constraints
  let newPosition = startScrollbarPosition.value + deltaPercent
  newPosition = Math.max(0, Math.min(100 - indicatorWidth.value, newPosition))
  
  // Update indicator position
  indicatorPosition.value = newPosition
  
  // Calculate and set the container scroll position based on scrollbar position
  const scrollableWidth = sliderContainer.value.scrollWidth - sliderContainer.value.clientWidth
  sliderContainer.value.scrollLeft = (newPosition / (100 - indicatorWidth.value)) * scrollableWidth
}

// End the scrollbar drag
const stopScrollbarDrag = () => {
  isScrollbarDragging.value = false
  
  // Remove document-level event listeners
  document.removeEventListener('mousemove', dragScrollbar)
  document.removeEventListener('mouseup', stopScrollbarDrag)
}

// Check if we're at the start or end of the scroll and update indicator
const checkScrollPosition = () => {
  if (!sliderContainer.value) return
  
  const { scrollLeft, scrollWidth, clientWidth } = sliderContainer.value
  
  // Check if at start
  isAtStart.value = scrollLeft <= 10
  
  // Check if at end (with a small threshold for rounding errors)
  isAtEnd.value = scrollWidth - (scrollLeft + clientWidth) <= 10
  
  // Update the scroll indicator
  updateScrollIndicator(scrollLeft, scrollWidth, clientWidth)
}

// Update the scroll indicator position and width
const updateScrollIndicator = (scrollLeft, scrollWidth, clientWidth) => {
  // Calculate the percentage of the container that is visible
  indicatorWidth.value = (clientWidth / scrollWidth) * 100
  
  // Calculate the position of the indicator
  indicatorPosition.value = (scrollLeft / (scrollWidth - clientWidth)) * (100 - indicatorWidth.value)
}

// Initialize scroll position check on mount
onMounted(() => {
  checkScrollPosition()
  
  // Add resize listener to recheck positions when window resizes
  window.addEventListener('resize', checkScrollPosition)
})

// Clean up event listeners when component is unmounted
onUnmounted(() => {
  window.removeEventListener('resize', checkScrollPosition)
  document.removeEventListener('mousemove', dragScrollbar)
  document.removeEventListener('mouseup', stopScrollbarDrag)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700&display=swap');

/* Prevent text selection during dragging */
.hide-scrollbar-mobile {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
  user-select: none;
}

/* Hide scrollbar for Chrome, Safari and Opera */
.hide-scrollbar-mobile::-webkit-scrollbar {
  display: none;
}

/* Full width container that extends to the edge of the screen */
.full-width-container {
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
}

/* Content wrapper to maintain consistent spacing */
.content-wrapper {
  width: 85%;
  margin: 0 auto;
}

/* Full-width slider that extends to the edges */
.full-width-slider {
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  padding-left: calc(50vw - 42.5%); /* Aligns first item with the content-wrapper */
}

/* Section title styling */
.section-title {
  font-weight: 700;
  font-size: 24px;
  line-height: 100%;
  letter-spacing: 0%;
}

.section-title-highlight {
  color: #94B0B3;
}

.section-link {
  color: #94B0B3;
  font-size: 16px;
}

/* Product card styling */
.product-card {
  width: 315px;
  display: flex;
  flex-direction: column;
  user-select: none;
}

.image-container {
  width: 100%;
  height: 330px;
  background: #F0EDE9;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.product-image {
  max-width: 80%;
  max-height: 80%;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 12px;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.contact-button {
  background: linear-gradient(180deg, #71A1A4 0%, #568991 100%);
  cursor: pointer;
  user-select: text;
  height: 52px;
  width: 313px;
  border-radius: 10px;
  font-weight: 500;
  margin: 0;
}

.contact-button-container {
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 20px 0;
}

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Add padding to the slider inner div for spacing */
.slider-inner {
  padding-left: 0;
}

.product-info {
  padding: 0 4px;
}

/* Mobile styles */
@media (max-width: 768px) {
  .full-width-slider {
    padding-left: 15px; /* Smaller padding on mobile */
  }
  
  .product-card {
    width: 187px;
  }
  
  .image-container {
    height: 205px;
    border-radius: 20px;
    padding: 10px;
  }
  
  .contact-button-container {
    justify-content: flex-start;
    margin: 10px 0;
  }
  
  .contact-button {
    width: 187px;
    height: 42px;
    margin: 0;
    border-radius: 10px;
    margin-left: 0;
    margin-right: 0;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 500;
    font-size: 14px;
    line-height: 100%;
    letter-spacing: 0;
    text-align: center;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 10px;
    margin-bottom: 8px;
  }
  
  .product-info {
    padding-top: 4px;
  }
  
  .product-info h3 {
    font-size: 0.9rem;
  }
  
  .product-info p {
    font-size: 0.7rem;
  }
  
  .product-image {
    max-width: 85%;
    max-height: 85%;
  }
  
  .section-title, .section-title-highlight {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 700;
    font-size: 16px;
    line-height: 100%;
    letter-spacing: 0%;
  }
  
  .section-title {
    margin-left: 35px;
    width: 231px;
    height: 35px;
  }
  
  .section-link {
    font-size: 16px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 400;
    line-height: 100%;
    letter-spacing: 0%;
    text-decoration: underline;
    text-decoration-style: solid;
    text-decoration-thickness: 0%;
    text-decoration-skip-ink: auto;
    margin-right: 18px;
    width: 84px;
    height: 35px;
  }
  
  .content-wrapper {
    width: 100%;
    padding-left: 0;
    padding-right: 0;
  }
}
</style> 