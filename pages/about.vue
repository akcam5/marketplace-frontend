<template>
  <div class="w-full bg-v2-background min-h-screen">
    <div class="w-[85%] mx-auto py-8 md:py-12">
      <!-- Header Section -->
      <div class="text-center mb-12">
        <h1 class="text-2xl md:text-4xl font-bold text-gray-900 mb-4">À propos de <span class="text-v2-teal">KADEEL</span></h1>
        <p class="text-base md:text-lg text-gray-600 my-2 italic">Une marketplace moderne et inclusive</p>
      </div>

      <!-- About Content -->
      <div class="max-w-4xl mx-auto">
        <div class="space-y-8">
          <!-- Introduction -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Qui sommes-nous ?</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed">
              KADEEL est une marketplace moderne et inclusive, pensée pour rendre l'achat, la vente et l'échange de services aussi simples qu'un mot. Que vous soyez vendeur régulier, étudiant, artisan, couturière, prestataire ou simple particulier, KADEEL vous donne un espace pour vous faire connaître, trouver ce dont vous avez besoin, ou lancer votre activité.
            </p>
          </div>

          <!-- Vision Section -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Une plateforme née d'une vision</h2>
            <div class="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
              <p>
                KADEEL est née de l'idée qu'en Guinée – comme dans beaucoup de pays – il y a des talents, des produits, des services incroyables, mais souvent peu de visibilité. Lancer sa marque, trouver des clients ou acheter des choses du quotidien reste compliqué pour beaucoup de personnes.
              </p>
              <p>
                C'est en observant ce besoin que l'idée de KADEEL a germé : une plateforme simple, accessible à tous, centrée sur l'humain, qui rassemble vendeurs et acheteurs en un seul endroit.
              </p>
              <p>
                Aujourd'hui, ce projet devenu réalité continue d'évoluer chaque jour, grâce à vous.
              </p>
            </div>
          </div>

          <!-- Mission Section -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Notre mission</h2>
            <div class="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
              <p>
                Notre mission est de valoriser les savoir-faire locaux, de créer des ponts entre les vendeurs et les acheteurs, et de faciliter les échanges dans une ambiance de confiance, d'entraide et de respect.
              </p>
              <p>
                Nous voulons que chaque utilisateur, qu'il soit expérimenté ou non, puisse se sentir chez lui sur KADEEL. C'est pourquoi nous avons créé une plateforme gratuite, intuitive, et ouverte à tous.
              </p>
            </div>
          </div>

          <!-- Community Section -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Une communauté en construction</h2>
            <div class="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
              <p>
                Ce qui fait la force de KADEEL, ce ne sont pas seulement les annonces. Ce sont les personnes derrière chaque annonce.
              </p>
              <div class="space-y-2">
                <div class="flex items-start space-x-2">
                  <span class="text-v2-teal font-medium">•</span>
                  <span>Des jeunes qui lancent leur première marque</span>
                </div>
                <div class="flex items-start space-x-2">
                  <span class="text-v2-teal font-medium">•</span>
                  <span>Des mamans qui vendent des abayas</span>
                </div>
                <div class="flex items-start space-x-2">
                  <span class="text-v2-teal font-medium">•</span>
                  <span>Des étudiants qui proposent leurs services</span>
                </div>
                <div class="flex items-start space-x-2">
                  <span class="text-v2-teal font-medium">•</span>
                  <span>Des professionnels qui cherchent à se faire connaître</span>
                </div>
              </div>
              <p>
                Ensemble, nous construisons une communauté vivante et dynamique, où chacun peut contribuer, évoluer, et réussir.
              </p>
            </div>
          </div>

          <!-- Future Section -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Et la suite ?</h2>
            <div class="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
              <p>
                KADEEL ne s'arrête pas là.
              </p>
              <p>
                Nous travaillons chaque jour à améliorer la plateforme, à intégrer de nouvelles fonctionnalités, à développer des services utiles, et à offrir encore plus de visibilité aux utilisateurs.
              </p>
              <p>
                Notre ambition : faire de KADEEL la référence des marketplaces en Guinée, puis dans toute l'Afrique de l'Ouest.
              </p>
              <p class="font-medium">
                Et cela ne sera possible qu'avec vous.
              </p>
            </div>
          </div>

          <!-- Thank You Section -->
          <div class="bg-v2-teal rounded-lg p-8 text-white">
            <div class="text-center space-y-4">
              <h2 class="text-xl md:text-2xl font-semibold mb-4">Merci</h2>
              <div class="space-y-3 text-base md:text-lg leading-relaxed">
                <p>Merci d'utiliser KADEEL.</p>
                <p>Merci de croire en ce projet.</p>
                <p class="font-medium">Merci de faire partie de cette aventure.</p>
              </div>
            </div>
          </div>

          <!-- Call to Action -->
          <div class="text-center">
            <NuxtLink 
              to="/v2/signup" 
              class="inline-flex items-center px-8 py-4 bg-v2-teal text-white font-medium rounded-lg hover:bg-v2-teal-dark transition-colors duration-200 shadow-lg"
              style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Rejoindre KADEEL
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Define that this page should use the v2 layout
definePageMeta({
  layout: 'v2'
})

// Set page title and meta
useHead({
  title: 'À propos - Kadeel',
  meta: [
    { name: 'description', content: 'À propos de KADEEL - Une marketplace moderne et inclusive en Guinée' }
  ]
})
</script>

<style scoped>
/* Add any component-specific styles here if needed */
</style> 