<template>
  <div class="w-full bg-v2-background min-h-screen">
    <div class="w-[85%] mx-auto py-8 md:py-12">
      <!-- Header Section -->
      <div class="text-center mb-12">
        <h1 class="text-2xl md:text-4xl font-bold text-gray-900 mb-4">KADEEL <span class="text-v2-teal">Jobs</span> 💼</h1>
        <p class="text-base md:text-lg text-gray-600 my-2 italic">Connectons les talents aux opportunités</p>
      </div>

      <!-- Main Content -->
      <div class="max-w-4xl mx-auto">
        <div class="space-y-8">
          <!-- Introduction -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Une solution de placement humaine et accessible</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
              Chez KADEEL, nous croyons que <strong>chaque talent mérite d'être vu et valorisé</strong>. C'est pourquoi nous avons lancé <strong>KADEEL Jobs</strong> : une solution de placement professionnelle conçue pour connecter <strong>les jeunes diplômés, les travailleurs expérimentés, les profils en reconversion ou les personnes sans diplôme</strong> avec des entreprises sérieuses à la recherche de profils variés.
            </p>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
              Contrairement aux plateformes classiques, KADEEL Jobs fonctionne de manière <strong>personnalisée et humaine</strong> : chaque candidature est lue, chaque profil est valorisé, et chaque recruteur reçoit des propositions ciblées selon ses besoins.
            </p>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed">
              Que vous soyez <strong>à la recherche d'un emploi</strong> ou une <strong>entreprise souhaitant recruter</strong>, KADEEL Jobs vous accompagne, tout simplement.
            </p>
          </div>

          <!-- Who are you section -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-6">Qui êtes-vous ?</h2>
            
            <!-- Job Seeker Section -->
            <div class="mb-6">
              <button 
                @click="toggleJobSeeker" 
                class="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <span class="text-base md:text-lg font-medium text-gray-900">Demandeur d'emploi</span>
                <svg 
                  :class="{ 'rotate-180': showJobSeeker }" 
                  class="w-5 h-5 text-gray-500 transition-transform duration-200" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              
              <div v-show="showJobSeeker" class="mt-4 p-4 border-l-4 border-v2-teal bg-gray-50">
                <p class="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Vous êtes à la recherche d'un emploi, d'un stage ou d'un petit boulot ? Vous avez des compétences à proposer ou vous souhaitez débuter dans un domaine précis ?
                </p>
                
                <h4 class="font-semibold text-gray-900 mb-3">Voici comment faire :</h4>
                
                <div class="space-y-4 mb-6">
                  <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0">
                      <div class="w-8 h-8 bg-v2-teal text-white rounded-full flex items-center justify-center font-bold text-sm">
                        1
                      </div>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm md:text-base text-gray-700">
                        <strong>Remplissez le formulaire de candidature</strong> via le lien ci-dessous. <br> ➤ Indiquez vos études (si applicable), vos expériences, le type de travail recherché, vos coordonnées, et joignez votre CV.
                      </p>
                    </div>
                  </div>
                  
                  <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0">
                      <div class="w-8 h-8 bg-v2-teal text-white rounded-full flex items-center justify-center font-bold text-sm">
                        2
                      </div>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm md:text-base text-gray-700">
                        <strong>Nous analysons votre profil</strong> avec attention.
                      </p>
                    </div>
                  </div>
                  
                  <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0">
                      <div class="w-8 h-8 bg-v2-teal text-white rounded-full flex items-center justify-center font-bold text-sm">
                        3
                      </div>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm md:text-base text-gray-700">
                      <strong>Dès qu'une opportunité correspondante se présente</strong>, nous vous contactons directement.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div class="text-center">
                  <a 
                    href="https://tally.so/r/n0l759" 
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center px-6 py-3 bg-v2-teal text-white font-medium rounded-lg hover:bg-v2-teal-dark transition-colors duration-200"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Remplir le formulaire de demande d'emploi
                  </a>
                </div>
              </div>
            </div>

            <!-- Recruiter Section -->
            <div>
              <button 
                @click="toggleRecruiter" 
                class="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <span class="text-base md:text-lg font-medium text-gray-900">Recruteur</span>
                <svg 
                  :class="{ 'rotate-180': showRecruiter }" 
                  class="w-5 h-5 text-gray-500 transition-transform duration-200" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              
              <div v-show="showRecruiter" class="mt-4 p-4 border-l-4 border-v2-teal bg-gray-50">
                <p class="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Vous êtes une entreprise, une boutique, un salon, un atelier ou un particulier à la recherche d'un(e) employé(e) ? Vous cherchez une personne sérieuse, compétente et motivée ?
                </p>
                
                <h4 class="font-semibold text-gray-900 mb-3">Voici comment nous transmettre votre offre :</h4>
                
                <div class="space-y-4 mb-6">
                  <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0">
                      <div class="w-8 h-8 bg-v2-teal text-white rounded-full flex items-center justify-center font-bold text-sm">
                        1
                      </div>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm md:text-base text-gray-700 mb-2">
                        <strong>Envoyez-nous un message</strong> avec les détails du poste (intitulé, missions, durée, exigences) à :
                      </p>
                      <div class="space-y-2 ml-2">
                        <div class="flex items-center space-x-2">
                          <span class="text-v2-teal font-medium">📧</span>
                          <a href="mailto:contact@kadeel.com" class="text-v2-teal hover:underline font-medium">contact@kadeel.com</a>
                        </div>
                        <div class="flex items-center space-x-2">
                          <span class="text-v2-teal font-medium">📱</span>
                          <span class="text-xs text-gray-600">WhatsApp</span>
                          <a href="https://wa.me/224627826543" target="_blank" class="text-xs text-v2-teal hover:underline font-medium">+224 627 82 65 43</a>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0">
                      <div class="w-8 h-8 bg-v2-teal text-white rounded-full flex items-center justify-center font-bold text-sm">
                        2
                      </div>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm md:text-base text-gray-700">
                        <strong>Nous sélectionnons pour vous</strong> des profils adaptés à vos critères.
                      </p>
                    </div>
                  </div>
                  
                  <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0">
                      <div class="w-8 h-8 bg-v2-teal text-white rounded-full flex items-center justify-center font-bold text-sm">
                        3
                      </div>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm md:text-base text-gray-700">
                        <strong>Vous recevez une ou plusieurs candidatures ciblées</strong>, sans avoir à trier des dizaines de CV.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Pricing Section -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">💰 Tarifs et conditions</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
              Le service de placement proposé par KADEEL est <strong>payant pour les recruteurs</strong>. Une fois votre besoin analysé, nous vous proposerons un <strong>forfait adapté</strong> selon le type de poste et le nombre de candidatures souhaitées.
            </p>
            <div class="bg-v2-teal bg-opacity-10 border border-v2-teal border-opacity-20 rounded-lg p-4">
              <p class="text-sm md:text-base text-gray-700 font-medium text-center italic">
                Un gain de temps pour les recruteurs, une chance de plus pour nos talents.
              </p>
            </div>
          </div>

          <!-- Contact Info -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 class="text-lg md:text-xl font-semibold text-v2-teal mb-3">Des questions ?</h2>
            <p class="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
              Notre équipe est disponible pour répondre à toutes vos questions et vous accompagner dans votre démarche.
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <a 
                href="mailto:contact@kadeel.com" 
                class="inline-flex items-center px-6 py-3 bg-v2-teal text-white font-medium rounded-md hover:bg-v2-teal-dark transition-colors duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                contact@kadeel.com
              </a>
              <a 
                href="tel:+224627826543" 
                class="inline-flex items-center px-6 py-3 border border-v2-teal text-v2-teal font-medium rounded-md hover:bg-v2-teal hover:text-white transition-colors duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +224 627 82 65 43
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Define that this page should use the v2 layout
definePageMeta({
  layout: 'v2'
})

// Set page title and meta
useHead({
  title: 'KADEEL Jobs - Connectons les talents aux opportunités',
  meta: [
    { name: 'description', content: 'KADEEL Jobs - Une solution de placement humaine et accessible pour connecter les talents aux opportunités d\'emploi en Guinée' }
  ]
})

// Reactive data for expandable sections
const showJobSeeker = ref(false)
const showRecruiter = ref(false)

// Methods to toggle sections
const toggleJobSeeker = () => {
  showJobSeeker.value = !showJobSeeker.value
}

const toggleRecruiter = () => {
  showRecruiter.value = !showRecruiter.value
}
</script>