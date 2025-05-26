<template>
  <div 
    :class="[
      'rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden',
      sizeClasses,
      !user?.profilePicture ? 'bg-v2-teal/20' : ''
    ]"
  >
    <!-- Profile Picture -->
    <img
      v-if="user?.profilePicture"
      :src="user.profilePicture"
      :alt="`Photo de profil de ${user.name || 'Utilisateur'}`"
      class="w-full h-full object-cover"
      @error="onImageError"
    />
    
    <!-- Fallback to Initials -->
    <span 
      v-else
      :class="[
        'font-medium text-v2-teal',
        textSizeClasses
      ]"
    >
      {{ getInitials(user?.name) }}
    </span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  user: {
    type: Object,
    default: () => ({})
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  }
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10', 
    lg: 'w-12 h-12'
  }
  return sizes[props.size] || sizes.md
})

const textSizeClasses = computed(() => {
  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }
  return textSizes[props.size] || textSizes.md
})

const getInitials = (name) => {
  if (!name) return '?'
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

const onImageError = (event) => {
  // Hide the image if it fails to load, fallback to initials will show
  event.target.style.display = 'none'
}
</script> 