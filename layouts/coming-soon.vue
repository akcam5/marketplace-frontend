<template>
  <div class="min-h-screen w-full overflow-x-hidden">
    <slot />
  </div>
</template>

<script setup>
// This is a minimal layout that just renders the content at full height and width
// with overflow handling to prevent horizontal scrolling on small devices
</script>

<style>
/* Ensure the page takes up full height on mobile browsers */
html, body {
  height: 100%;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

/* Add viewport meta tag for proper mobile scaling */
</style> 