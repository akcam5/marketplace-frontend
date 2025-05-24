<template>
  <div class="container mx-auto px-4 py-8 max-w-3xl">
    <h1 class="text-3xl font-bold mb-8 text-center text-v2-primary">Créer une nouvelle annonce</h1>
    
    <!-- Progress bar -->
    <div class="mb-8">
      <div class="flex justify-between mb-2">
        <span v-for="(step, index) in steps" :key="index" 
              :class="{'text-v2-accent font-semibold': currentStep >= index + 1, 'text-gray-400': currentStep < index + 1}">
          {{ step }}
        </span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2.5">
        <div class="bg-v2-accent h-2.5 rounded-full transition-all duration-500 ease-in-out" :style="{ width: `${(currentStep / steps.length) * 100}%` }"></div>
      </div>
    </div>

    <!-- Step 1: Basic Information -->
    <form v-if="currentStep === 1" @submit.prevent="nextStep" class="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
      <div class="mb-4">
        <label for="title" class="block text-gray-700 text-sm font-bold mb-2">Titre de l'annonce</label>
        <input type="text" id="title" v-model="listing.title" required
               class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-v2-accent">
      </div>
      <div class="mb-4">
        <label for="description" class="block text-gray-700 text-sm font-bold mb-2">Description</label>
        <textarea id="description" v-model="listing.description" required rows="4"
                  class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-v2-accent"></textarea>
      </div>
      <div class="flex justify-between">
        <button @click="goBack" type="button"
                class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
          Annuler
        </button>
        <button type="submit"
                style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
                class="text-white py-2 px-4 rounded font-bold flex items-center gap-2 hover:shadow-md hover:translate-y-[-2px]">
          Suivant
        </button>
      </div>
    </form>

    <!-- Step 2: Category and Price -->
    <form v-if="currentStep === 2" @submit.prevent="nextStep" class="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
      <div class="mb-4">
        <label for="mainCategory" class="block text-gray-700 text-sm font-bold mb-2">Catégorie principale</label>
        <select id="mainCategory" v-model="listing.mainCategory" required @change="updateSubCategories"
                class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
          <option value="">Sélectionnez une catégorie</option>
          <option v-for="category in mainCategories" :key="category" :value="category">{{ category }}</option>
        </select>
      </div>
      <div class="mb-4" v-if="listing.mainCategory">
        <label for="subCategory" class="block text-gray-700 text-sm font-bold mb-2">Sous-catégorie</label>
        <select id="subCategory" v-model="listing.subCategory" required @change="updateSubSubCategories"
                class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
          <option value="">Sélectionnez une sous-catégorie</option>
          <option v-for="category in subCategories" :key="category" :value="category">{{ category }}</option>
        </select>
      </div>
      <div class="mb-4" v-if="listing.subCategory">
        <label for="subSubCategory" class="block text-gray-700 text-sm font-bold mb-2">Sous-sous-catégorie</label>
        <select id="subSubCategory" v-model="listing.subSubCategory" required
                class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
          <option value="">Sélectionnez une sous-sous-catégorie</option>
          <option v-for="category in subSubCategories" :key="category" :value="category">{{ category }}</option>
        </select>
      </div>
      <div class="mb-4">
        <label for="price" class="block text-gray-700 text-sm font-bold mb-2">Prix (en francs guinéens)</label>
        <div class="relative">
          <input type="number" 
                id="price" 
                v-model="listing.price" 
                required 
                min="0" 
                step="1"
                class="shadow appearance-none border rounded w-full py-2 pl-3 pr-12 text-gray-700 leading-tight focus:outline-none focus:shadow-outline no-spinner"
                onkeypress="return event.charCode >= 48 && event.charCode <= 57"
          >
          <span class="absolute right-3 top-2 text-gray-600">FG</span>
        </div>
      </div>
      <div class="flex justify-between">
        <button @click="previousStep" type="button"
                class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
          Précédent
        </button>
        <button type="submit"
                style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
                class="text-white py-2 px-4 rounded font-bold flex items-center gap-2 hover:shadow-md hover:translate-y-[-2px]">
          Suivant
        </button>
      </div>
    </form>

    <!-- Step 3: Images -->
    <div v-if="currentStep === 3" class="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">Images (maximum 10)</label>
        <div class="border-dashed border-2 border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:bg-gray-50"
             @click="$refs.fileInput.click()"
             @dragover.prevent
             @drop.prevent="handleFileDrop">
          <p>Glissez et déposez vos images ici ou cliquez pour sélectionner</p>
          <input ref="fileInput" type="file" multiple accept="image/*" class="hidden" @change="handleImageUpload">
        </div>
      </div>
      <div v-if="listing.images.length > 0" class="grid grid-cols-3 gap-4 mt-4">
        <div v-for="(image, index) in listing.images" :key="index" class="relative">
          <img :src="image.preview" alt="Preview" class="w-full h-32 object-cover rounded">
          <button @click="removeImage(index)" type="button" class="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center">×</button>
        </div>
      </div>
      <p v-if="listing.images.length >= 10" class="text-red-500 mt-2">Vous avez atteint la limite de 10 images.</p>
      <div class="flex justify-between mt-6">
        <button @click="previousStep" type="button"
                class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
          Précédent
        </button>
        <button @click="createListing" type="button"
                style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
                class="text-white py-2 px-4 rounded font-bold flex items-center gap-2 hover:shadow-md hover:translate-y-[-2px]">
          Créer l'annonce
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useApi } from '~/composables/useApi'
import { useCategories } from '~/composables/useCategories'

definePageMeta({
  middleware: ['auth'],
  layout: 'v2'
})

const { post } = useApi()
const { getMainCategories, getSubCategories, getSubSubCategories } = useCategories()

const router = useRouter()

const steps = ['Informations de base', 'Catégorie et prix', 'Images']
const currentStep = ref(1)

const listing = reactive({
  title: '',
  description: '',
  price: 0,
  mainCategory: '',
  subCategory: '',
  subSubCategory: '',
  images: []
})

const mainCategories = computed(() => getMainCategories())
const subCategories = ref([])
const subSubCategories = ref([])

const updateSubCategories = () => {
  subCategories.value = getSubCategories(listing.mainCategory)
  listing.subCategory = ''
  listing.subSubCategory = ''
  subSubCategories.value = []
}

const updateSubSubCategories = () => {
  subSubCategories.value = getSubSubCategories(listing.mainCategory, listing.subCategory)
  listing.subSubCategory = ''
}

const goBack = () => {
  if (window.history.length > 2) {
    router.go(-1);
  } else {
    router.push('/');
  }
};

const nextStep = () => {
  if (currentStep.value < steps.length) {
    currentStep.value++
  }
}

const previousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

const handleImageUpload = (event) => {
  const files = event.target.files
  addImages(files)
}

const handleFileDrop = (event) => {
  const files = event.dataTransfer.files
  addImages(files)
}

const addImages = (files) => {
  for (let i = 0; i < files.length && listing.images.length < 10; i++) {
    const file = files[i]
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        listing.images.push({
          file: file,
          preview: e.target.result
        })
      }
      reader.readAsDataURL(file)
    }
  }
}

const removeImage = (index) => {
  listing.images.splice(index, 1)
}

const uploadImages = async () => {
  const formData = new FormData()
  listing.images.forEach((image, index) => {
    formData.append('images', image.file)
  })

  try {
    const { data, error } = await post('/listings/upload-images', formData)
    if (error?.value) throw new Error(error.value)
    return data?.value?.imageUrls
  } catch (error) {
    console.error('Erreur lors de l\'upload des images:', error)
    throw error
  }
}

const createListing = async () => {
  if (!Array.isArray(listing.images) || listing.images.length === 0) {
    alert('Veuillez ajouter au moins une image.')
    return
  }

  try {
    // Étape 1 : Upload des images
    const imageUrls = await uploadImages()

    if (!imageUrls || imageUrls.length === 0) {
      throw new Error("Erreur: Aucune URL d'image reçue après l'upload.")
    }

    // Étape 2 : Création de l'annonce
    const listingPayload = {
      title: listing.title,
      description: listing.description,
      price: Number(listing.price),
      mainCategory: listing.mainCategory,
      subCategory: listing.subCategory,
      subSubCategory: listing.subSubCategory,
      images: imageUrls, // Utilisation des URLs obtenues après upload
    }

    const { data: listingResponse, error: listingError } = await post('/listings', listingPayload)

    if (listingError?.value) {
      throw new Error(`Erreur lors de la création de l'annonce: ${listingError.value}`)
    }

    console.log('Annonce créée:', listingResponse?.value)
    navigateTo('/') // Redirection vers la page d'accueil après la création

  } catch (error) {
    console.error('Erreur lors de la création de l\'annonce:', error)
    alert(`Une erreur est survenue: ${error.message}`)
  }
}

useHead({
  title: 'Créer une annonce - Kadeel',
  meta: [
    { name: 'description', content: 'Créez une annonce sur Kadeel' }
  ]
})
</script>

<style scoped>
.no-spinner::-webkit-inner-spin-button, 
.no-spinner::-webkit-outer-spin-button { 
  -webkit-appearance: none; 
  margin: 0; 
}
.no-spinner {
  -moz-appearance: textfield;
  appearance: textfield;
}
</style>