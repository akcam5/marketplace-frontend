<template>
  <header class="bg-v2-background">
    <div class="container mx-auto px-4 md:px-6 lg:px-8">
      <!-- Upper Navigation -->
      <div class="flex items-center justify-between h-16 md:h-20 pt-1 md:pt-2">
        <!-- Logo with maximized space utilization -->
        <NuxtLink to="/" class="flex-shrink-0 flex items-center h-full py-0" @click="closeMobileMenu">
          <img src="/logos/kadeel_logo.svg" alt="Kadeel" class="h-full max-h-7 md:max-h-9 object-contain" />
        </NuxtLink>

        <!-- Desktop Search Bar (hidden on mobile) -->
        <div v-if="route.path === '/'" class="hidden md:flex flex-1 max-w-sm lg:max-w-md xl:max-w-lg ml-4 lg:ml-6 mr-4 lg:mr-auto">
          <div class="relative w-full">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Qu'est-ce que tu cherches ?"
              class="w-full pl-5 pr-14 py-3.5 rounded-[12px] border border-v2-teal focus:ring-v2-teal-shadow focus:border-v2-teal-shadow bg-white text-base"
              @keyup.enter="handleSearch"
            />
            <div class="absolute inset-y-0 right-0 pr-4 flex items-center">
              <button @click="handleSearch" class="p-1 hover:bg-gray-100 rounded-full transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-400 hover:text-v2-teal transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Right Navigation (Desktop) -->
        <div class="hidden md:flex items-center space-x-5">
          <!-- User profile or Login/Signup Buttons -->
          <div v-if="isAuthenticated" class="relative">
            <div ref="profileDropdownRef" @click="toggleUserDropdown" class="flex items-center cursor-pointer">
              <div class="flex items-center space-x-3">
                  <!-- Dropdown chevron -->
                  <svg 
                    :class="{ 'transform rotate-180 transition-transform duration-200': userDropdownOpen }"
                    class="w-4 h-4 transition-transform duration-200 text-gray-600" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                <!-- User avatar with fallback to initials -->
                <div class="relative w-10 h-10 rounded-full overflow-hidden">
                  <img 
                    v-if="hasProfilePicture" 
                    :src="profilePictureUrl" 
                    alt="Profile" 
                    class="w-full h-full object-cover"
                  />
                  <div 
                    v-else 
                    class="w-full h-full bg-gray-200 text-teal-600 flex items-center justify-center font-bold text-lg"
                  >
                    {{ userInitials }}
                  </div>
                </div>
                <div class="user-info flex items-center">
                  <!-- User name and badge in vertical stack -->
                  <div class="flex flex-col mr-2">
                    <span class="text-base font-medium" style="color: #568991;">{{ displayUserName }}</span>
                    <div class="verified-badge flex items-center py-0.5 rounded-full bg-blue-100">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 mr-1 text-blue-600">
                        <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                      </svg>
                      <span class="text-xs text-gray-600">Vendeur vérifié</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- User Dropdown -->
            <div v-if="userDropdownOpen" class="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-[#F3F3F1]/60 backdrop-blur-sm ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
              <div class="py-1">
                <NuxtLink to="/profile" class="block px-4 py-2 flex items-center text-sm text-gray-700 hover:text-v2-teal hover:font-bold" @click="closeUserDropdown">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Mon profil
                </NuxtLink>
                <button @click="logout" class="w-full text-left px-4 py-2 flex items-center text-sm text-gray-700 hover:text-v2-teal hover:font-bold">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Déconnexion
                </button>
              </div>
            </div>
          </div>
          
          <div v-else class="flex items-center space-x-4">
            <NuxtLink to="/login" class="px-5 py-2.5 border border-v2-teal rounded-md text-base font-medium text-gray-700 transition-all duration-200"
              style="background: white;"
              :class="{ 'hover-connexion': true }">
              Connexion
            </NuxtLink>
            <NuxtLink 
              to="/signup" 
              class="px-5 py-2.5 border-0 rounded-md text-base font-medium text-white relative transition-all duration-200"
              style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
              :class="{ 'hover-inscription': true }"
            >
              Inscription
            </NuxtLink>
          </div>
        </div>

        <!-- Mobile Nav Icons -->
        <div class="flex md:hidden items-center space-x-3">
          <!-- Chat Icon (Mobile) -->
          <NuxtLink v-if="route.path !== '/chat'" to="/chat" class="relative inline-block" @click="closeMobileMenu">
            <img src="/logos/chat_icon.png" alt="Chat" class="h-6 w-6" />
            <!-- Notification Badge -->
            <span 
              v-if="unreadCount > 0"
              class="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-white text-xs"
            >
              {{ unreadCount }}
            </span>
          </NuxtLink>

          <!-- Hamburger/Close Menu Toggle -->
          <button @click.stop="toggleMobileMenu" class="focus:outline-none menu-icon-container">
            <img v-if="!mobileMenuOpen" src="/logos/hamburger_icon.svg" alt="Menu" class="menu-icon h-5 w-5" />
            <img v-else src="/logos/close_icon.svg" alt="Close" class="menu-icon h-5 w-5" />
          </button>
        </div>
      </div>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex space-x-8 items-center justify-between">
        <div class="flex space-x-10">
          <NuxtLink to="/" class="text-base font-medium text-gray-700 hover:text-v2-teal">
            Accueil
          </NuxtLink>
          <NuxtLink to="/listings" class="text-base font-medium text-gray-700 hover:text-v2-teal">
            Produits & Services
          </NuxtLink>
          <NuxtLink to="/create-listing" class="text-base font-medium text-gray-700 hover:text-v2-teal">
            Vendre un produit
          </NuxtLink>
          <NuxtLink to="/about" class="text-base font-medium text-gray-700 hover:text-v2-teal">
            À propos
          </NuxtLink>
          <NuxtLink to="/jobs" class="text-base font-medium text-gray-700 hover:text-v2-teal">
            Kadeel Jobs
          </NuxtLink>
        </div>
        
        <!-- Chat Icon (Desktop) -->
        <NuxtLink v-if="route.path !== '/chat'" to="/chat" class="relative p-1 inline-block">
          <img src="/logos/chat_icon.png" alt="Chat" class="h-10 w-10" />
          <!-- Notification Badge -->
          <span 
            v-if="unreadCount > 0"
            class="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs"
          >
            {{ unreadCount }}
          </span>
        </NuxtLink>
      </nav>

      <!-- Mobile Search (Visible on small screens only) -->
      <div v-if="route.path === '/'" class="md:hidden pb-2">
        <div class="relative w-full">
          <input
            v-model="mobileSearchQuery"
            type="text"
            placeholder="Qu'est-ce que tu cherches ?"
            class="w-full pl-4 pr-10 py-2 rounded-[10px] border border-gray-300 focus:ring-v2-teal-shadow focus:border-v2-teal-shadow text-gray-500 text-sm"
            @keyup.enter="handleMobileSearch"
          />
          <div class="absolute inset-y-0 right-3 flex items-center">
            <button @click="handleMobileSearch" class="p-1 hover:bg-gray-100 rounded-full transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 hover:text-v2-teal transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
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
      <div v-if="mobileMenuOpen" class="md:hidden bg-white rounded-lg shadow-lg py-2 px-3 absolute right-0 left-30 mx-4 top-14 z-50 max-w-[220px]">
        <nav class="flex flex-col space-y-2">
          <!-- User info section at the top in mobile menu for authenticated users -->
          <div v-if="isAuthenticated" class="flex items-center space-x-2 justify-center mb-1">
            <!-- User avatar with fallback to initials -->
            <div class="w-8 h-8 rounded-full overflow-hidden">
              <img 
                v-if="hasProfilePicture" 
                :src="profilePictureUrl" 
                alt="Profile" 
                class="w-full h-full object-cover"
              />
              <div 
                v-else 
                class="w-full h-full bg-gray-200 text-teal-600 flex items-center justify-center font-bold text-md"
              >
                {{ userInitials }}
              </div>
            </div>
            <div>
              <div class="text-sm font-medium" style="color: #568991;">{{ displayUserName }}</div>
              <div class="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-3 h-3 mr-1 text-blue-600">
                  <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                </svg>
                <span class="text-xs text-gray-600">Vendeur vérifié</span>
              </div>
            </div>
          </div>

          <NuxtLink to="/" class="text-center text-sm font-medium text-gray-700 hover:text-v2-teal py-1" @click="closeMobileMenu">
            Accueil
          </NuxtLink>
          <NuxtLink to="/listings" class="text-center text-sm font-medium text-gray-700 hover:text-v2-teal py-1" @click="closeMobileMenu">
            Produits & Services
          </NuxtLink>
          <NuxtLink to="/create-listing" class="text-center text-sm font-medium text-gray-700 hover:text-v2-teal py-1" @click="closeMobileMenu">
            Vendre un produit
          </NuxtLink>
          <NuxtLink to="/about" class="text-center text-sm font-medium text-gray-700 hover:text-v2-teal py-1" @click="closeMobileMenu">
            À propos
          </NuxtLink>
          <NuxtLink to="/jobs" class="text-center text-sm font-medium text-gray-700 hover:text-v2-teal py-1" @click="closeMobileMenu">
            Kadeel Jobs
          </NuxtLink>
          <!-- Mobile User Profile or Login/Signup Buttons -->
          <div v-if="isAuthenticated" class="flex flex-col space-y-1.5 pt-1.5">
            <NuxtLink to="/profile" 
              class="w-full py-1.5 border border-v2-teal rounded-md text-center text-sm font-medium text-gray-700 transition-all duration-200"
              style="background: white;"
              :class="{ 'hover-connexion': true }"
              @click="closeMobileMenu">
              Mon profil
            </NuxtLink>
            <button 
              @click="logout"
              class="w-full py-1.5 border-0 rounded-md text-center text-sm font-medium text-white relative transition-all duration-200 flex items-center justify-center"
              style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
              :class="{ 'hover-inscription': true }"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Déconnexion
            </button>
          </div>
          <div v-else class="flex flex-col space-y-1.5 pt-1.5">
            <NuxtLink to="/login" class="w-full py-1.5 border border-v2-teal rounded-md text-center text-sm font-medium text-gray-700 transition-all duration-200"
              style="background: white;"
              :class="{ 'hover-connexion': true }"
              @click="closeMobileMenu">
              Connexion
            </NuxtLink>
            <NuxtLink 
              to="/signup" 
              class="w-full py-1.5 border-0 rounded-md text-center text-sm font-medium text-white relative transition-all duration-200"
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
import { ref, onMounted, onBeforeUnmount, onUnmounted, watch, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '~/store/auth';
import { useChatStore } from '~/store/chat';
import { storeToRefs } from 'pinia';

// Mobile menu state
const mobileMenuOpen = ref(false);
const route = useRoute();

// Search state
const searchQuery = ref('');
const mobileSearchQuery = ref('');

// User authentication state from auth store
const authStore = useAuthStore();
const { user } = storeToRefs(authStore);
const isAuthenticated = computed(() => authStore.isAuthenticated);

// Chat notification state
const chatStore = useChatStore();
const { unreadCount } = storeToRefs(chatStore);

// User dropdown state
const userDropdownOpen = ref(false);
const profileDropdownRef = ref(null);

// Generate initials from user name
const userInitials = computed(() => {
  if (!hasUserName.value) return 'U';
  
  return displayUserName.value
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase();
});

// Computed property specifically for profile picture visibility
const hasProfilePicture = computed(() => {
  if (!user.value) return false;
  
  const profilePicture = user.value.profilePicture;
  
  // Strict validation: must be a non-empty string after trimming
  return !!(
    profilePicture && 
    typeof profilePicture === 'string' && 
    profilePicture.trim() !== '' &&
    profilePicture.trim().length > 0
  );
});

// Computed property for the clean profile picture URL
const profilePictureUrl = computed(() => {
  if (!hasProfilePicture.value) return null;
  return user.value.profilePicture.trim();
});

// Computed property for user name validation
const hasUserName = computed(() => {
  if (!user.value) return false;
  
  const userName = user.value.name;
  return !!(
    userName && 
    typeof userName === 'string' && 
    userName.trim() !== '' &&
    userName.trim().length > 0
  );
});

// Computed property for the clean user name
const displayUserName = computed(() => {
  if (!hasUserName.value) return 'Utilisateur';
  return user.value.name.trim();
});

// Initialize auth
onNuxtReady(async () => {
  // Check localStorage for token
  if (import.meta.client) {
    const savedToken = localStorage.getItem('authToken');
    
    // If token exists but store doesn't have it, try to restore
    if (savedToken && !authStore.token) {
      authStore.setToken(savedToken);
    }
  }
  
  // Fetch user data if authenticated
  if (authStore.isAuthenticated && !user.value) {
    try {
      await authStore.fetchUser();
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  }
});

// Toggle mobile menu
const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
  if (mobileMenuOpen.value) {
    closeUserDropdown();
  }
};

// Close mobile menu
const closeMobileMenu = () => {
  mobileMenuOpen.value = false;
};

// Toggle user dropdown
const toggleUserDropdown = () => {
  userDropdownOpen.value = !userDropdownOpen.value;
};

// Close user dropdown
const closeUserDropdown = () => {
  userDropdownOpen.value = false;
};

// Logout function
const logout = async () => {
  await authStore.logout();
  closeUserDropdown();
  closeMobileMenu();
  navigateTo('/');
};

// Search functions
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    navigateTo(`/listings?search=${encodeURIComponent(searchQuery.value.trim())}`);
  }
};

const handleMobileSearch = () => {
  if (mobileSearchQuery.value.trim()) {
    navigateTo(`/listings?search=${encodeURIComponent(mobileSearchQuery.value.trim())}`);
    closeMobileMenu(); // Close mobile menu after search
  }
};

// Close menu when route changes
watch(() => route.path, () => {
  closeMobileMenu();
  closeUserDropdown();
});

// Close menus when clicking outside
const handleClickOutside = (event) => {
  // If we have a reference to the dropdown container
  if (profileDropdownRef.value && !profileDropdownRef.value.contains(event.target)) {
    closeUserDropdown();
  }
};

// Close menu when escape key is pressed
const handleEscKey = (event) => {
  if (event.key === 'Escape') {
    if (mobileMenuOpen.value) {
      closeMobileMenu();
    }
    if (userDropdownOpen.value) {
      closeUserDropdown();
    }
  }
};

// Set up polling for unread messages if user is authenticated
const pollInterval = ref(null)

// Function to start polling
const startPolling = () => {
  // Clear any existing interval first to prevent duplicates
  stopPolling();
  
  // Start the new interval
  pollInterval.value = setInterval(async () => {
    try {
      await chatStore.fetchUnreadCount();
    } catch (error) {
      console.error('Error fetching unread count:', error);
    }
  }, 30000); // Poll every 30 seconds
};

// Function to stop polling
const stopPolling = () => {
  if (pollInterval.value) {
    clearInterval(pollInterval.value);
    pollInterval.value = null;
  }
};

// Watch authentication state to start/stop polling
watch(() => isAuthenticated.value, (newAuthState) => {
  if (newAuthState) {
    // User is now authenticated, start polling
    startPolling();
    
    // Also fetch immediately
    chatStore.fetchUnreadCount();
  } else {
    // User is no longer authenticated, stop polling
    stopPolling();
  }
}, { immediate: true });

// Add event listeners
onMounted(() => {
  document.addEventListener('keydown', handleEscKey);
  document.addEventListener('click', handleClickOutside);
  
  // Ensure polling is started if the user is already authenticated
  if (isAuthenticated.value && !pollInterval.value) {
    startPolling();
    // Also fetch immediately on mount
    chatStore.fetchUnreadCount();
  }
});

// Clean up event listeners
onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleEscKey);
  document.removeEventListener('click', handleClickOutside);
});

// Make sure to clean up the interval
onUnmounted(() => {
  stopPolling();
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

/* User dropdown animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.absolute.right-0.mt-2 {
  animation: fadeIn 0.2s ease-out;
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