<template>
  <div class="w-full">
    <div class="w-[85%] mx-auto">
      <HeroSection />
      <WhyKadeelSection />
      <CategorySection />
      <RecentListingsSection :recentListings="recentListings" :isLoading="isLoading" />
    </div>
  </div>
</template>

<script setup>
import HeroSection from '~/components/v2/HeroSection.vue'
import WhyKadeelSection from '~/components/v2/WhyKadeelSection.vue'
import CategorySection from '~/components/v2/CategorySection.vue'
import RecentListingsSection from '~/components/v2/RecentListingsSection.vue'
import { useListingsStore } from '~/store/listings'
import { storeToRefs } from 'pinia'

// Get listings store and references
const listingsStore = useListingsStore()
const { recentListings, isLoading } = storeToRefs(listingsStore)
const { fetchRecentListings } = listingsStore

// Fetch recent listings on page load
onNuxtReady(async () => {
  await useAsyncData('recentListings', () => fetchRecentListings())
})

definePageMeta({
  layout: 'v2'
})

useHead({
  title: 'Accueil - Kadeel',
  meta: [
    { name: 'description', content: 'Accueil de Kadeel' }
  ]
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}

/* Mobile optimizations */
@media (max-width: 768px) {
  .w-full > div {
    width: 95%;
  }
}
</style>
