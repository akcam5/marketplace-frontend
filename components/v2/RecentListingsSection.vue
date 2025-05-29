<template>
  <div class="my-6 md:my-6 full-width-container">
    <div class="content-wrapper">
      <div class="flex items-center justify-between mb-4 md:mb-3">
        <h2 class="section-title text-lg md:text-xl font-bold">Les tendances <span class="section-title-highlight text-[#94B0B3]">du moment !</span></h2>
        <NuxtLink to="/listings" class="section-link text-[#94B0B3] text-sm md:text-base underline">Voir tout</NuxtLink>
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
            <div class="relative flex gap-3 md:gap-6 min-w-max pt-2 pb-4 slider-inner">
              <div 
                v-for="listing in recentListings" 
                :key="listing._id" 
                class="product-card cursor-pointer"
                @click="handleCardClick(listing._id, $event)"
                @mousedown="handleCardMouseDown"
                @touchstart="handleCardTouchStart"
              >
                <img 
                  :src="listing.images && listing.images.length > 0 ? listing.images[0] : '/listings/placeholder-image.jpg'" 
                  :alt="listing.title" 
                  class="product-image"
                />
                
                <div class="contact-button-container">
                  <div 
                    class="contact-button flex items-center justify-center text-white my-2 md:my-4"
                    @click.stop="navigateToListing(listing._id)"
                  >
                    Contactez le vendeur
                  </div>
                </div>
                
                <div class="product-info">
                  <div class="flex justify-between items-start">
                    <div>
                      <h3 class="font-bold text-sm md:text-lg line-clamp-1">{{ listing.title }}</h3>
                      <p class="text-xs md:text-sm text-gray-600 line-clamp-2 md:line-clamp-1">{{ listing.description.length > 12 ? listing.description.substring(0, 12) + '...' : listing.description }}</p>
                    </div>
                    <div class="text-right">
                      <p class="font-bold text-sm md:text-base">{{ formatPrice(listing.price) }} FG</p>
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

// Accept recent listings and loading state as props
const props = defineProps({
  recentListings: {
    type: Array,
    required: true
  },
  isLoading: {
    type: Boolean,
    default: false
  }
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
const cardClickStartTime = ref(0)
const cardClickStartX = ref(0)
const cardClickStartY = ref(0)
const startY = ref(0)

// Handle card mouse down to track potential drag vs click
const handleCardMouseDown = (e) => {
  cardClickStartTime.value = Date.now()
  cardClickStartX.value = e.clientX
  cardClickStartY.value = e.clientY
}

// Handle card touch start to track potential drag vs click
const handleCardTouchStart = (e) => {
  cardClickStartTime.value = Date.now()
  cardClickStartX.value = e.touches[0].clientX
  cardClickStartY.value = e.touches[0].clientY
}

// Handle card click - only navigate if it wasn't a drag
const handleCardClick = (listingId, e) => {
  const clickDuration = Date.now() - cardClickStartTime.value
  
  // Get current position (handle both mouse and touch events)
  const currentX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : cardClickStartX.value)
  const currentY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : cardClickStartY.value)
  
  const deltaX = Math.abs(currentX - cardClickStartX.value)
  const deltaY = Math.abs(currentY - cardClickStartY.value)
  
  // If the click was quick and didn't move much, treat it as a click
  // Otherwise, it was likely a drag operation
  if (clickDuration < 300 && deltaX < 10 && deltaY < 10) {
    navigateToListing(listingId)
  }
}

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
  
  // Also track Y position to detect vertical scrolling
  startY.value = e.pageY || (e.touches && e.touches[0].pageY)
  
  // Change cursor style
  sliderContainer.value.style.cursor = 'grabbing'
}

// Handle the drag operation for content
const onDrag = (e) => {
  if (!isDragging.value || !sliderContainer.value) return
  
  // Get current mouse or touch position
  const pageX = e.pageX || (e.touches && e.touches[0].pageX)
  const pageY = e.pageY || (e.touches && e.touches[0].pageY)
  
  // Calculate horizontal and vertical distance moved
  const deltaX = pageX - sliderContainer.value.offsetLeft - startX.value
  const deltaY = Math.abs(pageY - startY.value)
  
  // If vertical movement is greater than horizontal, this might be a scroll attempt
  // Use a threshold to determine if this is a horizontal drag or vertical scroll
  if (deltaY > Math.abs(deltaX) * 0.8 && deltaY > 10) {
    // Looks like user is trying to scroll vertically, abort the drag
    stopDrag()
    return
  }
  
  // Prevent default to avoid text selection during drag
  e.preventDefault?.()
  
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
  text-decoration: underline;
}

/* Product card styling */
.product-card {
  width: 315px;
  display: flex;
  flex-direction: column;
  user-select: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: none;
  box-shadow: none;
  border-radius: none;
}

.product-card:hover .product-image {
  transform: translateY(-3px) scale(1.02);
}

.product-image {
  width: 100%;
  height: 330px;
  object-fit: cover;
  border-radius: 20px;
  transition: transform 0.3s ease;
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
    width: 160px;
  }
  
  .product-card:hover {
    transform: none; /* Disable hover transform on mobile */
    box-shadow: none; /* Disable hover shadow on mobile */
  }
  
  .product-card:active {
    transform: scale(0.98); /* Add touch feedback */
  }
  
  .product-image {
    height: 170px;
    border-radius: 15px;
  }
  
  .product-card:hover .product-image {
    transform: translateY(-3px) scale(1.02);
  }
  
  .contact-button-container {
    justify-content: flex-start;
    margin: 8px 0;
  }
  
  .contact-button {
    width: 160px;
    height: 36px;
    margin: 0;
    border-radius: 8px;
    margin-left: 0;
    margin-right: 0;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 500;
    font-size: 12px;
    line-height: 100%;
    letter-spacing: 0;
    text-align: center;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 8px;
    margin-bottom: 6px;
  }
  
  .product-info {
    padding-top: 3px;
  }
  
  .product-info h3 {
    font-size: 0.8rem;
    line-height: 1.1;
  }
  
  .product-info p {
    font-size: 0.65rem;
    line-height: 1.2;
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
    font-size: 14px;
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

/* Desktop styles for smaller cards */
@media (min-width: 769px) {
  .product-card {
    width: 220px; /* Reduced from 260px */
  }
  
  .product-image {
    height: 200px; /* Reduced from 260px */
  }
  
  .contact-button {
    height: 38px; /* Reduced from 42px */
    width: 218px; /* Reduced to match card width */
    font-size: 13px; /* Smaller font */
  }
  
  .contact-button-container {
    margin: 12px 0; /* Reduced from 15px */
  }
  
  /* Truncate description to 1 line on desktop for consistent height */
  .product-info p {
    -webkit-line-clamp: 1;
  }
}
</style> 