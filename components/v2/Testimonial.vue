<template>
  <div class="bg-teal-100 relative overflow-hidden h-full">
    <div class="absolute inset-0 p-12 flex flex-col justify-between z-10">
      <!-- Logo -->
      <div>
        <slot name="logo">
          <img src="/logos/KatchallLogoNoBackgroundColorText.svg" alt="Kadeel" class="h-12" />
        </slot>
      </div>

      <!-- Testimonial Content -->
      <div class="text-left">
        <p class="text-lg text-gray-700 mb-6">
          <slot name="testimonial">
            En tant que créatrice de bijoux artisanaux, j'ai toujours cherché une plateforme qui me permette de présenter mes créations tout en atteignant une audience plus large. Depuis que je me suis inscrite sur Kashall, ma visibilité a considérablement augmenté. Les outils proposés sont très simples à utiliser.
          </slot>
        </p>
        <div class="flex items-center">
          <h3 class="text-xl font-semibold text-gray-800">
            <slot name="author">Julie L.</slot>
          </h3>
        </div>
        <p class="text-gray-600 mt-1">
          <slot name="role">Vendeuse de bijoux artisanaux</slot>
        </p>
        <div class="flex mt-2 text-amber-500">
          <slot name="rating">
            <svg v-for="star in 5" :key="star" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </slot>
        </div>
      </div>

      <!-- Pagination Dots -->
      <div class="flex space-x-2">
        <slot name="pagination">
          <span class="h-2 w-2 rounded-full bg-white"></span>
          <span class="h-2 w-2 rounded-full bg-gray-400"></span>
          <span class="h-2 w-2 rounded-full bg-gray-400"></span>
          <span class="h-2 w-2 rounded-full bg-gray-400"></span>
          <span class="h-2 w-2 rounded-full bg-gray-400"></span>
          <span class="h-2 w-2 rounded-full bg-gray-400"></span>
        </slot>
      </div>
    </div>
    
    <!-- Background Gradient Overlay -->
    <div class="absolute inset-0 bg-gradient-to-r from-teal-50 to-teal-200 opacity-70"></div>
    
    <!-- Background Image -->
    <slot name="background-image">
      <div class="absolute right-0 bottom-0">
        <img 
          :src="image || '/images/placeholder-carousel-image1.jpg'" 
          alt="" 
          class="object-cover opacity-40" 
        />
      </div>
    </slot>
  </div>
</template>

<script setup>
defineProps({
  image: {
    type: String,
    default: null
  }
})
</script> 