<template>
  <section class="py-2 md:py-6 full-width-container">
    <div class="content-wrapper">
      <!-- Section title -->
      <div class="flex items-center justify-between mb-4 md:mb-6">
        <h2 class="text-lg md:text-2xl font-bold">Achetez par <span class="text-[#94B0B3]">catégorie</span></h2>
        <NuxtLink to="/listings" class="text-[#94B0B3] text-sm md:text-base underline">
          Voir tout
        </NuxtLink>
      </div>
      
      <!-- Categories slider with right expansion -->
      <div class="relative">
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
            <div class="relative flex gap-0 md:gap-6 min-w-max pt-2 pb-4 slider-inner">
              <div v-for="category in categories" :key="category.name" class="category-card" :class="{ 'last-card': isLastCard(category) }">
                <NuxtLink :to="'/listings?category=' + encodeURIComponent(category.name)" class="flex flex-col items-center justify-center tap-highlight-transparent">
                  <div class="category-icon-container w-[90px] md:w-[120px] h-[90px] md:h-[120px] mb-2 md:mb-3 flex items-center justify-center">
                    <component :is="getCategoryTablerIcon(category.name)" class="w-8 md:w-12 h-8 md:h-12 text-gray-800 stroke-[1.25]" />
                  </div>
                  <span class="text-xs md:text-sm text-center text-gray-700 w-[90px] md:w-[120px]">{{ category.name }}</span>
                </NuxtLink>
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
    </div>
  </section>
</template>

<script setup>
import { computed, ref, onMounted, reactive, onUnmounted } from 'vue'
import { useCategories } from '~/composables/useCategories'
import { 
  IconShoppingCart, IconBuildingFactory, IconShirt, IconBriefcase, 
  IconBook, IconTicket, IconPawFilled, IconBabyCarriage, 
  IconSparkles, IconCar, IconApple, IconDice,
  IconHome, IconFileSearch, IconBuilding, IconSpeakerphone,
  IconHelp
} from '@tabler/icons-vue'

const { getCategories, getCategoryIcon } = useCategories()

const categories = computed(() => getCategories())
const sliderContainer = ref(null)
const scrollTrack = ref(null)
const scrollIndicator = ref(null)
const isAtStart = ref(true)
const isAtEnd = ref(false)
const indicatorWidth = ref(20) // Default width as percentage
const indicatorPosition = ref(0) // Default position as percentage

// Map category names to Tabler icons
const categoryIconMap = {
  'Électronique': IconShoppingCart,
  'Équipement Industriel': IconBuildingFactory,
  'Mode': IconShirt,
  'Services': IconBriefcase,
  'Livres et Médias': IconBook,
  'Événements et Billetterie': IconTicket,
  'Animaux': IconPawFilled,
  'Bébé et Enfants': IconBabyCarriage,
  'Beauté': IconSparkles,
  'Automobile': IconCar,
  'Alimentation': IconApple,
  'Sport et Loisirs': IconDice,
  'Maison et Jardin': IconHome,
  'Offres d\'emploi': IconBriefcase,
  'Demande d\'emploi': IconFileSearch,
  'Immobilier': IconBuilding,
  'Promotions': IconSpeakerphone
}

// Get Tabler icon for category
const getCategoryTablerIcon = (categoryName) => {
  return categoryIconMap[categoryName] || IconHelp
}

// Helper to identify last category
const isLastCard = (category) => {
  return categories.value.indexOf(category) === categories.value.length - 1
}

// Drag scroll functionality for content
const isDragging = ref(false)
const startX = ref(0)
const scrollLeft = ref(0)

// Start the drag operation for content
const startDrag = (e) => {
  if (!sliderContainer.value) return
  
  // Store the target element to check if we should initiate dragging
  const target = e.target || e.touches[0].target
  
  // If user is clicking directly on a link or button, don't initiate drag
  if (target.tagName === 'A' || target.tagName === 'BUTTON' || 
      target.closest('a') || target.closest('button')) {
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
  
  // Clean up event listeners when component is unmounted
  onUnmounted(() => {
    window.removeEventListener('resize', checkScrollPosition)
    document.removeEventListener('mousemove', dragScrollbar)
    document.removeEventListener('mouseup', stopScrollbarDrag)
  })
})
</script>

<style scoped>
/* Prevent text selection during dragging in the slider */
.hide-scrollbar-mobile {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
  user-select: none;
}

.hide-scrollbar-mobile::-webkit-scrollbar {
  display: none;  /* Chrome, Safari, Opera */
}

/* Allow text selection and pointer interaction for category links */
.category-card a {
  cursor: pointer;
  user-select: text;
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

/* Add padding to the slider inner div for spacing */
.slider-inner {
  padding-left: 0;
}

/* Adjust for mobile */
@media (max-width: 768px) {
  .full-width-slider {
    padding-left: 15px; /* Smaller padding on mobile */
  }
  
  .category-card {
    min-width: 90px;
  }
  
  .category-icon-container {
    border-radius: 15px;
  }
  
  .category-icon-container::before {
    border-radius: 15px;
  }
}

/* Show a subtle scrollbar on desktop */
@media (min-width: 768px) {
  .hide-scrollbar-mobile::-webkit-scrollbar {
    height: 0;  /* Hide the actual scrollbar but maintain scroll functionality */
  }
}

.category-card {
  min-width: 120px;
  transition: transform 0.2s ease;
  z-index: 1;
}

.category-card:hover {
  transform: translateY(-5px);
  cursor: pointer;
  z-index: 10;
}

.right-spacer {
  display: inline-block;
  width: 1px;
  height: 1px;
  flex-shrink: 0;
}

.category-icon-container {
  background: #DDCDBA33;
  position: relative;
  border-radius: 20px;
  box-shadow: 0px 4px 4px 0px #00000040;
}

.category-icon-container::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 20px;
  padding: 0.5px;
  background: linear-gradient(180deg, #71A1A4 0%, #568991 100%);
  -webkit-mask: 
    linear-gradient(#fff 0 0) content-box, 
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.tap-highlight-transparent {
  -webkit-tap-highlight-color: transparent;
}
</style> 