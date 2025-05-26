<template>
  <div class="py-2 md:py-8">
    <div class="relative bg-gradient-to-b from-[#A78675] to-[#DDCDBA] rounded-[20px] overflow-hidden h-[280px] md:h-[566px]">
      <!-- Background Text -->
      <div class="absolute inset-0 pointer-events-none select-none">
        <span class="text-[2.5rem] sm:text-[4rem] md:text-[10rem] font-bold absolute bottom-[-0.3rem] sm:bottom-[-0.8rem] md:bottom-[-2rem] left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#DDCDBA] to-[#A78675] text-transparent bg-clip-text tracking-[0.15em]">KADEEL</span>
      </div>

      <div class="w-full h-full px-3 md:px-8 py-3 md:py-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-8 h-full items-center">
          <!-- Text Content -->
          <div class="space-y-2 md:space-y-8 z-10">
            <h1 class="text-xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              {{ slides[currentSlideIndex].title }}
            </h1>
            <p class="text-sm md:text-xl text-white/90">
              {{ slides[currentSlideIndex].description }}
            </p>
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
            <div class="flex items-center gap-2 mt-2 md:mt-8">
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
            </div>
          </div>

          <!-- Image Slider - Desktop -->
          <div class="relative hidden md:block h-full max-h-[450px] overflow-hidden">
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
                class="absolute inset-0 w-full h-full object-cover"
                style="box-shadow: 10px 0px 30px 0px #0000004D;"
              />
            </TransitionGroup>
          </div>
          
          <!-- Image for Mobile -->
          <div class="md:hidden absolute bottom-2 right-2 z-10 w-[100px]">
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
                class="w-full h-[75px] object-cover rounded-lg"
                style="box-shadow: 10px 0px 30px 0px #0000004D;"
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
    title: "Votre Marketplace de Confiance",
    description: "Découvrez une plateforme sécurisée pour acheter et vendre tout ce que vous aimez.",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
  },
  {
    title: "Des Produits Uniques et Locaux",
    description: "Connectez-vous avec des vendeurs locaux et découvrez des produits authentiques près de chez vous.",
    image: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
  },
  {
    title: "Mode, Maison, High-Tech et Plus",
    description: "Explorez une large gamme de catégories et trouvez exactement ce que vous cherchez.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
  },
  {
    title: "Vendez Facilement vos Produits",
    description: "Créez votre boutique en ligne en quelques clics et atteignez des milliers d'acheteurs.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
  },
  {
    title: "Rencontrez et Échangez",
    description: "Rejoignez une communauté dynamique d'acheteurs et vendeurs, et créez des connexions enrichissantes.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
  }
]

const currentSlideIndex = ref(0)
let slideInterval = null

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
  // Clear any existing interval first
  if (slideInterval) {
    clearInterval(slideInterval)
  }
  // Set new interval
  slideInterval = setInterval(() => {
    currentSlideIndex.value = (currentSlideIndex.value + 1) % slides.length
  }, 5000)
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

@media (max-width: 768px) {
  .slide-enter-from,
  .slide-leave-to {
    transform: translateX(50%);
  }
}
</style> 