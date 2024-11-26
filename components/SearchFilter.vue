<template>
  <div class="mb-8">
    <h2 class="text-2xl font-semibold mb-4">Recherche</h2>
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <input v-model="searchParams.keyword" type="text" placeholder="Mot-clé" class="w-full p-2 border rounded">
      <div class="flex space-x-4">
        <select v-model="searchParams.mainCategory" class="w-1/3 p-2 border rounded">
          <option value="">Toutes les catégories</option>
          <option v-for="category in mainCategories" :key="category" :value="category">{{ category }}</option>
        </select>
        <input v-model.number="searchParams.minPrice" type="number" placeholder="Prix min" class="w-1/3 p-2 border rounded">
        <input v-model.number="searchParams.maxPrice" type="number" placeholder="Prix max" class="w-1/3 p-2 border rounded">
      </div>
      <button type="submit" class="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-600">Rechercher</button>
    </form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCategories } from '~/composables/useCategories'

const emit = defineEmits(['search'])

const { getMainCategories } = useCategories()

const mainCategories = computed(() => getMainCategories())

const searchParams = ref({
  keyword: '',
  mainCategory: '',
  minPrice: null,
  maxPrice: null
})

const handleSubmit = () => {
  emit('search', searchParams.value)
}
</script>