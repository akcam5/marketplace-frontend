<template>
    <Teleport to="body">
      <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" @click="close">
        <div class="relative max-w-4xl w-full h-full flex items-center justify-center" @click.stop>
          <button @click="close" class="absolute top-4 right-4 text-white text-4xl z-10">&times;</button>
          
          <!-- Bouton de navigation gauche -->
          <button @click="prevImage" class="absolute left-4 w-12 h-12 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-75 transition-opacity duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <!-- Bouton de navigation droite -->
          <button @click="nextImage" class="absolute right-4 w-12 h-12 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-75 transition-opacity duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          <img :src="currentImage" alt="Image in carousel" class="max-h-full max-w-full object-contain">
        </div>
      </div>
    </Teleport>
  </template>
  
  <script setup>
  import { ref, watch, computed, onMounted, onUnmounted } from 'vue';
  
  const props = defineProps({
    images: {
      type: Array,
      required: true
    },
    initialIndex: {
      type: Number,
      default: 0
    },
    isOpen: {
      type: Boolean,
      required: true
    }
  });
  
  const emit = defineEmits(['close']);
  
  const currentIndex = ref(props.initialIndex);
  
  const currentImage = computed(() => props.images[currentIndex.value]);
  
  const nextImage = () => {
    currentIndex.value = (currentIndex.value + 1) % props.images.length;
  };
  
  const prevImage = () => {
    currentIndex.value = (currentIndex.value - 1 + props.images.length) % props.images.length;
  };
  
  const close = () => {
    emit('close');
  };
  
  const handleKeydown = (event) => {
    if (event.key === 'ArrowRight') nextImage();
    if (event.key === 'ArrowLeft') prevImage();
    if (event.key === 'Escape') close();
  };
  
  onMounted(() => {
    document.addEventListener('keydown', handleKeydown);
  });
  
  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown);
  });
  
  watch(() => props.isOpen, (newValue) => {
    if (newValue) {
      currentIndex.value = props.initialIndex;
    }
    });
</script>