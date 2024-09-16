<template>
    <ul class="space-y-2">
      <li v-for="category in categories" :key="category" 
          @click="$emit('select', category)"
          class="cursor-pointer hover:text-blue-500">
        {{ category }}
      </li>
    </ul>
  </template>

<script setup>
const categories = [
  'Électronique',
  'Équipement Industriel',
  'Mode',
  'Services',
  'Livres et Médias',
  'Événements et Billetterie',
  'Animaux',
  'Bébé et Enfants',
  'Beauté',
  'Automobile',
  'Alimentation',
  'Sports et Loisirs',
  'Maison et Jardin',
  'Offres d\'emploi',
  'Demandes d\'emploi',
  'Immobilier',
  'Promotions'
]

defineEmits(['select'])
</script>
