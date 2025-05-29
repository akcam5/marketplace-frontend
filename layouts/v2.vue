<template>
  <div class="flex flex-col min-h-screen bg-v2-background">
    <!-- Header -->
    <HeaderV2 />
    
    <!-- Main Content -->
    <main class="flex-grow">
      <slot />
    </main>
    
    <!-- Footer -->
    <FooterV2 />
    
    <!-- Toast Notifications -->
    <Toast />
  </div>
</template>

<script setup>
import HeaderV2 from '~/components/v2/Header.vue'
import FooterV2 from '~/components/v2/Footer.vue'
import Toast from '~/components/Toast.vue'
</script> 