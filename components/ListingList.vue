<template>
  <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
    <div v-for="listing in listings" :key="listing._id" 
         @click="$emit('select', listing._id)"
         class="bg-white shadow-md rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300">
      <img :src="listing.images[0] || '/listings/placeholder-image.jpg'" :alt="listing.title" class="w-full h-32 sm:h-48 object-cover">
      <div class="p-2 sm:p-4">
        <h3 class="text-sm sm:text-xl font-semibold mb-1 sm:mb-2 line-clamp-1">{{ listing.title }}</h3>
        <p class="text-gray-600 mb-1 sm:mb-2 text-xs sm:text-base line-clamp-2">{{ listing.description }}</p>
        <p class="text-base sm:text-lg font-bold text-blue-600">{{ listing.price.toLocaleString() }} FG</p>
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

<style scoped>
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
</style>