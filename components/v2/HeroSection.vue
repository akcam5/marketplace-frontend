<template>
  <div class="py-2 md:pt-4 md:pb-0">
    <div class="relative bg-gradient-to-b from-[#A78675] to-[#DDCDBA] rounded-[20px] overflow-hidden h-[280px] md:h-[400px]">
      <!-- Background Text -->
      <div class="absolute inset-0 pointer-events-none select-none">
        <span class="text-[2.5rem] sm:text-[4rem] md:text-[8rem] font-bold absolute bottom-[-0.3rem] sm:bottom-[-0.8rem] md:bottom-[-1.5rem] left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#DDCDBA] to-[#A78675] text-transparent bg-clip-text tracking-[0.15em]">KADEEL</span>
      </div>

      <div class="w-full h-full px-3 md:px-8 py-3 md:py-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-8 h-full items-center">
          <!-- Text Content -->
          <div class="space-y-2 md:space-y-4 z-10">
            <Transition name="slide-text" mode="out-in">
              <h1 :key="`title-${currentSlideIndex}`" class="text-xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {{ slides[currentSlideIndex].title }}
              </h1>
            </Transition>
            <Transition name="slide-text-delayed" mode="out-in">
              <p :key="`desc-${currentSlideIndex}`" class="text-sm md:text-lg text-white/90">
                {{ slides[currentSlideIndex].description }}
              </p>
            </Transition>
            <div class="flex flex-col md:flex-row items-start flex-wrap gap-2 md:gap-4">
              <NuxtLink 
                to="/listings" 
                class="px-3 py-1.5 md:px-5 md:py-2.5 border border-v2-teal rounded-md text-sm md:text-base font-medium text-gray-700 transition-all duration-200 hover-connexion w-40 md:w-auto text-center" 
                style="background: white; box-shadow: 0px 4px 4px 0px #00000040;"
              >
                Voir les Nouveautés
              </NuxtLink>
              <NuxtLink 
                to="/create-listing" 
                class="px-3 py-1.5 md:px-5 md:py-2.5 border-0 rounded-md text-sm md:text-base font-medium text-white relative transition-all duration-200 hover-inscription w-40 md:w-auto text-center" 
                style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0px 4px 4px 0px #00000040; transform: translateY(-1px);"
              >
                Vendre sur Kadeel
              </NuxtLink>
            </div>

            <!-- Slideshow Navigation -->
            <div class="flex items-center gap-2 mt-2 md:mt-4">
              <button 
                v-for="(_, index) in slides" 
                :key="index"
                class="focus:outline-none cursor-pointer"
                @click="goToSlide(index)"
              >
                <div
                  :class="[
                    'h-1 md:h-2 rounded-full transition-all duration-300',
                    currentSlideIndex === index ? 'w-2 md:w-4 bg-white' : 'w-1 md:w-2 bg-white/50'
                  ]"
                ></div>
              </button>
              
              <!-- Progress Circle -->
              <button
                @click="toggleAutoAdvance"
                class="relative w-3 md:w-4 h-3 md:h-4 rounded-full border border-white border-opacity-40 flex items-center justify-center hover:border-opacity-60 transition-all duration-200 ml-2"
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
                  <div v-if="isPlaying" class="w-0.5 md:w-1 h-0.5 md:h-1 bg-white rounded-full"></div>
                  <div v-else class="w-0 h-0 border-l-[2px] md:border-l-[3px] border-l-white border-t-[1.5px] md:border-t-[2px] border-t-transparent border-b-[1.5px] md:border-b-[2px] border-b-transparent ml-[0.5px] md:ml-[1px]"></div>
                </div>
              </button>
            </div>
          </div>

          <!-- Image Slider - Desktop -->
          <div class="absolute bottom-0 right-0 hidden md:block z-10 w-[420px] h-[315px] overflow-hidden">
            <TransitionGroup 
              name="slide" 
              tag="div"
              class="relative h-full"
            >
              <img 
                v-for="(slide, index) in slides"
                :key="slide.image"
                :src="slide.image"
                :alt="slide.title"
                v-show="currentSlideIndex === index"
                :class="[
                  'absolute inset-0 w-full h-full rounded-lg',
                  slide.image.includes('panierordi_bg.png') ? 'object-contain' : 'object-cover'
                ]"
                style="box-shadow: 10px 0px 30px 0px #0000004D;"
              />
            </TransitionGroup>
          </div>
          
          <!-- Image for Mobile -->
          <div class="md:hidden absolute bottom-0 right-0 z-10 w-[180px]">
            <TransitionGroup 
              name="slide" 
              tag="div"
              class="relative"
            >
              <img 
                v-for="(slide, index) in slides"
                :key="slide.image"
                :src="slide.image"
                :alt="slide.title"
                v-show="currentSlideIndex === index"
                :class="[
                  'w-full h-[135px] rounded-lg',
                  slide.image.includes('panierordi_bg.png') ? 'object-contain' : 'object-cover'
                ]"
              />
            </TransitionGroup>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const slides = [
{
    title: "Bienvenue dans votre nouvel espace d'échange",
    description: "KADEEL rassemble vendeurs et acheteurs pour des échanges faciles, rapides et accessibles à tous.",
    image: "/images/homePageHeroSection/panierordi_bg.png"
  },
  {
    title: "KADEEL, c'est simple comme ça",
    description: "Inscrivez-vous, publiez une annonce et commencez à vendre ou acheter. Tout se passe depuis votre téléphone.",
    // image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    image: "/images/homePageHeroSection/femmesouriretelephone_bg.png"
  },
  {
    title: "Publiez en quelques clics",
    description: "Mettez en avant vos produits, gagnez en visibilité et trouvez vos prochains clients sur KADEEL.",
    image: "/images/homePageHeroSection/femmeordigenou_bg.png"
  },
  {
    title: "Publiez, c'est en ligne",
    description: "Ajoutez votre annonce sur KADEEL et soyez visible par des centaines d'acheteurs, sans complication.",
    image: "/images/homePageHeroSection/femmeordimain_bg.png"
  },
  {
    title: "Connectez acheteurs et vendeurs",
    description: "Un clic, une commande, une remise en main propre. KADEEL connecte vendeurs et acheteurs, simplement.",
    image: "/images/homePageHeroSection/femmevendeur_bg.png"
  }
]

const currentSlideIndex = ref(0)
const isPlaying = ref(true)
const progress = ref(0)
let slideInterval = null
let progressInterval = null

const goToSlide = (index) => {
  currentSlideIndex.value = index
  resetInterval()
}

const nextSlide = () => {
  currentSlideIndex.value = (currentSlideIndex.value + 1) % slides.length
  resetInterval()
}

const resetInterval = () => {
  if (slideInterval) {
    clearInterval(slideInterval)
  }
  startInterval()
}

const startInterval = () => {
  // Clear any existing intervals first
  if (slideInterval) {
    clearInterval(slideInterval)
  }
  if (progressInterval) {
    clearInterval(progressInterval)
  }
  
  if (!isPlaying.value) return
  
  progress.value = 0
  
  // Progress animation (updates every 100ms for smooth animation)
  progressInterval = setInterval(() => {
    if (isPlaying.value) {
      progress.value += (100 / (8000 / 100)) // 8000ms total, update every 100ms
      if (progress.value >= 100) {
        progress.value = 0
      }
    }
  }, 100)
  
  // Set slide change interval
  slideInterval = setInterval(() => {
    if (isPlaying.value) {
      currentSlideIndex.value = (currentSlideIndex.value + 1) % slides.length
      progress.value = 0
    }
  }, 8000)
}

const toggleAutoAdvance = () => {
  isPlaying.value = !isPlaying.value
  
  if (isPlaying.value) {
    startInterval()
  } else {
    if (slideInterval) {
      clearInterval(slideInterval)
    }
    if (progressInterval) {
      clearInterval(progressInterval)
    }
  }
}

const handleImageLoad = () => {
  // Handle image load logic if needed
}

// Start slideshow
onMounted(() => {
  startInterval()
})

// Cleanup
onUnmounted(() => {
  if (slideInterval) {
    clearInterval(slideInterval)
  }
  if (progressInterval) {
    clearInterval(progressInterval)
  }
})
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.5s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.slide-leave-to {
  opacity: 0;
  transform: translateX(-100%);
}

/* Hero text transitions */
.slide-text-enter-active {
  transition: all 0.6s ease-out;
}

.slide-text-leave-active {
  transition: all 0.3s ease-in;
}

.slide-text-enter-from {
  opacity: 0;
  transform: translateX(50px);
}

.slide-text-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.slide-text-delayed-enter-active {
  transition: all 0.6s ease-out 0.1s;
}

.slide-text-delayed-leave-active {
  transition: all 0.3s ease-in;
}

.slide-text-delayed-enter-from {
  opacity: 0;
  transform: translateX(50px);
}

.slide-text-delayed-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

@media (max-width: 768px) {
  .slide-enter-from,
  .slide-leave-to {
    transform: translateX(50%);
  }
  
  /* Reduce animation distance on mobile */
  .slide-text-enter-from,
  .slide-text-delayed-enter-from {
    transform: translateX(30px);
  }
  
  .slide-text-leave-to,
  .slide-text-delayed-leave-to {
    transform: translateX(-20px);
  }
}
</style> 