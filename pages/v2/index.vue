<template>
  <div class="w-full">
    <div class="w-[85%] mx-auto">
      <HeroSection />
      <WhyKadeelSection />
      <CategorySection />
      <RecentListingsSection />
    </div>
  </div>
</template>

<script setup>
import HeroSection from '~/components/v2/HeroSection.vue'
import WhyKadeelSection from '~/components/v2/WhyKadeelSection.vue'
import CategorySection from '~/components/v2/CategorySection.vue'
import RecentListingsSection from '~/components/v2/RecentListingsSection.vue'

definePageMeta({
  layout: 'v2'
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
</style>
