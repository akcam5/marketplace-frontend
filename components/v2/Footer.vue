<template>
  <footer class="bg-v2-footer-bg border-t border-gray-200 mt-auto">
    <!-- Contact Info Band (Top) - Modified for mobile -->
    <div class="text-white py-3 md:py-4 relative" 
      style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);">
      <div class="container mx-auto px-3 md:px-6 lg:px-8">
        <!-- Mobile design -->
        <div class="md:hidden">
          <div class="flex items-center">
            <div class="w-2/5 pr-2">
              <p class="text-base md:text-lg font-normal leading-tight">Nous serons heureux de vous aider !</p>
            </div>
            <div class="w-3/5">
              <div class="flex items-center mb-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span class="text-sm">Conakry, Guinée</span>
              </div>
              <div class="flex items-center mb-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span class="text-sm whitespace-nowrap">+224 627 82 65 43</span>
              </div>
              <div class="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span class="text-sm">contact@kadeel.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Desktop design (unchanged) -->
        <div class="hidden md:grid md:grid-cols-4 gap-4 items-center">
          <div class="flex md:col-span-1 items-center justify-center md:justify-start mb-3 md:mb-0">
            <p class="text-base md:text-lg font-medium">Nous serons heureux de<br>vous aider !</p>
          </div>
          <div class="flex md:col-span-1 items-center justify-center md:justify-start mb-3 md:mb-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span class="text-base md:text-lg">Conakry, Guinée</span>
          </div>
          <div class="flex md:col-span-1 items-center justify-center md:justify-start mb-3 md:mb-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span class="text-base md:text-lg whitespace-nowrap">+224 627 82 65 43</span>
          </div>
          <div class="flex md:col-span-1 items-center justify-center md:justify-start">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span class="text-base md:text-lg">contact@kadeel.com</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Footer Content -->
    <div class="container mx-auto px-3 md:px-6 lg:px-8">
      <!-- Mobile design -->
      <div class="md:hidden py-4 md:py-8">
        <div class="mb-4 md:mb-8 px-2 md:px-6">
          <img src="/logos/kadeel_logo.svg" alt="Kadeel" class="h-10 md:h-16" />
          <p class="text-sm md:text-base text-gray-600 mb-4 md:mb-8 mt-2 md:mt-4">
            Est une plateforme e-commerce innovante qui connecte acheteurs et vendeurs dans un environnement sûr,
            simple et efficace
          </p>
        </div>

        <div class="grid grid-cols-2 gap-4 md:gap-8 mb-4 md:mb-8">
          <div>
            <h3 class="text-lg md:text-xl font-medium text-v2-teal mb-2 md:mb-4">Liens utiles</h3>
            <ul class="space-y-1.5 md:space-y-3">
              <li><NuxtLink to="/" class="text-sm md:text-base text-gray-600 hover:text-v2-teal">Accueil</NuxtLink></li>
              <li><NuxtLink to="/listings" class="text-sm md:text-base text-gray-600 hover:text-v2-teal">Produits & services</NuxtLink></li>
              <li><NuxtLink to="/create-listing" class="text-sm md:text-base text-gray-600 hover:text-v2-teal">Vendre sur Kadeel</NuxtLink></li>
            </ul>
          </div>

          <div>
            <h3 class="text-lg md:text-xl font-medium text-v2-teal mb-2 md:mb-4">Support</h3>
            <ul class="space-y-1.5 md:space-y-3">
              <li><NuxtLink to="/faq" class="text-sm md:text-base text-gray-600 hover:text-v2-teal">FAQ</NuxtLink></li>
              <li><NuxtLink to="/seller-guide" class="text-sm md:text-base text-gray-600 hover:text-v2-teal">Guide pour les vendeurs</NuxtLink></li>
            </ul>
          </div>
        </div>

        <div class="mb-4 md:mb-8">
          <h3 class="text-lg md:text-xl font-medium text-v2-teal mb-2 md:mb-4">Réseaux sociaux</h3>
          <ul class="space-y-1.5 md:space-y-3">
            <li class="flex items-center">
              <span class="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-v2-teal flex items-center justify-center">
                <svg class="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </span>
              <a href="https://www.facebook.com/share/16KvfKS3We/?mibextid=wwXIfr" target="_blank" class="text-sm md:text-base text-gray-600 hover:text-v2-teal">Facebook</a>
            </li>
            <li class="flex items-center">
              <span class="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-v2-teal flex items-center justify-center">
                <svg class="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </span>
              <a href="https://www.instagram.com/kadeel.market?igsh=MTA5bXZucWE4aHR6Yg==" target="_blank" class="text-sm md:text-base text-gray-600 hover:text-v2-teal">Instagram</a>
            </li>
            <li class="flex items-center">
              <span class="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-v2-teal flex items-center justify-center">
                <svg class="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </span>
              <a href="https://www.linkedin.com/company/kadeel-market" target="_blank" class="text-sm md:text-base text-gray-600 hover:text-v2-teal">LinkedIn</a>
            </li>
          </ul>
        </div>

        <!-- Copyright for mobile -->
        <div class="text-center pt-2 md:pt-4 border-t border-gray-200">
          <p class="text-center text-xs md:text-base text-gray-600">© {{ currentYear }} Kadeel Tous droits réservés.</p>
        </div>
      </div>

      <!-- Desktop design (unchanged) -->
      <div class="hidden md:grid md:grid-cols-4 gap-8 py-8">
        <!-- Company Info -->
        <div class="md:col-span-1">
          <div class="mb-4">
            <img src="/logos/kadeel_logo.svg" alt="Kadeel" class="h-12" />
          </div>
          <p class="text-base text-gray-600 mb-4">
            Est une plateforme e-commerce innovante qui connecte acheteurs et vendeurs dans un environnement sûr,
            simple et efficace
          </p>
        </div>

        <!-- Links Columns -->
        <div class="md:col-span-1">
          <h3 class="text-xl font-medium text-v2-teal mb-4">Liens utiles</h3>
          <ul class="space-y-3 text-base">
            <li><NuxtLink to="/" class="text-gray-600 hover:text-v2-teal">Accueil</NuxtLink></li>
            <li><NuxtLink to="/listings" class="text-gray-600 hover:text-v2-teal">Produits & services</NuxtLink></li>
            <li><NuxtLink to="/create-listing" class="text-gray-600 hover:text-v2-teal">Vendre sur Kadeel</NuxtLink></li>
          </ul>
        </div>

        <div class="md:col-span-1">
          <h3 class="text-xl font-medium text-v2-teal mb-4">Support</h3>
          <ul class="space-y-3 text-base">
            <li><NuxtLink to="/faq" class="text-gray-600 hover:text-v2-teal">FAQ</NuxtLink></li>
            <li><NuxtLink to="/seller-guide" class="text-gray-600 hover:text-v2-teal">Guide pour les vendeurs</NuxtLink></li>
          </ul>
        </div>

        <div class="md:col-span-1">
          <h3 class="text-xl font-medium text-v2-teal mb-4">Réseaux sociaux</h3>
          <ul class="space-y-3 text-base">
            <li>
              <a href="https://www.facebook.com/share/16KvfKS3We/?mibextid=wwXIfr" target="_blank" class="text-gray-600 hover:text-v2-teal flex items-center">
                <svg class="w-6 h-6 mr-2 text-v2-teal" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/kadeel.market?igsh=MTA5bXZucWE4aHR6Yg==" target="_blank" class="text-gray-600 hover:text-v2-teal flex items-center">
                <svg class="w-6 h-6 mr-2 text-v2-teal" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                Instagram
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/company/kadeel-market" target="_blank" class="text-gray-600 hover:text-v2-teal flex items-center">
                <svg class="w-6 h-6 mr-2 text-v2-teal" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Copyright at bottom - Desktop only -->
    <div class="border-t border-gray-200 py-4 bg-v2-footer-bg hidden md:block">
      <div class="container mx-auto px-4 md:px-6 lg:px-8">
        <p class="text-center text-base text-gray-600">© {{ currentYear }} Kadeel. Tous droits réservés.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Get current year for copyright
const currentYear = ref(new Date().getFullYear())
</script> 