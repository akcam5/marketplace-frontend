<template>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="listing in listings" :key="listing._id" 
           @click="$emit('select', listing._id)"
           class="bg-white shadow-md rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300">
        <img :src="listing.images[0] || '/listings/placeholder-image.jpg'" :alt="listing.title" class="w-full h-48 object-cover">
        <div class="p-4">
          <h3 class="text-xl font-semibold mb-2">{{ listing.title }}</h3>
          <p class="text-gray-600 mb-2">{{ listing.description.substring(0, 100) }}...</p>
          <p class="text-lg font-bold text-blue-600">{{ listing.price }} Francs guinéens</p>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  defineProps({
    listings: {
      type: Array,
      required: true
    }
  })
  
  defineEmits(['select'])
  </script>