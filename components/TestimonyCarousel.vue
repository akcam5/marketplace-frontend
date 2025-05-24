<template>
  <div class="relative flex flex-col justify-between h-full rounded-lg w-full overflow-hidden" style="background: linear-gradient(127.04deg, #A78675 0.34%, #DDCDBA 83.98%);">
    <!-- Header Section with Kadeel Logo and Quote Icon -->
    <div class="pt-4 px-4 flex justify-between items-start">
      <!-- Kadeel Logo -->
      <div class="flex items-center text-white h-8">
        <img src="/logos/kadeel_logo_white.svg" alt="Kadeel" class="h-6 md:h-8 object-contain" />
      </div>

      <!-- Quote Icon -->
      <div class="text-white" style="font-family: Montserrat; font-weight: 100; font-size: 80px; line-height: 100%; letter-spacing: 0%; text-align: center;">
        ‘’
      </div>
    </div>

    <!-- Middle Section with Testimony Text - Moved higher with pt-4 and align-start -->
    <div class="px-4 pt-4 flex-grow flex flex-col justify-start">
      <!-- Testimony Text with transition -->
      <div class="relative overflow-hidden h-auto mb-4">
        <transition name="slide-fade" mode="out-in">
          <p :key="currentIndex" class="text-white text-sm leading-relaxed font-light">
            {{ currentTestimony.text }}
          </p>
        </transition>
      </div>
      
      <!-- Author Info with transition -->
      <div class="mb-2 relative overflow-hidden">
        <transition name="slide-fade" mode="out-in">
          <div :key="currentIndex">
            <h3 class="text-white text-base font-semibold mb-0">{{ currentTestimony.author }}</h3>
            <p class="text-white text-opacity-90 text-xs italic font-light">{{ currentTestimony.role }}</p>
          </div>
        </transition>
      </div>

      <!-- Star Rating with transition -->
      <div class="mb-4 relative overflow-hidden">
        <transition name="slide-fade" mode="out-in">
          <div :key="currentIndex" class="flex">
            <svg 
              v-for="star in 5" 
              :key="star"
              class="w-3 h-3 text-white fill-current mr-1"
              viewBox="0 0 24 24"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
        </transition>
      </div>
    </div>

    <!-- Bottom Section with Profile Image and Navigation -->
    <div class="px-4 pb-4 mt-auto relative">
      <!-- Profile Image - Positioned in bottom-right corner -->
      <div class="absolute bottom-0 right-0 w-58 h-60 overflow-hidden rounded-lg">
        <transition name="slide-fade" mode="out-in">
          <img 
            :key="currentIndex"
            :src="currentTestimony.image" 
            :alt="currentTestimony.author"
            class="w-full h-full object-cover object-top"
          />
        </transition>
      </div>

      <!-- Navigation Dots - With higher z-index to be clickable -->
      <div class="flex items-center space-x-3 pb-2 relative z-10">
        <!-- Navigation Dots -->
        <div class="flex space-x-2">
          <button
            v-for="(testimony, index) in testimonies"
            :key="index"
            @click="currentIndex = index"
            class="w-2 h-2 rounded-full transition-all duration-300"
            :class="index === currentIndex ? 'bg-white' : 'bg-white bg-opacity-40'"
          ></button>
        </div>
        
        <!-- Progress Circle -->
        <button
          @click="toggleAutoAdvance"
          class="relative w-4 h-4 rounded-full border border-white border-opacity-40 flex items-center justify-center hover:border-opacity-60 transition-all duration-200"
          :class="{ 'bg-white bg-opacity-10': !isPlaying }"
        >
          <!-- Progress fill -->
          <div 
            v-if="isPlaying"
            class="absolute inset-0 rounded-full bg-white bg-opacity-30"
            :style="{ 
              background: `conic-gradient(white ${progress}%, transparent ${progress}%)`,
              borderRadius: '50%'
            }"
          ></div>
          
          <!-- Pause/Play indicator -->
          <div class="relative z-10">
            <div v-if="isPlaying" class="w-1 h-1 bg-white rounded-full"></div>
            <div v-else class="w-0 h-0 border-l-[3px] border-l-white border-t-[2px] border-t-transparent border-b-[2px] border-b-transparent ml-[1px]"></div>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const currentIndex = ref(0)
const isPlaying = ref(true)
const progress = ref(0)
let intervalId = null
let progressIntervalId = null

const testimonies = [
  {
    text: "En tant que créatrice de bijoux artisanaux, j'ai toujours cherché une plateforme qui me permette de présenter mes créations tout en atteignant une audience plus large. Depuis que je me suis inscrite sur Kadeel, ma visibilité a considérablement augmenté. Les outils proposés sont très simples à utiliser.",
    author: "Julie L.",
    role: "Vendeuse de bijoux artisanaux",
    image: "/images/testimonySection/cd325c6d4b8999511622cd7c4cbe1abb8ce91df8.png"
  },
  {
    text: "Kadeel m'a permis de développer mon activité de création textile de manière incroyable. La plateforme est intuitive et les clients sont vraiment engagés. Je recommande vivement !",
    author: "Marie K.",
    role: "Créatrice textile",
    image: "/images/testimonySection/197593d4314593dc8b5f7c92b57dcffd8e3870cf.png"
  }
]

const currentTestimony = computed(() => testimonies[currentIndex.value])

// Auto-advance carousel with longer interval
const startAutoAdvance = () => {
  if (!isPlaying.value) return
  
  progress.value = 0
  
  // Progress animation (updates every 80ms for smooth animation)
  progressIntervalId = setInterval(() => {
    if (isPlaying.value) {
      progress.value += (100 / (8000 / 80)) // 8000ms total, update every 80ms
      if (progress.value >= 100) {
        progress.value = 0
      }
    }
  }, 80)
  
  // Slide change interval
  intervalId = setInterval(() => {
    if (isPlaying.value) {
      currentIndex.value = (currentIndex.value + 1) % testimonies.length
      progress.value = 0
    }
  }, 8000) // Change every 8 seconds (increased from 5 seconds)
}

const stopAutoAdvance = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
  if (progressIntervalId) {
    clearInterval(progressIntervalId)
    progressIntervalId = null
  }
}

const toggleAutoAdvance = () => {
  isPlaying.value = !isPlaying.value
  
  if (isPlaying.value) {
    startAutoAdvance()
  } else {
    stopAutoAdvance()
  }
}

onMounted(() => {
  startAutoAdvance()
})

onUnmounted(() => {
  stopAutoAdvance()
})
</script>

<style scoped>
/* Smooth slide transition */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.5s ease-in-out;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

.slide-fade-enter-to,
.slide-fade-leave-from {
  opacity: 1;
  transform: translateX(0);
}
</style> 