<template>
  <div class="bg-white rounded-xl shadow-sm p-4">
    <!-- Mobile Search Trigger -->
    <div class="md:hidden">
      <button 
        @click="isSearchVisible = !isSearchVisible"
        class="w-full flex items-center justify-between px-3 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <div class="flex items-center text-gray-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Affiner la recherche
        </div>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          class="h-5 w-5 transition-transform" 
          :class="{ 'rotate-180': isSearchVisible }"
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </div>

    <!-- Search Form -->
    <div :class="{ 'hidden md:block': !isSearchVisible }">
      <div class="flex items-center justify-between mb-2 md:mb-4">
        <h2 class="text-2xl font-semibold hidden md:block">Recherche</h2>
        <button 
          v-if="hasActiveFilters"
          @click="clearFilters"
          class="text-gray-500 hover:text-gray-700 text-sm flex items-center transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Réinitialiser les filtres
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-2 md:space-y-3">
        <!-- Keyword Search -->
        <div class="relative">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input 
            v-model="searchParams.keyword" 
            type="text" 
            placeholder="Rechercher un article..." 
            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
        </div>

        <!-- Category and Price Filters -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4">
          <!-- Category Select -->
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </div>
            <select 
              v-model="searchParams.mainCategory" 
              class="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Toutes les catégories</option>
              <option v-for="category in mainCategories" :key="category" :value="category">{{ category }}</option>
            </select>
            <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <!-- Price Inputs -->
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span class="text-gray-400">FG</span>
            </div>
            <input 
              v-model.number="searchParams.minPrice" 
              type="number"
              min="0"
              @input="validatePrice('minPrice')"
              placeholder="Prix min" 
              class="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
          </div>

          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span class="text-gray-400">FG</span>
            </div>
            <input 
              v-model.number="searchParams.maxPrice" 
              type="number"
              min="0"
              @input="validatePrice('maxPrice')"
              placeholder="Prix max" 
              class="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
          </div>
        </div>

        <!-- Search Button -->
        <button 
          type="submit" 
          class="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors flex items-center justify-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Rechercher
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCategories } from '~/composables/useCategories'

const emit = defineEmits(['search'])
const isSearchVisible = ref(false)

const { getMainCategories } = useCategories()
const mainCategories = computed(() => getMainCategories())

const searchParams = ref({
  keyword: '',
  mainCategory: '',
  minPrice: null,
  maxPrice: null
})

// Check if any filters are active
const hasActiveFilters = computed(() => {
  return searchParams.value.keyword !== '' || 
         searchParams.value.mainCategory !== '' || 
         searchParams.value.minPrice !== null || 
         searchParams.value.maxPrice !== null
})

// Clear all filters
const clearFilters = () => {
  searchParams.value = {
    keyword: '',
    mainCategory: '',
    minPrice: null,
    maxPrice: null
  }
  handleSubmit() // Trigger search with cleared filters
}

// Validate price inputs
const validatePrice = (field) => {
  if (searchParams.value[field] < 0) {
    searchParams.value[field] = 0
  }
}

const handleSubmit = () => {
  emit('search', searchParams.value)
}
</script>