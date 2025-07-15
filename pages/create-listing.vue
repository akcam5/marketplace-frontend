<template>
  <div class="container mx-auto px-4 py-8 max-w-3xl">
    <h1 class="text-3xl font-bold mb-8 text-center text-v2-primary">Créer une nouvelle annonce</h1>
    
    <!-- Progress bar -->
    <div class="mb-8">
      <div class="relative pt-10 md:pt-8 pb-4">
        <!-- Step Labels -->
        <div class="absolute top-0 w-full">
          <div class="relative h-6">
            <div v-for="(step, index) in steps" :key="index" 
                class="absolute transform text-sm md:text-sm"
                :class="[
                  {'text-v2-teal font-semibold': currentStep >= index + 1, 'text-gray-400': currentStep < index + 1},
                  // Special positioning for first and last items on mobile
                  index === 0 ? 'left-0 text-left' : 
                  index === steps.length - 1 ? 'right-0 text-right' : 
                  'transform -translate-x-1/2',
                  // Make completed steps appear clickable
                  currentStep > index + 1 ? 'cursor-pointer hover:underline' : ''
                ]"
                :style="index === 0 ? {} : (index === steps.length - 1 ? {} : { left: `${(index / (steps.length - 1)) * 100}%` })"
                @click="currentStep > index + 1 ? goToStep(index + 1) : null">
              <!-- Mobile text -->
              <span class="md:hidden">{{ mobileSteps[index] }}</span>
              <!-- Desktop text -->
              <span class="hidden md:inline">{{ step }}</span>
            </div>
          </div>
        </div>
        
        <!-- Progress Bar with single moving dot -->
        <div class="relative w-full">
          <!-- Background bar -->
          <div class="w-full bg-gray-200 rounded-full h-2.5">
            <div class="bg-v2-teal h-2.5 rounded-full transition-all duration-500 ease-in-out" 
                :style="{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }">
            </div>
          </div>
          
          <!-- Single dot at progress head -->
          <div class="absolute w-5 h-5 bg-v2-teal rounded-full border-2 border-white shadow-md transition-all duration-500 ease-in-out"
               :style="{ left: `${((currentStep - 1) / (steps.length - 1)) * 100}%`, top: '50%', transform: 'translate(-50%, -50%)' }">
          </div>
        </div>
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
                :disabled="!isStep1Valid"
                style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
                class="text-white py-2 px-4 rounded font-bold flex items-center gap-2 hover:shadow-md hover:translate-y-[-2px] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none">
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
      <div class="mb-4" v-if="listing.mainCategory && listing.mainCategory !== 'Autres'">
        <label for="subCategory" class="block text-gray-700 text-sm font-bold mb-2">Sous-catégorie</label>
        <select id="subCategory" v-model="listing.subCategory" required @change="updateSubSubCategories"
                class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
          <option value="">Sélectionnez une sous-catégorie</option>
          <option v-for="category in subCategories" :key="category" :value="category">{{ category }}</option>
        </select>
      </div>
      <div class="mb-4" v-if="listing.subCategory && listing.subCategory !== 'Autres' && listing.mainCategory !== 'Autres'">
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
                :disabled="!isStep2Valid"
                style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
                class="text-white py-2 px-4 rounded font-bold flex items-center gap-2 hover:shadow-md hover:translate-y-[-2px] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none">
          Suivant
        </button>
      </div>
    </form>

    <!-- Step 3: Images -->
    <div v-if="currentStep === 3" class="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
      <!-- Success Message Display -->
      <div v-if="isSuccess" class="mb-6 p-4 rounded-lg border-l-4 border-green-500 bg-green-50">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <svg class="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm text-green-700 font-medium">Annonce créée avec succès ! Redirection en cours...</p>
          </div>
        </div>
      </div>

      <!-- Error Message Display -->
      <div v-if="error" class="mb-6 p-4 rounded-lg border-l-4 border-red-500 bg-red-50">
        <div class="flex items-start">
          <div class="flex-shrink-0">
            <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-3 flex-1">
            <p class="text-sm text-red-700">{{ error }}</p>
            <div v-if="showRetry" class="mt-3">
              <button @click="retryCreateListing" 
                      :disabled="isCreating"
                      class="text-sm bg-red-100 hover:bg-red-200 text-red-800 px-3 py-1 rounded-md transition-colors duration-200 disabled:opacity-50">
                <span v-if="isCreating">Tentative en cours...</span>
                <span v-else>Réessayer</span>
              </button>
            </div>
          </div>
          <div class="flex-shrink-0 ml-3">
            <button @click="error = ''; showRetry = false" class="text-red-400 hover:text-red-600">
              <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">
          Images ({{ imageCount }}/{{ maxImages }}) *
          <span v-if="isImageLimitReached" class="text-red-500 font-normal"> - Limite atteinte</span>
          <span class="text-gray-500 font-normal text-xs block mt-1">Au moins 1 image requise, maximum {{ maxImages }}</span>
        </label>
        <div 
          :class="[
            'border-dashed border-2 rounded-lg p-4 text-center transition-all duration-200',
            isImageLimitReached 
              ? 'border-gray-200 bg-gray-100 cursor-not-allowed text-gray-400' 
              : 'border-gray-300 cursor-pointer hover:bg-gray-50 hover:border-gray-400'
          ]"
          @click="canAddMoreImages ? $refs.fileInput.click() : null"
          @dragover.prevent="canAddMoreImages ? null : $event.preventDefault()"
          @drop.prevent="canAddMoreImages ? handleFileDrop($event) : null">
          <div v-if="isImageLimitReached">
            <svg class="mx-auto h-8 w-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
            <p>Limite de {{ maxImages }} images atteinte</p>
            <p class="text-sm">Supprimez des images pour en ajouter de nouvelles</p>
          </div>
          <div v-else>
            <svg class="mx-auto h-8 w-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            <p v-if="imageCount === 0">Ajoutez au moins une image pour votre annonce</p>
            <p v-else>Glissez et déposez vos images ici ou cliquez pour sélectionner</p>
            <p class="text-sm text-gray-500 mt-1">
              <span v-if="imageCount === 0">Formats supportés: JPG, PNG, GIF, WebP, AVIF • Max 15MB par image</span>
              <span v-else>Vous pouvez ajouter {{ remainingImageSlots }} image(s) supplémentaire(s) • Max 15MB par image</span>
            </p>
          </div>
          <input ref="fileInput" type="file" multiple accept="image/*" class="hidden" @change="handleImageUpload" :disabled="!canAddMoreImages">
        </div>
      </div>
      <div v-if="listing.images.length > 0" class="grid grid-cols-3 gap-4 mt-4">
        <div v-for="(image, index) in listing.images" :key="index" class="relative">
          <img :src="image.preview" alt="Preview" class="w-full h-32 object-cover rounded">
          <button @click="removeImage(index)" type="button" class="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center">×</button>
        </div>
      </div>
      <div class="flex justify-between mt-6">
        <button @click="previousStep" type="button"
                :disabled="isCreating"
                class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50">
          Précédent
        </button>
        <button @click="createListing" type="button"
                :disabled="isCreating || !isCurrentStepValid"
                style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
                class="text-white py-2 px-4 rounded font-bold flex items-center gap-2 hover:shadow-md hover:translate-y-[-2px] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none">
          <span v-if="isCreating" class="flex items-center gap-2">
            <svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Création en cours...
          </span>
          <span v-else>Créer l'annonce</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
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
const mobileSteps = ['Infos', 'Catégorie et prix', 'Images']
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

// Add error handling state
const error = ref('')
const isCreating = ref(false)
const showRetry = ref(false)
const isSuccess = ref(false)

const mainCategories = computed(() => getMainCategories())
const subCategories = ref([])
const subSubCategories = ref([])

// Image limit computed properties
const maxImages = 10
const imageCount = computed(() => listing.images.length)
const isImageLimitReached = computed(() => imageCount.value >= maxImages)
const remainingImageSlots = computed(() => Math.max(0, maxImages - imageCount.value))
const canAddMoreImages = computed(() => imageCount.value < maxImages)

const updateSubCategories = () => {
  if (listing.mainCategory === 'Autres') {
    // Automatically set sub and subsub categories to "Autres" when main category is "Autres"
    listing.subCategory = 'Autres'
    listing.subSubCategory = 'Autres'
    subCategories.value = []
    subSubCategories.value = []
  } else {
    subCategories.value = getSubCategories(listing.mainCategory)
    listing.subCategory = ''
    listing.subSubCategory = ''
    subSubCategories.value = []
  }
}

const updateSubSubCategories = () => {
  if (listing.subCategory === 'Autres') {
    // Automatically set subsub category to "Autres" when sub category is "Autres"
    listing.subSubCategory = 'Autres'
    subSubCategories.value = []
  } else {
    subSubCategories.value = getSubSubCategories(listing.mainCategory, listing.subCategory)
    listing.subSubCategory = ''
  }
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

const goToStep = (step) => {
  if (step >= 1 && step <= currentStep.value) {
    currentStep.value = step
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
  const currentImageCount = imageCount.value
  const availableSlots = remainingImageSlots.value
  
  if (availableSlots <= 0) {
    error.value = `Vous avez atteint la limite de ${maxImages} images. Supprimez des images existantes si vous souhaitez en ajouter de nouvelles.`
    return
  }
  
  let addedCount = 0
  let rejectedCount = 0
  let invalidFormatCount = 0
  let oversizedCount = 0
  let oversizedFiles = []
  
  for (let i = 0; i < files.length; i++) {
    const file = files[i]
    
    // Check if we've reached the limit
    if (listing.images.length >= maxImages) {
      rejectedCount += (files.length - i)
      break
    }
    
    // Check file type
    if (!file.type.startsWith('image/')) {
      invalidFormatCount++
      continue
    }
    
    // Check file size (15MB limit)
    if (file.size > 15 * 1024 * 1024) {
      oversizedCount++
      oversizedFiles.push(file.name)
      continue
    }
    
    // Add the image
    const reader = new FileReader()
    reader.onload = (e) => {
      // Double-check the limit before adding (in case of async issues)
      if (listing.images.length < maxImages) {
        listing.images.push({
          file: file,
          preview: e.target.result
        })
      }
    }
    reader.readAsDataURL(file)
    addedCount++
  }
  
  // Provide user feedback
  if (oversizedCount > 0) {
    const fileList = oversizedFiles.length > 3 ? 
      `${oversizedFiles.slice(0, 3).join(', ')} et ${oversizedFiles.length - 3} autre(s)` : 
      oversizedFiles.join(', ')
    error.value = `${oversizedCount} image(s) trop volumineuse(s) : ${fileList}. Chaque image doit faire moins de 15MB. Pour réduire la taille de vos images, vous pouvez utiliser des outils de compression en ligne ou réduire la résolution de vos photos.`
  } else if (rejectedCount > 0) {
    error.value = `${rejectedCount} image(s) non ajoutée(s) : limite de ${maxImages} images atteinte.`
  } else if (invalidFormatCount > 0) {
    error.value = `${invalidFormatCount} fichier(s) ignoré(s) : format non supporté. Utilisez des images (JPG, PNG, GIF, WebP, AVIF).`
  } else if (addedCount > 0) {
    // Clear any previous errors if images were successfully added
    error.value = ''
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
    if (error?.value) {
      // Handle different types of upload errors
      if (error.value.message?.includes('size') || error.value.message?.includes('large')) {
        throw new Error('Une ou plusieurs images sont trop volumineuses. Veuillez utiliser des images plus petites.')
      } else if (error.value.message?.includes('format') || error.value.message?.includes('type')) {
        throw new Error('Format d\'image non supporté. Veuillez utiliser des fichiers JPG, PNG, GIF, WebP ou AVIF.')
      } else if (error.value.message?.includes('network') || error.value.message?.includes('timeout')) {
        throw new Error('Problème de connexion lors de l\'upload. Vérifiez votre connexion internet.')
      } else {
        throw new Error('Erreur lors de l\'upload des images. Veuillez réessayer.')
      }
    }
    return data?.value?.imageUrls
  } catch (error) {
    // Re-throw with more context if it's a network error
    if (error.message?.includes('fetch') || !navigator.onLine) {
      throw new Error('Problème de connexion réseau. Vérifiez votre connexion internet et réessayez.')
    }
    throw error
  }
}

const createListing = async () => {
  if (!Array.isArray(listing.images) || listing.images.length === 0) {
    error.value = 'Veuillez ajouter au moins une image pour votre annonce.'
    return
  }

  if (listing.images.length > maxImages) {
    error.value = `Vous ne pouvez pas avoir plus de ${maxImages} images. Supprimez quelques images et réessayez.`
    return
  }

  isCreating.value = true
  error.value = ''
  showRetry.value = false
  isSuccess.value = false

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

    // Success - show success message briefly before redirect
    isSuccess.value = true
    setTimeout(() => {
      navigateTo('/') // Redirection vers la page d'accueil après la création
    }, 1500)

  } catch (err) {
    // Graceful error handling
    if (err.message?.includes('fetch') || err.message?.includes('network') || err.message?.includes('timeout')) {
      error.value = 'Problème de connexion. Le serveur pourrait être en veille. Veuillez réessayer dans quelques instants.'
    } else if (err.message?.includes('upload')) {
      error.value = 'Erreur lors de l\'upload des images. Vérifiez votre connexion et réessayez.'
    } else {
      error.value = err.message || 'Une erreur inattendue s\'est produite. Veuillez réessayer.'
    }
    showRetry.value = true
  } finally {
    isCreating.value = false
  }
}

// Add retry function
const retryCreateListing = () => {
  error.value = ''
  showRetry.value = false
  isSuccess.value = false
  createListing()
}

// Auto-clear error after 10 seconds
watch(error, (newError) => {
  if (newError) {
    setTimeout(() => {
      error.value = ''
      showRetry.value = false
      isSuccess.value = false
    }, 10000)
  }
})

// Add computed properties for step validation
const isStep1Valid = computed(() => {
  return listing.title.trim() !== '' && listing.description.trim() !== ''
})

const isStep2Valid = computed(() => {
  // If main category is "Autres", we don't need to check sub and subsub categories
  if (listing.mainCategory === 'Autres') {
    return true
  }
  
  // If sub category is "Autres", we don't need to check subsub category
  if (listing.subCategory === 'Autres') {
    return listing.mainCategory !== ''
  }
  
  // Otherwise, check all three categories
  return listing.mainCategory !== '' && 
         listing.subCategory !== '' && 
         listing.subSubCategory !== ''
})

const isCurrentStepValid = computed(() => {
  switch (currentStep.value) {
    case 1: return isStep1Valid.value
    case 2: return isStep2Valid.value
    case 3: return listing.images.length > 0
    default: return false
  }
})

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