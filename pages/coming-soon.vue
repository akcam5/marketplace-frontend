<template>
  <div class="min-h-screen w-full flex flex-col items-center justify-center bg-v2-background text-gray-800 px-4 sm:px-6 lg:px-8">
    <!-- Decorative elements -->
    <div class="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-v2-teal rounded-full opacity-10 -translate-y-1/2 translate-x-1/3"></div>
    <div class="absolute bottom-0 left-0 w-80 h-80 md:w-[30rem] md:h-[30rem] bg-v2-teal-shadow rounded-full opacity-10 translate-y-1/2 -translate-x-1/3"></div>
    
    <!-- Hidden access button (small dot in corner) -->
    <div class="absolute top-2 left-2 w-3 h-3 bg-transparent cursor-pointer" @click="showPasswordModal = true"></div>
    
    <!-- Password Modal -->
    <div v-if="showPasswordModal" class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div class="bg-white rounded-lg p-6 max-w-sm w-full">
        <h3 class="text-lg font-medium mb-4">Accès administrateur</h3>
        <input 
          type="password" 
          v-model="password" 
          placeholder="Entrez le mot de passe" 
          class="w-full border border-gray-300 rounded px-3 py-2 mb-4"
          @keyup.enter="checkPassword"
        />
        <div class="flex justify-end space-x-3">
          <button 
            @click="showPasswordModal = false" 
            class="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Annuler
          </button>
          <button 
            @click="checkPassword" 
            class="px-4 py-2 bg-v2-teal text-white rounded hover:bg-v2-teal-shadow"
          >
            Accéder
          </button>
        </div>
      </div>
    </div>
    
    <div class="relative z-10 max-w-md w-full space-y-8 md:space-y-10 text-center">
      <!-- Logo -->
      <div class="flex justify-center pt-6 sm:pt-8 md:pt-10">
        <img class="h-20 sm:h-24 md:h-28 w-auto" src="/logos/kadeel_logo.svg" alt="KADEEL Logo" />
      </div>
      
      <!-- Coming Soon Text -->
      <div class="space-y-6 md:space-y-8">
        <div class="bg-white bg-opacity-70 backdrop-blur-sm rounded-xl shadow-lg p-6 md:p-8">
          <div class="heading-container mb-6">
            <p class="mt-4 text-lg sm:text-xl text-v2-teal-dark font-medium">KADEEL arrive bientôt !</p>
          </div>
          
          <div class="space-y-4 md:space-y-6 text-base sm:text-lg md:text-xl">
            <p>Le site sera accessible à partir du <span class="font-semibold text-v2-teal-dark">15 juillet 2025</span>.</p>
            <p>Restez connectés et préparez-vous à découvrir KADEEL, votre nouvel espace d'échanges.</p>
          </div>
          
          <!-- Countdown Timer -->
          <div class="mt-8 pt-6 border-t border-gray-200 border-opacity-50">
            <p class="text-sm uppercase tracking-wider text-gray-600 mb-3">Lancement dans</p>
            <div class="flex justify-center space-x-4 sm:space-x-6">
              <div class="countdown-item">
                <div class="countdown-value">{{ countdown.days }}</div>
                <div class="countdown-label">Jours</div>
              </div>
              <div class="countdown-item">
                <div class="countdown-value">{{ countdown.hours }}</div>
                <div class="countdown-label">Heures</div>
              </div>
              <div class="countdown-item">
                <div class="countdown-value">{{ countdown.minutes }}</div>
                <div class="countdown-label">Minutes</div>
              </div>
              <div class="countdown-item">
                <div class="countdown-value">{{ countdown.seconds }}</div>
                <div class="countdown-label">Secondes</div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Contact Info -->
        <div class="pt-6 md:pt-8 space-y-3 md:space-y-4 text-base sm:text-lg">
          <p class="flex items-center justify-center">
            <span class="mr-2 text-xl sm:text-2xl">📍</span>
            <a href="https://www.kadeel.com" class="text-v2-teal-dark hover:text-v2-teal-shadow hover:underline font-medium">www.kadeel.com</a>
          </p>
          <p class="flex items-center justify-center flex-wrap">
            <span class="mr-2 text-xl sm:text-2xl">📲</span>
            <span>Suivez-nous sur Instagram, Facebook et TikTok</span>
          </p>
        </div>
        
        <!-- Social Media Icons -->
        <div class="flex justify-center space-x-6 sm:space-x-8 pt-4 sm:pt-6">
          <a href="https://www.instagram.com/kadeel.market" target="_blank" class="text-v2-teal hover:text-v2-teal-shadow transition-colors">
            <span class="sr-only">Instagram</span>
            <svg class="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fill-rule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clip-rule="evenodd" />
            </svg>
          </a>
          <a href="https://www.facebook.com/share/16KvfKS3We" target="_blank" class="text-v2-teal hover:text-v2-teal-shadow transition-colors">
            <span class="sr-only">Facebook</span>
            <svg class="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fill-rule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clip-rule="evenodd" />
            </svg>
          </a>
          <a href="#" class="text-v2-teal hover:text-v2-teal-shadow transition-colors">
            <span class="sr-only">TikTok</span>
            <svg class="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
            </svg>
          </a>
        </div>
      </div>
      
      <!-- Year at bottom -->
      <div class="mt-8 text-gray-600 text-sm sm:text-base">
        &copy; {{ new Date().getFullYear() }} KADEEL. Tous droits réservés.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, defineComponent } from 'vue'

// Define that this page should use the coming-soon layout
definePageMeta({
  layout: 'coming-soon'
})

// Set custom page title and meta tags
useHead({
  title: 'KADEEL - Bientôt disponible',
  meta: [
    { name: 'description', content: 'KADEEL - Votre nouvel espace d\'échanges sera disponible à partir du 15 juillet 2025.' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ]
})

// Admin access functionality
const showPasswordModal = ref(false)
const password = ref('')
const router = useRouter()

const checkPassword = () => {
  // Simple password check - you can change this to any password you want
  if (password.value === 'kadeel2025') {
    // Store access token in localStorage to maintain access after refresh
    localStorage.setItem('kadeel-admin-access', 'granted')
    // Redirect to main site
    router.push('/')
  } else {
    alert('Incorrect password')
    password.value = ''
  }
}

// Check if already has access on page load
onMounted(() => {
  if (localStorage.getItem('kadeel-admin-access') === 'granted') {
    router.push('/')
  }
})

// Countdown timer data
const countdown = ref({
  days: '00',
  hours: '00',
  minutes: '00',
  seconds: '00'
})

// Target date: July 15, 2025 at 10:00 AM
const targetDate = new Date('2025-07-15T10:00:00')

// Update countdown function
const updateCountdown = () => {
  const now = new Date()
  const diff = targetDate - now
  
  if (diff <= 0) {
    countdown.value = {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00'
    }
    return
  }
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  
  countdown.value = {
    days: days.toString().padStart(2, '0'),
    hours: hours.toString().padStart(2, '0'),
    minutes: minutes.toString().padStart(2, '0'),
    seconds: seconds.toString().padStart(2, '0')
  }
}

// Initialize and start countdown
let interval
onMounted(() => {
  updateCountdown()
  interval = setInterval(updateCountdown, 1000)
})

onUnmounted(() => {
  if (interval) {
    clearInterval(interval)
  }
})
</script>

<style scoped>
/* Add subtle animation to the background elements */
@keyframes float {
  0% {
    transform: translateY(0px) translateX(0px);
  }
  50% {
    transform: translateY(-20px) translateX(10px);
  }
  100% {
    transform: translateY(0px) translateX(0px);
  }
}

.absolute:first-child {
  animation: float 15s ease-in-out infinite;
}

.absolute:nth-child(2) {
  animation: float 18s ease-in-out infinite reverse;
}

/* Heading styling */
.gradient-text {
  background: linear-gradient(135deg, #71A1A4 0%, #568991 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
  display: inline-block;
}

.highlight-text {
  position: relative;
  display: inline-block;
  color: #568991;
  text-shadow: 0 1px 2px rgba(0,0,0,0.1);
  letter-spacing: 0.05em;
}

.highlight-text::after {
  content: '';
  position: absolute;
  bottom: 0.1em;
  left: 0;
  width: 100%;
  height: 0.15em;
  background-color: rgba(113, 161, 164, 0.3);
  z-index: -1;
  transform: translateY(0.1em);
}

.heading-container {
  position: relative;
}

/* Countdown styling */
.countdown-item {
  @apply flex flex-col items-center;
}

.countdown-value {
  @apply bg-v2-teal bg-opacity-20 text-v2-teal-shadow font-bold text-xl sm:text-2xl md:text-3xl rounded-lg w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.countdown-label {
  @apply text-xs sm:text-sm text-gray-600 mt-1;
}

/* Ensure text doesn't get too small on tiny screens */
@media (max-width: 320px) {
  .text-3xl {
    font-size: 1.5rem;
  }
  
  .text-base {
    font-size: 0.875rem;
  }
  
  .countdown-value {
    @apply w-10 h-10 text-lg;
  }
}
</style>