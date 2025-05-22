<template>
  <div class="space-y-1">    
    <!-- No Listings State -->
    <div v-if="!listings.length" class="text-center py-8 bg-[#DDCDBA33] rounded-[20px] shadow-sm">
      <p class="text-gray-500">Ce vendeur n'a pas encore d'annonces.</p>
    </div>
    
    <!-- Product listings -->
    <div v-else class="space-y-4 bg-[#DDCDBA33] rounded-[20px] p-6 md:p-6 p-2">
      <NuxtLink 
        v-for="(listing, index) in listings" 
        :key="listing._id || index" 
        :to="`/listings/${listing._id}`"
        class="block bg-white rounded-[20px] overflow-hidden shadow-sm border hover:shadow-md transition-shadow w-full">
        <div class="p-4 relative md:p-4 p-3">
          <!-- Product info - desktop layout (horizontal) -->
          <div class="hidden md:flex gap-4">
            <!-- Product image placeholder -->
            <div class="w-48 h-48 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
              <img v-if="listing.images?.[0]" 
                :src="listing.images[0]" 
                :alt="listing.title"
                class="w-full h-full object-cover"
                :class="{ 'opacity-50': listing.state === 'sold' }"
              >
              <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12 text-gray-400">
                <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              
              <!-- Sold Banner -->
              <div v-if="listing.state === 'sold'"
                class="absolute inset-0 overflow-hidden">
                <div class="bg-red-500 text-white font-bold py-1 text-center w-[150%] absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 transform rotate-[-35deg] shadow-md">
                  VENDU
                </div>
              </div>
            </div>
            
            <!-- Product details -->
            <div class="flex-1">
              <h4 class="text-xl font-medium text-gray-900">{{ listing.title }}</h4>
              <p class="text-gray-600 mt-2 line-clamp-3">{{ listing.description }}</p>
              
              <!-- Tags/Categories -->
              <div class="mt-3" v-if="listing.category">
                <span class="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-sm text-xs">
                  {{ listing.category }}
                </span>
              </div>
            </div>
            
            <!-- Price -->
            <div class="text-2xl font-bold text-black">{{ listing.price }} FG</div>
          </div>
          
          <!-- Product info - mobile layout (vertical) -->
          <div class="flex flex-col md:hidden w-full">
            <!-- Product image on top -->
            <div class="w-full h-52 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center mb-3">
              <img v-if="listing.images?.[0]" 
                :src="listing.images[0]" 
                :alt="listing.title"
                class="w-full h-full object-cover"
                :class="{ 'opacity-50': listing.state === 'sold' }"
              >
              <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12 text-gray-400">
                <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              
              <!-- Sold Banner -->
              <div v-if="listing.state === 'sold'"
                class="absolute inset-0 overflow-hidden">
                <div class="bg-red-500 text-white font-bold py-1 text-center w-[150%] absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 transform rotate-[-35deg] shadow-md">
                  VENDU
                </div>
              </div>
            </div>
            
            <!-- Title -->
            <h4 class="text-lg font-medium text-gray-900">{{ listing.title }}</h4>
            
            <!-- Description -->
            <p class="text-gray-600 mt-2 line-clamp-3 text-sm">{{ listing.description }}</p>
            
            <!-- Tags/Categories -->
            <div class="mt-2" v-if="listing.category">
              <span class="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-sm text-xs">
                {{ listing.category }}
              </span>
            </div>
            
            <!-- Price -->
            <div class="text-xl font-bold text-black mt-3">{{ listing.price }} FG</div>
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
defineProps({
  listings: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Mobile optimizations */
@media (max-width: 768px) {
  .space-y-1 {
    width: 100%;
  }
  
  .space-y-4 {
    padding: 0.75rem !important;
    width: 100%;
  }
  
  .block.bg-white {
    margin-bottom: 0.75rem;
    width: 100%;
    max-width: 100%;
  }
  
  .p-4.relative {
    padding: 0.75rem;
  }
  
  .w-full.h-52 {
    border-radius: 0.5rem;
    margin-bottom: 0.5rem;
    height: 180px;
  }
  
  .text-lg.font-medium {
    font-size: 1rem;
    line-height: 1.375;
  }
  
  .line-clamp-3.text-sm {
    -webkit-line-clamp: 2;
    font-size: 0.875rem;
    line-height: 1.25;
  }
  
  .text-xl.font-bold {
    font-size: 1.125rem;
  }
  
  /* Fix border radius for better mobile appearance */
  .rounded-\[20px\] {
    border-radius: 12px;
  }
}
</style> 