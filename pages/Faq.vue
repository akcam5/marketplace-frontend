<template>
  <div class="w-full bg-v2-background min-h-screen">
    <div class="w-[85%] mx-auto py-8 md:py-12">
      <!-- Header Section -->
      <div class="text-center mb-12">
        <h1 class="text-2xl md:text-4xl font-bold text-gray-900 mb-4">Foire aux questions <span class="text-v2-teal">🤔</span></h1>
        <p class="text-base md:text-lg text-gray-600 my-2 italic">Tout ce que vous vous demandez</p>
      </div>

      <!-- FAQ Content -->
      <div class="max-w-4xl mx-auto">
        <div class="space-y-8">
          <!-- FAQ Item 1 -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Qu'est-ce que KADEEL ?</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed">
              KADEEL, c'est une plateforme de mise en relation simple et sécurisée entre acheteurs, vendeurs et prestataires de services, en Guinée. En gros ? Vous cherchez, vous trouvez. Vous vendez, vous réussissez.
            </p>
          </div>

          <!-- FAQ Item 2 -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Comment créer un compte ?</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed">
              Cliquez sur "S'inscrire", remplissez quelques informations de base (nom, contact, mot de passe) et vous êtes prêt(e) à commencer. C'est simple, rapide et gratuit.
            </p>
          </div>

          <!-- FAQ Item 3 -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Combien ça coûte ?</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed">
              Rien. Nada. Zéro franc. KADEEL est entièrement gratuit pour le moment. C'est le bon moment d'en profiter !
            </p>
          </div>

          <!-- FAQ Item 4 -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Comment contacter un vendeur ?</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed">
              Rendez-vous sur l'annonce qui vous intéresse, cliquez sur "Envoyer un message", et discutez directement avec la personne. La messagerie intégrée vous permet d'échanger facilement.
            </p>
          </div>

          <!-- FAQ Item 5 -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">KADEEL livre-t-il les produits ?</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed">
              Non. KADEEL met en relation les utilisateurs, mais ce sont eux qui s'entendent sur le mode de livraison ou de remise en main propre.
            </p>
          </div>

          <!-- FAQ Item 6 -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Et les paiements ? Est-ce sécurisé ?</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed">
              Les paiements se font directement entre vous. Nous recommandons des solutions sécurisées : espèces, Orange Money, Mobile Money, etc. Des options plus avancées arrivent bientôt.
            </p>
          </div>

          <!-- FAQ Item 7 -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Qu'est-ce que j'ai le droit de vendre ?</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed">
              Tout produit ou service légal en Guinée. Nous refusons tout contenu interdit (armes, contrefaçons, produits illégaux, etc.). KADEEL reste un espace responsable.
            </p>
          </div>

          <!-- Contact Section -->
          <div class="bg-v2-teal rounded-lg p-6 text-white text-center">
            <h2 class="text-lg md:text-xl font-semibold mb-3">Autres questions ?</h2>
            <p class="text-sm md:text-base mb-4">Envoyez-nous un mail à :</p>
            <a 
              href="mailto:contact@kadeel.com" 
              class="inline-flex items-center px-6 py-3 bg-white text-v2-teal font-medium rounded-md hover:bg-gray-50 transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              contact@kadeel.com
            </a>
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
  title: 'FAQ - Kadeel',
  meta: [
    { name: 'description', content: 'Foire aux questions - Tout ce que vous vous demandez sur Kadeel' }
  ]
})
</script>

<style scoped>
/* Add any component-specific styles here if needed */
</style> 