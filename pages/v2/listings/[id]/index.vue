<template>
    <div v-if="isLoading" class="text-center py-8">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-v2-teal mx-auto"></div>
    </div>
    <div v-else-if="listing" class="container mx-auto px-4 py-8">
        <div class="max-w-[552px] mb-6">
            <p class="font-['Plus_Jakarta_Sans'] font-medium text-[14px] md:text-[18px] leading-none">
                <span class="md:inline text-[#6C6C6C]">{{ listing.mainCategory }} {{ listing.mainCategory === 'Autres' ? '/' : `/ ${listing.subCategory} /` }}</span>
                <span class="block md:inline md:ml-1 text-black">{{ listing.title }}</span>
            </p>
        </div>
        <div class="flex flex-wrap -mx-4">
            <!-- Image Section -->
            <div class="w-full md:w-auto px-4 mb-8 flex justify-center">
                <ListingImageCarousel :images="listing.images" :listing-state="listingState"
                    @click-image="openCarousel" />
            </div>

            <!-- Details Section -->
            <div class="w-full md:flex-1 px-4 md:ml-[3vw] flex flex-col md:min-h-[600px]">
                <!-- Product Details -->
                <div class="mb-6 md:w-[85%]">
                    <h1 class="font-['Plus_Jakarta_Sans'] font-bold text-[24px] md:text-[32px] leading-none mb-6">{{
                        listing.title }}</h1>
                    <p
                        class="font-['Plus_Jakarta_Sans'] font-normal text-[16px] md:text-[20px] leading-none text-justify text-[#717171] mb-6">
                        {{ listing.description }}</p>
                    <p
                        class="font-['Plus_Jakarta_Sans'] font-bold text-[24px] md:text-[32px] leading-none mb-4 text-black md:mt-[5vh]">
                        {{ listing.price.toLocaleString() }} FG</p>

                    <!-- Status Information -->
                    <div class="mb-6">
                        <span v-if="listingState !== 'active'" class="px-3 py-1 text-sm font-semibold rounded-full"
                            :class="{
                                'bg-yellow-100 text-yellow-800': listingState === 'onhold',
                                'bg-red-100 text-red-800': listingState === 'sold'
                            }">
                            {{ listingState === 'onhold' ? 'En attente' : 'Vendu' }}
                        </span>
                    </div>
                </div>

                <!-- <div class="md:flex-grow"></div> -->

                <!-- Action Buttons -->
                <div class="space-y-3 mb-5 w-[85%] mx-auto md:w-full md:mx-0">
                    <button v-if="isAuthenticated" @click="isOwner ? handleEditListing() : openContactModal()"
                        class="w-full font-['Plus_Jakarta_Sans'] font-medium text-[20px] leading-none text-white px-4 py-3 rounded-lg hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        style="background: linear-gradient(180deg, #71A1A4 0%, #568991 100%);"
                        :disabled="!isOwner && listingState === 'sold'">
                        {{ isOwner ? 'Éditer/Supprimer l\'annonce' : 'Contacter le vendeur' }}
                    </button>

                    <!-- Owner Actions -->
                    <div v-if="isOwner" class="space-y-3">
                        <button v-if="listingState !== 'sold'" @click="toggleListingState"
                            class="w-full border border-gray-300 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium">
                            {{ listingState === 'active' ? 'Marquer comme en attente' : 'Marquer comme actif' }}
                        </button>

                        <button v-if="listingState === 'sold'" @click="updateListingState('active')"
                            class="w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium">
                            Réactiver l'annonce
                        </button>
                        <button v-else @click="markAsSold"
                            class="w-full bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium">
                            Marquer comme vendu
                        </button>
                    </div>

                    <!-- Login Button -->
                    <button v-else-if="!isAuthenticated" @click="redirectToLogin"
                        class="w-full font-['Plus_Jakarta_Sans'] font-medium text-[20px] leading-none text-white px-4 py-3 rounded-lg hover:opacity-90 transition-opacity duration-200"
                        style="background: linear-gradient(180deg, #71A1A4 0%, #568991 100%);">
                        Connectez-vous afin de contacter le vendeur
                    </button>
                </div>

                <!-- Seller Info Section -->
                <div class="py-4 bg-[#DDCDBA33] rounded-[0.5rem] mt-auto p-4 mb-5">
                    <div class="flex">
                        <!-- Profile Picture Column -->
                        <div class="w-1/6 flex justify-center items-start">
                            <div v-if="!listing.createdBy.profilePicture || listing.createdBy.profilePicture === ''"
                                class="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center border border-gray-200">
                                <svg class="w-8 h-8 text-gray-500" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <img v-else :src="listing.createdBy.profilePicture"
                                class="w-16 h-16 rounded-full object-cover border border-gray-200"
                                :alt="`${listing.createdBy.name}'s profile picture`">
                        </div>
                        
                        <!-- Info Column-->
                        <div class="w-full">
                            <NuxtLink :to="`/seller/${listing.createdBy._id}`" class="block group">
                                <p class="font-medium text-lg bg-gradient-to-b from-[#71A1A4] to-[#568991] bg-clip-text text-transparent">
                                    {{ listing.createdBy.name }}
                                </p>
                                <div class="flex items-center text-sm text-gray-600 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none"
                                        viewBox="0 0 24 24" stroke="url(#gradient-stroke)">
                                        <defs>
                                          <linearGradient id="gradient-stroke" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stop-color="#71A1A4" />
                                            <stop offset="100%" stop-color="#568991" />
                                          </linearGradient>
                                        </defs>
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {{ listing?.createdBy?.neighborhood ? `${listing.createdBy.neighborhood},
                                    ${listing.createdBy.town}` : listing?.createdBy?.town || 'Ville non spécifiée' }}
                                </div>
                                <div v-if="isAuthenticated" class="flex items-center text-sm text-gray-600 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" 
                                        viewBox="0 0 24 24" stroke="url(#gradient-stroke)">
                                        <defs>
                                          <linearGradient id="gradient-stroke" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stop-color="#71A1A4" />
                                            <stop offset="100%" stop-color="#568991" />
                                          </linearGradient>
                                        </defs>
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    {{ listing.createdBy.phoneNumber || 'Numéro non spécifié' }}
                                </div>
                            </NuxtLink>

                            <div class="mt-3 pt-3 border-t border-gray-100 flex justify-end">
                                <div class="relative inline-block">
                                    <button @click="router.push(`/seller/${listing.createdBy._id}`)" class="text-gray-800 px-4 py-2 rounded-[0.4rem] text-sm font-medium hover:bg-gray-50 transition-colors relative z-10 w-[123px]">
                                        Voir plus
                                    </button>
                                    <div class="absolute inset-0 rounded-lg bg-gradient-to-b from-[#71A1A4] to-[#568991]"></div>
                                    <div class="absolute inset-[1px] rounded-[0.4rem] bg-white"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modals -->
        <ContactSellerModal v-if="isContactModalOpen" :is-open="isContactModalOpen" :listing-id="route.params.id"
            :seller-id="listing?.createdBy?._id" @close="closeContactModal" />
        <ImageCarouselModal :images="listing.images" :initial-index="carouselIndex" :is-open="isCarouselOpen"
            @close="closeCarousel" />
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
const isCarouselOpen = ref(false);
const carouselIndex = ref(0);
const isContactModalOpen = ref(false);
const isLoading = ref(true);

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
    } finally {
        isLoading.value = false;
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

definePageMeta({
    layout: 'v2'
})
</script>