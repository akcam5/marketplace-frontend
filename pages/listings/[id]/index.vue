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
              :class="{
                'opacity-75': listingState !== 'active'
              }"
            >
            <!-- State Overlay (positioned above image but below click handler) -->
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
              'border-2 border-blue-500': currentImage === index,
              'opacity-75': listingState !== 'active'
            }"
          >
        </div>
      </div>

      <!-- Details Section -->
      <div class="w-full md:w-1/2 px-4">
        <!-- Title and Status Badge -->
        <div class="flex items-center gap-4 mb-4">
          <h1 class="text-3xl font-bold">{{ listing.title }}</h1>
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

        <!-- Price and Details -->
        <p class="text-2xl font-bold text-blue-600 mb-4">{{ listing.price }} FG</p>
        <p class="text-gray-600 mb-4">{{ listing.description }}</p>
        <p class="mb-2"><strong>Catégorie:</strong> {{ listing.mainCategory }}</p>
        <p class="mb-2"><strong>Sous-catégorie:</strong> {{ listing.subCategory }}</p>
        <p class="mb-4"><strong>Vendeur:</strong> {{ listing.createdBy.name }}</p>
        <p v-if="isAuthenticated" class="mb-4">
          <strong>Contact:</strong> {{ listing.createdBy?.phoneNumber }}
        </p>

        <!-- Action Buttons -->
        <div class="space-y-4">
          <!-- Contact/Edit Button -->
          <button
            v-if="isAuthenticated"
            @click="isOwner ? handleEditListing() : openContactModal()"
            class="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            :disabled="!isOwner && listingState === 'sold'"
          >
            {{ isOwner ? 'Éditer l\'annonce' : 'Contacter le vendeur' }}
          </button>

          <!-- State Management Buttons (for owners) -->
          <div v-if="isOwner" class="space-y-4">
            <!-- Toggle Active/OnHold -->
            <button
              v-if="listingState !== 'sold'"
              @click="toggleListingState"
              class="w-full border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition-colors duration-200"
            >
              {{ listingState === 'active' ? 'Marquer comme en attente' : 'Marquer comme actif' }}
            </button>

            <!-- Mark as Sold / Reactivate -->
            <button
              v-if="listingState === 'sold'"
              @click="updateListingState('active')"
              class="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors duration-200"
            >
              Réactiver l'annonce
            </button>
            <button
              v-else
              @click="markAsSold"
              class="w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors duration-200"
            >
              Marquer comme vendu
            </button>
          </div>

          <!-- Login Button (for non-authenticated users) -->
          <button
            v-else-if="!isAuthenticated"
            @click="router.push('/login')"
            class="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-200"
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
    <button @click="goBack" class="text-blue-500 underline">Retour</button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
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
  console.log('Opening contact modal');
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