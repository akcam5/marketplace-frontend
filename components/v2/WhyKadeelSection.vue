<template>
  <section class="py-2 md:py-1 full-width-container">
    <div class="content-wrapper">
      <!-- Desktop layout -->
      <div class="hidden md:grid md:grid-cols-[40%_60%] relative min-h-[280px]">
        <!-- Left Column Content -->
        <div class="flex flex-col justify-between h-full py-4">
          <div class="w-[305px] h-[45px] relative">
            <div class="absolute inset-0 rounded-[10px] bg-gradient-to-b from-[#71A1A4] to-[#568991]"></div>
            <div class="absolute inset-[1px] rounded-[9px] bg-white flex items-center justify-center">
              <span class="text-base font-medium text-gray-800">Pourquoi choisir <span class="text-[#94B0B3]">Kadeel</span> ?</span>
            </div>
          </div>
          
          <div class="w-[400px] h-[240px] flex items-center">
            <h3 class="font-['Plus_Jakarta_Sans'] font-bold text-[32px] leading-[100%] tracking-[0%]">
              <span class="text-[#94B0B3]">Publiez</span>, 
              <span class="text-[#94B0B3]">vendez</span> et 
              <span class="text-black">achetez </span> 
              <span class="text-black">en toute simplicité sur une plateforme moderne et sécurisée.</span>
            </h3>
          </div>
          
          <div class="flex gap-4">
            <NuxtLink to="/faq" class="px-5 py-2.5 border border-v2-teal rounded-md text-base font-medium text-gray-700 transition-all duration-200 hover-connexion" style="background: white;">
              Savoir plus
            </NuxtLink>
            <NuxtLink to="/create-listing" class="px-5 py-2.5 border-0 rounded-md text-base font-medium text-white relative transition-all duration-200 hover-inscription" style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px);">
              Vendre sur Kadeel
            </NuxtLink>
          </div>
        </div>

        <!-- Right Column Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 h-full content-between py-4">
          <!-- Feature 1 -->
          <div class="bg-[#DDCDBA33] p-4 rounded-lg">
            <div class="w-10 h-10 mb-2">
              <img src="/images/v2/mise_en_reseau.png" alt="Mise en ligne simplifiée" class="w-full h-full" />
            </div>
            <h4 class="text-base font-medium text-[#94B0B3] mb-2">Mise en ligne simplifiée</h4>
            <p class="font-['Plus_Jakarta_Sans'] text-base font-normal leading-none text-gray-600">Les vendeurs peuvent publier leurs produits en quelques clics grâce à une interface intuitive</p>
          </div>

          <!-- Feature 2 -->
          <div class="bg-[#DDCDBA33] p-4 rounded-lg">
            <div class="w-10 h-10 mb-2">
              <img src="/images/v2/gestion_centralisee.png" alt="Gestion centralisée" class="w-full h-full" />
            </div>
            <h4 class="text-base font-medium text-[#94B0B3] mb-2">Gestion centralisée des annonces</h4>
            <p class="font-['Plus_Jakarta_Sans'] text-base font-normal leading-none text-gray-600">Un tableau de bord dédié permet aux vendeurs de modifier, supprimer ou actualiser leurs annonces facilement.</p>
          </div>

          <!-- Feature 3 -->
          <div class="bg-[#DDCDBA33] p-4 rounded-lg">
            <div class="w-10 h-10 mb-2">
              <img src="/images/v2/personnes.png" alt="Large audience" class="w-full h-full" />
            </div>
            <h4 class="text-base font-medium text-[#94B0B3] mb-2">Large audience et visibilité</h4>
            <p class="font-['Plus_Jakarta_Sans'] text-base font-normal leading-none text-gray-600">Profitez de milliers de visiteurs chaque jour pour maximiser la visibilité de vos produits.</p>
          </div>

          <!-- Feature 4 -->
          <div class="bg-[#DDCDBA33] p-4 rounded-lg">
            <div class="w-10 h-10 mb-2">
              <img src="/images/v2/recommandations.png" alt="Recommandations" class="w-full h-full" />
            </div>
            <h4 class="text-base font-medium text-[#94B0B3] mb-2">Recommandations personnalisées</h4>
            <p class="font-['Plus_Jakarta_Sans'] text-base font-normal leading-none text-gray-600">Un système intelligent qui propose des produits ou services adaptés aux préférences.</p>
          </div>

          <!-- Feature 5 -->
          <div class="bg-[#DDCDBA33] p-4 rounded-lg">
            <div class="w-10 h-10 mb-2">
              <img src="/images/v2/service_client.png" alt="Service client" class="w-full h-full" />
            </div>
            <h4 class="text-base font-medium text-[#94B0B3] mb-2">Service client réactif</h4>
            <p class="font-['Plus_Jakarta_Sans'] text-base font-normal leading-none text-gray-600">Assistance 24/7 via chat ou email pour résoudre rapidement les problèmes ou répondre aux questions.</p>
          </div>
        </div>
      </div>

      <!-- Mobile layout -->
      <div class="md:hidden">
        <!-- Mobile "Pourquoi choisir Kadeel?" -->
        <div class="w-full flex mb-3 pl-[14px]">
          <div class="w-[200px] h-[26px] relative">
            <div class="absolute inset-0 rounded-[8px] bg-gradient-to-b from-[#71A1A4] to-[#568991]"></div>
            <div class="absolute inset-[1px] rounded-[7px] bg-white flex items-center justify-center">
              <span class="text-xs font-medium text-gray-800">Pourquoi choisir <span class="text-[#94B0B3]">Kadeel</span> ?</span>
            </div>
          </div>
        </div>
        
        <!-- Mobile heading -->
        <div class="pl-[14px] mb-6">
          <h3 class="font-['Plus_Jakarta_Sans'] font-bold text-[16px] leading-[110%] tracking-[0%] text-left">
            <span class="text-[#94B0B3]">Publiez</span>, 
            <span class="text-[#94B0B3]">vendez</span> et 
            <span class="text-black">achetez </span> 
            <span class="text-black">en toute simplicité sur une plateforme moderne et sécurisée.</span>
          </h3>
        </div>
      </div>
    </div>
    
    <!-- Mobile feature slider - full width -->
    <div class="md:hidden overflow-x-auto pb-4 hide-scrollbar full-width-slider">
      <div class="flex gap-3 min-w-max slider-inner">
        <!-- Feature 1 -->
        <div class="bg-[#DDCDBA33] p-3 rounded-lg w-[150px]">
          <div class="w-8 h-8 mb-2 mx-auto">
            <img src="/images/v2/mise_en_reseau.png" alt="Mise en ligne simplifiée" class="w-full h-full" />
          </div>
          <h4 class="text-sm font-medium text-[#94B0B3] text-center">Mise en ligne simplifiée</h4>
        </div>

        <!-- Feature 2 -->
        <div class="bg-[#DDCDBA33] p-3 rounded-lg w-[150px]">
          <div class="w-8 h-8 mb-2 mx-auto">
            <img src="/images/v2/gestion_centralisee.png" alt="Gestion centralisée" class="w-full h-full" />
          </div>
          <h4 class="text-sm font-medium text-[#94B0B3] text-center">Gestion centralisée</h4>
        </div>

        <!-- Feature 3 -->
        <div class="bg-[#DDCDBA33] p-3 rounded-lg w-[150px]">
          <div class="w-8 h-8 mb-2 mx-auto">
            <img src="/images/v2/personnes.png" alt="Large audience" class="w-full h-full" />
          </div>
          <h4 class="text-sm font-medium text-[#94B0B3] text-center">Large audience</h4>
        </div>

        <!-- Feature 4 -->
        <div class="bg-[#DDCDBA33] p-3 rounded-lg w-[150px]">
          <div class="w-8 h-8 mb-2 mx-auto">
            <img src="/images/v2/recommandations.png" alt="Recommandations" class="w-full h-full" />
          </div>
          <h4 class="text-sm font-medium text-[#94B0B3] text-center">Recommandations</h4>
        </div>

        <!-- Feature 5 -->
        <div class="bg-[#DDCDBA33] p-3 rounded-lg w-[150px]">
          <div class="w-8 h-8 mb-2 mx-auto">
            <img src="/images/v2/service_client.png" alt="Service client" class="w-full h-full" />
          </div>
          <h4 class="text-sm font-medium text-[#94B0B3] text-center">Service client</h4>
        </div>
      </div>
    </div>
    
    <div class="content-wrapper">
      <!-- Mobile buttons inside content wrapper -->
      <div class="md:hidden mt-4 flex flex-col items-center space-y-2">
        <NuxtLink to="/faq" class="w-[160px] h-[34px] border border-v2-teal rounded-[8px] text-sm font-medium text-gray-700 transition-all duration-200 hover-connexion flex items-center justify-center" style="background: white;">
          Savoir plus
        </NuxtLink>
        <NuxtLink to="/create-listing" class="w-[160px] h-[34px] border-0 rounded-[8px] text-sm font-medium text-white relative transition-all duration-200 hover-inscription flex items-center justify-center" style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px);">
          Vendre sur Kadeel
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hide-scrollbar {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
  user-select: none; /* Prevent text selection */
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;  /* Chrome, Safari, Opera */
}

/* Full width container that extends to the edge of the screen */
.full-width-container {
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
}

/* Content wrapper to maintain consistent spacing */
.content-wrapper {
  width: 85%;
  margin: 0 auto;
}

/* Full-width slider that extends to the edges */
.full-width-slider {
  width: 100vw;
  padding-left: 15px; /* Start with small padding on mobile */
}

/* Slider inner for spacing */
.slider-inner {
  padding-right: 15px;
}

/* Responsive adjustments for taller aspect ratio screens (16:10, 3:2, etc.) */
@media (min-width: 768px) and (min-aspect-ratio: 4/3) {
  .content-wrapper .grid h4 {
    font-size: 0.9375rem !important; /* slightly bigger than text-sm */
  }
  
  .content-wrapper .grid p {
    font-size: 0.9375rem !important; /* slightly bigger than text-sm */
    line-height: 1.3rem !important;
  }
  
  .content-wrapper .grid > div {
    padding: 0.75rem !important; /* p-3 equivalent */
  }
}
</style> 