<template>
  <div class="space-y-2">
    <!-- Version mobile : liste défilante horizontale -->
    <div class="md:hidden overflow-x-auto whitespace-nowrap pb-2">
      <!-- Bouton "Toutes les catégories" -->
      <button
        @click="$emit('select', '')"
        :class="[
          'inline-flex flex-col items-center justify-center p-2 mr-3 rounded-lg shadow-md transition-colors duration-200',
          selectedCategory === '' ? 'bg-indigo-100 text-blue-700' : 'bg-white hover:bg-indigo-50'
        ]"
      >
        <component :is="allCategoriesIcon" class="w-5 h-5 mb-1" :class="selectedCategory === '' ? 'text-blue-700' : 'text-blue-500'" />
        <span class="text-xs font-medium">Toutes les catégories</span>
      </button>
      
      <!-- Autres catégories -->
      <button
        v-for="category in categories"
        :key="category.name"
        @click="$emit('select', category.name)"
        :class="[
          'inline-flex flex-col items-center justify-center p-2 mr-3 rounded-lg shadow-md transition-colors duration-200',
          selectedCategory === category.name ? 'bg-indigo-100 text-blue-700' : 'bg-white hover:bg-indigo-50'
        ]"
      >
        <component :is="getCategoryIcon(category.name)" class="w-5 h-5 mb-1" :class="selectedCategory === category.name ? 'text-blue-700' : 'text-blue-500'" />
        <span class="text-xs font-medium">{{ category.name }}</span>
      </button>
    </div>

    <!-- Version desktop : liste défilante verticale -->
    <div class="hidden md:block overflow-y-auto max-h-[calc(100vh-200px)]">
      <!-- Bouton "Toutes les catégories" -->
      <button
        @click="$emit('select', '')"
        :class="[
          'flex items-center w-full p-3 mb-2 rounded-lg shadow-md transition-colors duration-200',
          selectedCategory === '' ? 'bg-indigo-100 text-blue-700' : 'bg-white hover:bg-indigo-50'
        ]"
      >
        <component :is="allCategoriesIcon" class="w-6 h-6 mr-3 flex-shrink-0" :class="selectedCategory === '' ? 'text-blue-700' : 'text-blue-500'" />
        <span class="font-medium">Toutes les catégories</span>
      </button>
      
      <!-- Autres catégories -->
      <button
        v-for="category in categories"
        :key="category.name"
        @click="$emit('select', category.name)"
        :class="[
          'flex items-center w-full p-3 mb-2 rounded-lg shadow-md transition-colors duration-200',
          selectedCategory === category.name ? 'bg-indigo-100 text-blue-700' : 'bg-white hover:bg-indigo-50'
        ]"
      >
        <component :is="getCategoryIcon(category.name)" class="w-6 h-6 mr-3 flex-shrink-0" :class="selectedCategory === category.name ? 'text-blue-700' : 'text-blue-500'" />
        <span class="font-medium">{{ category.name }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCategories } from '~/composables/useCategories'
import { Grid } from 'lucide-vue-next'

const props = defineProps({
  selectedCategory: {
    type: String,
    default: ''
  }
})

const { getCategories, getCategoryIcon } = useCategories()

const categories = computed(() => getCategories())

// Icône pour "Toutes les catégories"
const allCategoriesIcon = Grid

defineEmits(['select'])
</script>