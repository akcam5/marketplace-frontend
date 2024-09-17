<template>
  <div>
    <!-- Version mobile : liste défilante horizontale -->
    <div class="md:hidden overflow-x-auto whitespace-nowrap pb-4">
      <button
        v-for="category in categories"
        :key="category.name"
        @click="$emit('select', category.name)"
        class="inline-flex flex-col items-center justify-center p-3 mr-4 bg-white rounded-lg shadow-md hover:bg-blue-50 transition-colors duration-200"
      >
        <component :is="category.icon" class="w-6 h-6 mb-2 text-blue-500" />
        <span class="text-xs font-medium">{{ category.name }}</span>
      </button>
    </div>

    <!-- Version desktop : liste défilante verticale -->
    <div class="hidden md:block overflow-y-auto max-h-[calc(100vh-200px)]">
      <button
        v-for="category in categories"
        :key="category.name"
        @click="$emit('select', category.name)"
        class="flex items-center w-full p-3 mb-2 bg-white rounded-lg shadow-md hover:bg-blue-50 transition-colors duration-200"
      >
        <component :is="category.icon" class="w-6 h-6 mr-3 text-blue-500 flex-shrink-0" />
        <span class="font-medium">{{ category.name }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import * as LucideIcons from 'lucide-vue-next'

const categoryData = [
  { name: 'Électronique', icon: 'ShoppingCart' },
  { name: 'Équipement Industriel', icon: 'Tool' },
  { name: 'Mode', icon: 'Shirt' },
  { name: 'Services', icon: 'Briefcase' },
  { name: 'Livres et Médias', icon: 'Book' },
  { name: 'Événements et Billetterie', icon: 'Ticket' },
  { name: 'Animaux', icon: 'PawPrint' },
  { name: 'Bébé et Enfants', icon: 'Baby' },
  { name: 'Beauté', icon: 'Sparkles' },
  { name: 'Automobile', icon: 'Car' },
  { name: 'Alimentation', icon: 'Apple' },
  { name: 'Sports et Loisirs', icon: 'Football' },
  { name: 'Maison et Jardin', icon: 'Home' },
  { name: 'Offres d\'emploi', icon: 'Briefcase' },
  { name: 'Demandes d\'emploi', icon: 'FileSearch' },
  { name: 'Immobilier', icon: 'Building' },
  { name: 'Promotions', icon: 'Megaphone' }
]

const categories = ref(categoryData.map(category => ({
  ...category,
  icon: LucideIcons[category.icon]
})))

defineEmits(['select'])
</script>