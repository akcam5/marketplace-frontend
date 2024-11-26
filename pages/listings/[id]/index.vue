<template>
  <div v-if="listing" class="container mx-auto px-4 py-8">
    <button @click="goBack" class="mb-6 text-gray-600 hover:text-gray-900 flex items-center">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      Retour
    </button>

    <div class="flex flex-wrap -mx-4">
      <!-- Image Section -->
      <div class="w-full md:w-1/2 px-4 mb-8">
        <div class="relative" style="padding-bottom: 100%;">
          <!-- Main Image -->
          <div class="absolute inset-0">
            <img 
              :src="listing.images[currentImage] || 'placeholder-image.jpg'" 
              :alt="listing.title"
              @click="openCarousel(currentImage)"
              class="w-full h-full object-cover rounded-lg shadow-md cursor-pointer"
              :class="{ 'opacity-75': listingState !== 'active' }"
            >
            <!-- State Overlay -->
            <div 
              v-if="listingState !== 'active'"
              class="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <span 
                class="px-6 py-2 text-xl font-bold rounded-full transform rotate-45"
                :class="{
                  'bg-yellow-500 text-white': listingState === 'onhold',
                  'bg-red-500 text-white': listingState === 'sold'
                }"
              >
                {{ listingState === 'onhold' ? 'En attente' : 'Vendu' }}
              </span>
            </div>
          </div>
        </div>

        <!-- Thumbnail Images -->
        <div class="flex mt-4 space-x-2 overflow-x-auto">
          <img 
            v-for="(image, index) in listing.images" 
            :key="index" 
            :src="image" 
            @click="currentImage = index"
            class="w-20 h-20 object-cover rounded cursor-pointer"
            :class="{ 
              'border-2 border-indigo-500': currentImage === index,
              'opacity-75': listingState !== 'active'
            }"
          >
        </div>
      </div>

      <!-- Details Section -->
      <div class="w-full md:w-1/2 px-4">
        <!-- Title and Price Section -->
        <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div class="flex items-center gap-4 mb-3">
            <h1 class="text-2xl font-bold text-gray-900">{{ listing.title }}</h1>
            <span 
              v-if="listingState !== 'active'" 
              class="px-3 py-1 text-sm font-semibold rounded-full"
              :class="{
                'bg-yellow-100 text-yellow-800': listingState === 'onhold',
                'bg-red-100 text-red-800': listingState === 'sold'
              }"
            >
              {{ listingState === 'onhold' ? 'En attente' : 'Vendu' }}
            </span>
          </div>
          <div class="flex items-center justify-between">
            <p class="text-3xl font-bold text-indigo-600">{{ listing.price }} FG</p>
            <div class="text-sm text-gray-500">
              <div class="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Publié le {{ new Date(listing.created).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }) }}
              </div>
            </div>
          </div>
        </div>

        <!-- Product Details -->
        <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div class="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p class="text-sm text-gray-500 mb-1">Catégorie</p>
              <p class="font-medium">{{ listing.mainCategory }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500 mb-1">Sous-catégorie</p>
              <p class="font-medium">{{ listing.subCategory }}</p>
            </div>
          </div>
          <div>
            <p class="text-sm text-gray-500 mb-1">Description</p>
            <p class="text-gray-900">{{ listing.description }}</p>
          </div>
        </div>

        <!-- Seller Info Section -->
        <div class="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div class="flex items-center">
            <NuxtLink 
              :to="`/seller/${listing.createdBy._id}`"
              class="flex items-center flex-grow group"
            >
              <!-- Profile Picture -->
              <div v-if="!listing.createdBy.profilePicture || listing.createdBy.profilePicture === ''" 
                class="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center border border-gray-200">
                <svg class="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <img 
                v-else
                :src="listing.createdBy.profilePicture" 
                class="w-10 h-10 rounded-full object-cover border border-gray-200"
                :alt="`${listing.createdBy.name}'s profile picture`"
              >
              
              <div class="ml-3 flex-grow">
                <p class="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {{ listing.createdBy.name }}
                </p>
                <div class="flex items-center text-sm text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {{ listing.createdBy.town || 'Ville non spécifiée' }}
                </div>
              </div>
              
              <div class="text-indigo-600 group-hover:translate-x-1 transition-transform duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                </svg>
              </div>
            </NuxtLink>
          </div>
          
          <div v-if="isAuthenticated" class="mt-3 pt-3 border-t border-gray-100">
            <div class="flex items-center text-gray-600 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {{ listing.createdBy.phoneNumber || 'Numéro non spécifié' }}
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="space-y-3">
          <button
            v-if="isAuthenticated"
            @click="isOwner ? handleEditListing() : openContactModal()"
            class="w-full bg-indigo-600 text-white px-4 py-3 rounded-lg hover:bg-indigo-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            :disabled="!isOwner && listingState === 'sold'"
          >
            {{ isOwner ? 'Éditer l\'annonce' : 'Contacter le vendeur' }}
          </button>

          <!-- Owner Actions -->
          <div v-if="isOwner" class="space-y-3">
            <button
              v-if="listingState !== 'sold'"
              @click="toggleListingState"
              class="w-full border border-gray-300 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
            >
              {{ listingState === 'active' ? 'Marquer comme en attente' : 'Marquer comme actif' }}
            </button>

            <button
              v-if="listingState === 'sold'"
              @click="updateListingState('active')"
              class="w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium"
            >
              Réactiver l'annonce
            </button>
            <button
              v-else
              @click="markAsSold"
              class="w-full bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium"
            >
              Marquer comme vendu
            </button>
          </div>

          <!-- Login Button -->
          <button
            v-else-if="!isAuthenticated"
            @click="redirectToLogin"
            class="w-full bg-indigo-600 text-white px-4 py-3 rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium"
          >
            Connectez-vous afin de contacter le vendeur
          </button>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <ContactSellerModal 
      v-if="isContactModalOpen"
      :is-open="isContactModalOpen"
      :listing-id="route.params.id"
      :seller-id="listing?.createdBy?._id" 
      @close="closeContactModal" 
    />
    <ImageCarouselModal 
      :images="listing.images" 
      :initial-index="carouselIndex" 
      :is-open="isCarouselOpen"
      @close="closeCarousel" 
    />
  </div>

  <div v-else class="text-center py-8">
    <p class="text-gray-600">Annonce introuvable ou indisponible.</p>
    <button @click="goBack" class="text-indigo-600 underline">Retour</button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useApi } from '~/composables/useApi';
import ImageCarouselModal from '~/components/ImageCarouselModal.vue';
import ContactSellerModal from '~/components/ContactSellerModal.vue';
import { useAuthStore } from '~/store/auth';

const route = useRoute();
const router = useRouter();
const { get, put } = useApi();

const authStore = useAuthStore();
const isAuthenticated = computed(() => authStore.isAuthenticated);
const user = ref(authStore.getCurrentUser);
const listing = ref(null);
const currentImage = ref(0);
const isCarouselOpen = ref(false);
const carouselIndex = ref(0);
const isContactModalOpen = ref(false);

const listingState = computed(() => {
  return listing.value?.state || 'active';
});

const isOwner = computed(() => {
  return listing.value?.createdBy?._id === user.value?._id;
});

const fetchListing = async () => {
  try {
    const { data } = await get(`/listings/${route.params.id}`);
    listing.value = data._rawValue;
  } catch (error) {
    console.error('Error loading listing:', error);
    router.push('/404');
  }
};

const updateListingState = async (newState) => {
  try {
    const { data } = await put(`/listings/${route.params.id}/state`, { state: newState });
    listing.value = data._rawValue;
  } catch (error) {
    console.error('Error updating listing state:', error);
  }
};

const toggleListingState = () => {
  const newState = listingState.value === 'active' ? 'onhold' : 'active';
  updateListingState(newState);
};

const markAsSold = () => {
  updateListingState('sold');
};

const openContactModal = () => {
  isContactModalOpen.value = true;
};

const closeContactModal = () => {
  isContactModalOpen.value = false;
};

onNuxtReady(fetchListing);

const goBack = () => {
  if (window.history.length > 2) {
    router.go(-1);
  } else {
    router.push('/');
  }
};

const redirectToLogin = () => {
  localStorage.setItem('redirectAfterLogin', `/listings/${route.params.id}`);
  router.push('/login');
};

const handleEditListing = () => {
  router.push(`/listings/${route.params.id}/edit`);
};

const openCarousel = (index) => {
  carouselIndex.value = index;
  isCarouselOpen.value = true;
};

const closeCarousel = () => {
  isCarouselOpen.value = false;
};
</script>