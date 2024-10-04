<template>
    <div class="relative w-full h-64 md:h-96 overflow-hidden rounded-lg">
      <transition-group name="fade" tag="div">
        <img 
          v-for="(image, index) in images" 
          :key="index"
          :src="image"
          :alt="`Carousel image ${index + 1}`"
          v-show="currentIndex === index"
          class="absolute top-0 left-0 w-full h-full object-cover"
        >
      </transition-group>
      <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center bg-black bg-opacity-50 rounded-full px-2 py-1">
        <button 
          v-for="(_, index) in images" 
          :key="index"
          @click="setCurrentIndex(index)"
          class="w-3 h-3 mx-1 rounded-full transition-all duration-200 focus:outline-none"
          :class="currentIndex === index ? 'bg-white scale-125' : 'bg-gray-400 hover:bg-gray-200'"
        ></button>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, onUnmounted } from 'vue';
  
  const props = defineProps({
    images: {
      type: Array,
      required: true
    },
    interval: {
      type: Number,
      default: 5000
    }
  });
  
  const currentIndex = ref(0);
  let intervalId = null;
  
  const setCurrentIndex = (index) => {
    currentIndex.value = index;
  };
  
  const nextImage = () => {
    currentIndex.value = (currentIndex.value + 1) % props.images.length;
  };
  
  onMounted(() => {
    intervalId = setInterval(nextImage, props.interval);
  });
  
  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId);
  });
  </script>
  
  <style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.5s ease;
  }
  
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  </style>