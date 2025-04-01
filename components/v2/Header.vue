<template>
  <header class="bg-v2-background">
    <div class="container mx-auto px-4 md:px-6 lg:px-8">
      <!-- Upper Navigation -->
      <div class="flex items-center justify-between h-20 pt-2">
        <!-- Logo with maximized space utilization -->
        <NuxtLink to="/" class="flex-shrink-0 flex items-center h-full py-0" @click="closeMobileMenu">
          <img src="/logos/kadeel_logo.svg" alt="Kadeel" class="h-full max-h-12 object-contain" />
        </NuxtLink>

        <!-- Desktop Search Bar (hidden on mobile) -->
        <div class="hidden md:flex flex-1 max-w-xl ml-6 mr-auto">
          <div class="relative w-full">
            <input
              type="text"
              placeholder="Qu'est-ce que tu cherches ?"
              class="w-full pl-5 pr-14 py-3.5 rounded-[12px] border border-v2-teal focus:ring-v2-teal-shadow focus:border-v2-teal-shadow bg-white text-base"
            />
            <div class="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Right Navigation (Desktop) -->
        <div class="hidden md:flex items-center space-x-5">
          <!-- Login and Signup Buttons -->
          <div class="flex items-center space-x-4">
            <NuxtLink to="/v2/login" class="px-5 py-2.5 border border-v2-teal rounded-md text-base font-medium text-gray-700 transition-all duration-200"
              style="background: white;"
              :class="{ 'hover-connexion': true }">
              Connexion
            </NuxtLink>
            <NuxtLink 
              to="/v2/signup" 
              class="px-5 py-2.5 border-0 rounded-md text-base font-medium text-white relative transition-all duration-200"
              style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
              :class="{ 'hover-inscription': true }"
            >
              Inscription
            </NuxtLink>
          </div>
        </div>

        <!-- Mobile Nav Icons -->
        <div class="flex md:hidden items-center space-x-6">
          <!-- Chat Icon (Mobile) -->
          <NuxtLink to="/chat" class="relative inline-block" @click="closeMobileMenu">
            <img src="/logos/chat_icon.png" alt="Chat" class="h-8 w-8" />
            <!-- Notification Badge -->
            <span class="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs">
              1
            </span>
          </NuxtLink>

          <!-- Hamburger/Close Menu Toggle -->
          <button @click.stop="toggleMobileMenu" class="focus:outline-none menu-icon-container">
            <img v-if="!mobileMenuOpen" src="/logos/hamburger_icon.svg" alt="Menu" class="menu-icon" />
            <img v-else src="/logos/close_icon.svg" alt="Close" class="menu-icon" />
          </button>
        </div>
      </div>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex space-x-8 items-center justify-between">
        <div class="flex space-x-10">
          <NuxtLink to="/" class="text-base font-medium text-gray-700 hover:text-v2-teal">
            Accueil
          </NuxtLink>
          <NuxtLink to="/products" class="text-base font-medium text-gray-700 hover:text-v2-teal">
            Produits & Services
          </NuxtLink>
          <NuxtLink to="/v2/sell" class="text-base font-medium text-gray-700 hover:text-v2-teal">
            Vendre un produit
          </NuxtLink>
          <NuxtLink to="/about" class="text-base font-medium text-gray-700 hover:text-v2-teal">
            À propos
          </NuxtLink>
        </div>
        
        <!-- Chat Icon (Desktop) -->
        <NuxtLink to="/chat" class="relative p-1 inline-block">
          <img src="/logos/chat_icon.png" alt="Chat" class="h-10 w-10" />
          <!-- Notification Badge -->
          <span class="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs">
            1
          </span>
        </NuxtLink>
      </nav>

      <!-- Mobile Search (Visible on small screens only) -->
      <div class="md:hidden pt-2 pb-4">
        <div class="relative w-full">
          <input
            type="text"
            placeholder="Qu'est-ce que tu cherches ?"
            class="w-full pl-5 pr-14 py-3 rounded-[12px] border border-gray-300 focus:ring-v2-teal-shadow focus:border-v2-teal-shadow text-gray-500 text-base"
          />
          <div class="absolute inset-y-0 right-4 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Overlay when mobile menu is open -->
      <div 
        v-if="mobileMenuOpen" 
        class="fixed inset-0 bg-black bg-opacity-20 z-40"
        @click="closeMobileMenu"
      ></div>

      <!-- Mobile Menu Dropdown -->
      <div v-if="mobileMenuOpen" class="md:hidden bg-white rounded-lg shadow-lg py-4 px-6 absolute right-0 left-16 mx-4 top-16 z-50">
        <nav class="flex flex-col space-y-6">
          <NuxtLink to="/" class="text-center text-xl font-medium text-gray-700 hover:text-v2-teal py-2" @click="closeMobileMenu">
            Accueil
          </NuxtLink>
          <NuxtLink to="/products" class="text-center text-xl font-medium text-gray-700 hover:text-v2-teal py-2" @click="closeMobileMenu">
            Produits & Services
          </NuxtLink>
          <NuxtLink to="/v2/sell" class="text-center text-xl font-medium text-gray-700 hover:text-v2-teal py-2" @click="closeMobileMenu">
            Vendre un produit
          </NuxtLink>
          <NuxtLink to="/about" class="text-center text-xl font-medium text-gray-700 hover:text-v2-teal py-2" @click="closeMobileMenu">
            À propos
          </NuxtLink>
          
          <!-- Mobile Login/Signup Buttons -->
          <div class="flex flex-col space-y-4 pt-4">
            <NuxtLink to="/v2/login" class="w-full py-3.5 border border-v2-teal rounded-md text-center text-xl font-medium text-gray-700 transition-all duration-200"
              style="background: white;"
              :class="{ 'hover-connexion': true }"
              @click="closeMobileMenu">
              Connexion
            </NuxtLink>
            <NuxtLink 
              to="/v2/signup" 
              class="w-full py-3.5 border-0 rounded-md text-center text-xl font-medium text-white relative transition-all duration-200"
              style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
              :class="{ 'hover-inscription': true }"
              @click="closeMobileMenu"
            >
              Inscription
            </NuxtLink>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';

// Mobile menu state
const mobileMenuOpen = ref(false);
const route = useRoute();

// Toggle mobile menu
const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

// Close mobile menu
const closeMobileMenu = () => {
  mobileMenuOpen.value = false;
};

// Close menu when route changes
watch(() => route.path, () => {
  closeMobileMenu();
});

// Close menu when escape key is pressed
const handleEscKey = (event) => {
  if (event.key === 'Escape' && mobileMenuOpen.value) {
    closeMobileMenu();
  }
};

// Add event listener for escape key
onMounted(() => {
  document.addEventListener('keydown', handleEscKey);
});

// Clean up event listener
onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleEscKey);
});
</script>

<style>
/* Custom colors moved to global CSS */
.hover-connexion:hover {
  border-color: #568991;
  color: #568991;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.hover-connexion:active {
  transform: translateY(1px);
  box-shadow: 0 0 1px rgba(0, 0, 0, 0.1);
  border-color: #457176;
  color: #457176;
}

.hover-inscription:hover {
  transform: translateY(-1px) !important;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15) !important;
  background: linear-gradient(to bottom, #7daeb1, #5e9299) !important;
}

.hover-inscription:active {
  transform: translateY(0px) !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1) !important;
  background: linear-gradient(to bottom, #668e91, #4b787f) !important;
}

/* Menu icon styles */
.menu-icon-container {
  transition: transform 0.3s ease;
}

.menu-icon-container:hover .menu-icon {
  filter: invert(56%) sepia(11%) saturate(1068%) hue-rotate(143deg) brightness(87%) contrast(86%);
}

.menu-icon {
  transition: all 0.3s ease;
  width: 24px;
  height: 24px;
}

/* Mobile menu transition */
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Apply animation to mobile menu */
.md\:hidden.bg-white {
  animation: slideDown 0.2s ease-out;
}
</style> 