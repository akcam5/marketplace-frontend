<!-- pages/listings/[id]/edit.vue -->
<template>
      <div class="container mx-auto px-4 py-8 max-w-3xl">
    <div class="flex items-center justify-center gap-3 mb-8">
      <!-- Back Arrow for Mobile -->
      <button 
        @click="goBackToHome"
        class="md:hidden p-1 -ml-1 rounded-full hover:bg-gray-100 transition-colors absolute left-4"
      >
        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <h1 class="font-['Plus_Jakarta_Sans'] font-bold text-[24px] md:text-[32px] leading-none text-center text-v2-primary">Modifier l'annonce</h1>
    </div>
  
      <!-- Alert message -->
      <div v-if="alert.show" 
        :class="`fixed top-4 right-4 p-4 rounded-md ${alert.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`">
        {{ alert.message }}
      </div>
  
      <div class="bg-[#DDCDBA33] shadow-md rounded-[0.5rem] px-8 pt-6 pb-8 mb-4">
        <!-- Basic Information -->
        <div class="mb-4">
          <label for="title" class="block text-gray-700 text-sm font-bold mb-2">Titre de l'annonce*</label>
          <input 
            type="text" 
            id="title" 
            v-model="formData.title" 
            required
            class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-v2-teal focus:border-v2-teal">
        </div>
        
        <div class="mb-4">
          <label for="description" class="block text-gray-700 text-sm font-bold mb-2">Description*</label>
          <textarea 
            id="description" 
            v-model="formData.description" 
            required 
            rows="4"
            class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-v2-teal focus:border-v2-teal">
          </textarea>
        </div>
  
        <!-- Categories -->
        <div class="mb-4">
          <label for="mainCategory" class="block text-gray-700 text-sm font-bold mb-2">
            Catégorie principale*
          </label>
          <select 
            id="mainCategory" 
            v-model="formData.mainCategory" 
            required
            @change="updateSubCategories"
            class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-v2-teal focus:border-v2-teal"
            :class="{ 'border-red-500': !formData.mainCategory }">
            <option value="">Sélectionnez une catégorie</option>
            <option v-for="category in mainCategories" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </div>
  
        <div class="mb-4" v-if="formData.mainCategory">
          <label for="subCategory" class="block text-gray-700 text-sm font-bold mb-2">
            Sous-catégorie*
          </label>
          <select 
            id="subCategory" 
            v-model="formData.subCategory" 
            required
            @change="updateSubSubCategories"
            class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-v2-teal focus:border-v2-teal"
            :class="{ 'border-red-500': formData.mainCategory && !formData.subCategory }">
            <option value="">Sélectionnez une sous-catégorie</option>
            <option v-for="category in subCategories" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </div>
  
        <div class="mb-4" v-if="formData.subCategory">
          <label for="subSubCategory" class="block text-gray-700 text-sm font-bold mb-2">
            Sous-sous-catégorie{{ subSubCategories.length ? '*' : '' }}
          </label>
          <select 
            id="subSubCategory" 
            v-model="formData.subSubCategory" 
            :required="subSubCategories.length > 0"
            class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-v2-teal focus:border-v2-teal"
            :class="{ 'border-red-500': subSubCategories.length && !formData.subSubCategory }">
            <option value="">Sélectionnez une sous-sous-catégorie</option>
            <option v-for="category in subSubCategories" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </div>
  
        <!-- Price -->
        <div class="mb-6">
          <label for="price" class="block text-gray-700 text-sm font-bold mb-2">Prix (en francs guinéens)*</label>
          <div class="relative">
            <input 
              type="number" 
              id="price" 
              v-model="formData.price" 
              required 
              min="0" 
              step="1"
              class="shadow appearance-none border rounded w-full py-2 pl-3 pr-12 text-gray-700 leading-tight focus:outline-none focus:ring-v2-teal focus:border-v2-teal no-spinner"
              onkeypress="return event.charCode >= 48 && event.charCode <= 57">
            <span class="absolute right-3 top-2 text-gray-600">FG</span>
          </div>
        </div>
  
        <!-- Images -->
        <div class="mb-4">
          <div class="flex justify-between items-center mb-2">
            <label class="block text-gray-700 text-sm font-bold">
              Images ({{ totalImagesCount }}/{{ maxImages }}) *
              <span v-if="isImageLimitReached" class="text-red-500 font-normal"> - Limite atteinte</span>
              <span class="text-gray-500 font-normal text-xs block mt-1">Au moins 1 image requise, maximum {{ maxImages }}</span>
            </label>
          </div>
  
          <!-- Error Message Display -->
          <div v-if="error" class="mb-4 p-4 rounded-lg border-l-4 border-red-500 bg-red-50">
            <div class="flex items-start">
              <div class="flex-shrink-0">
                <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                </svg>
              </div>
              <div class="ml-3 flex-1">
                <p class="text-sm text-red-700">{{ error }}</p>
                <div v-if="showRetry" class="mt-3">
                  <button @click="retryImageUpload" 
                          :disabled="isSubmitting"
                          class="text-sm bg-red-100 hover:bg-red-200 text-red-800 px-3 py-1 rounded-md transition-colors duration-200 disabled:opacity-50">
                    <span v-if="isSubmitting">Tentative en cours...</span>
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
  
          <div 
            :class="[
              'border-dashed border-2 rounded-lg p-4 text-center transition-all duration-200',
              isImageLimitReached 
                ? 'border-gray-200 bg-gray-100 cursor-not-allowed text-gray-400' 
                : 'border-v2-teal/30 cursor-pointer hover:bg-v2-teal/5 hover:border-v2-teal/50'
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
              <svg class="mx-auto h-8 w-8 text-v2-teal mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              <p v-if="totalImagesCount === 0" class="text-v2-teal">Ajoutez au moins une image pour votre annonce</p>
              <p v-else class="text-v2-teal">Glissez et déposez vos images ici ou cliquez pour sélectionner</p>
              <p class="text-sm text-gray-500 mt-1">
                <span v-if="totalImagesCount === 0">Formats supportés: JPG, PNG, GIF, WebP, AVIF • Taille maximale: 15MB par image</span>
                <span v-else>Vous pouvez ajouter {{ remainingImageSlots }} image(s) supplémentaire(s) • Taille maximale: 15MB par image</span>
              </p>
            </div>
            <input 
              ref="fileInput" 
              type="file" 
              multiple 
              accept="image/*" 
              class="hidden" 
              @change="handleImageSelection"
              :disabled="!canAddMoreImages">
          </div>
  
          <div v-if="formData.images.length > 0 || imagePreviews.length > 0" 
            class="grid grid-cols-3 gap-4 mt-4">
            <!-- Existing images -->
            <div v-for="(image, index) in formData.images" :key="`existing-${index}`" class="relative">
              <img :src="image" alt="Image inexistante" class="w-full h-32 object-cover rounded image-preview">
              <button 
                @click="removeExistingImage(image)" 
                type="button" 
                class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors">
                ×
              </button>
            </div>
            
            <!-- New image previews -->
            <div v-for="(preview, index) in imagePreviews" :key="`preview-${index}`" class="relative">
              <img :src="preview" alt="Nouvelle image" class="w-full h-32 object-cover rounded image-preview">
              <button 
                @click="removeNewImage(index)" 
                type="button" 
                class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors">
                ×
              </button>
            </div>
          </div>
        </div>
  
        <!-- Action Buttons -->
        <div class="flex justify-between mt-6">
          <button 
            type="button"
            @click="confirmDelete"
            :disabled="isSubmitting"
            class="px-4 py-2 text-sm font-medium text-white rounded-lg bg-red-500 hover:bg-red-600 transition-colors duration-200 focus-visible focus:outline-none focus:ring-2 focus:ring-v2-teal disabled:opacity-50">
            Supprimer l'annonce
          </button>
          
          <button 
            type="button"
            @click="handleSubmit"
            :disabled="isSubmitting || !validateCategories || totalImagesCount === 0"
            style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
            class="px-4 py-2 text-sm font-medium text-white rounded-lg hover:shadow-md hover:translate-y-[-2px] focus-visible focus:outline-none focus:ring-2 focus:ring-v2-teal disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none">
            <span v-if="isSubmitting" class="flex items-center gap-2">
              <svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Enregistrement en cours...
            </span>
            <span v-else>Enregistrer</span>
          </button>
        </div>
      </div>
  
      <!-- Delete Confirmation Modal -->
      <div v-if="showDeleteModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div class="bg-v2-background rounded-lg p-6 max-w-md w-full">
          <h3 class="text-lg font-medium mb-4">Confirmer la suppression</h3>
          <p class="text-gray-600 mb-6">Êtes-vous sûr de vouloir supprimer cette annonce ? Cette action est irréversible.</p>
          <div class="flex justify-end space-x-4">
            <button 
              @click="showDeleteModal = false"
              class="px-4 py-2 text-gray-600 hover:text-gray-800">
              Annuler
            </button>
            
            <!-- Space between buttons -->
            <div class="w-2"></div>
            
            <button 
              @click="deleteListing"
              class="px-4 py-2 text-sm font-medium text-white rounded-lg bg-red-500 hover:bg-red-600 transition-colors duration-200">
              Confirmer la suppression
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { useListingsStore } from '~/store/listings'
  import { useApi } from '~/composables/useApi'
  import { useCategories } from '~/composables/useCategories'
  
  const route = useRoute()
  const router = useRouter()
  const listingsStore = useListingsStore()
  const { get, post } = useApi()
  const { getMainCategories, getSubCategories, getSubSubCategories } = useCategories()
  
  const fileInput = ref(null)
  const formData = ref({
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
  
  const validateCategories = computed(() => {
    if (!formData.value.mainCategory) return false;
    if (!formData.value.subCategory && subCategories.value.length > 0) return false;
    if (!formData.value.subSubCategory && subSubCategories.value.length > 0) return false;
    return true;
  })
  
  const imagesToRemove = ref([])
  const newImageFiles = ref([])
  const imagePreviews = ref([])
  const isSubmitting = ref(false)
  const showDeleteModal = ref(false)
  const alert = ref({
    show: false,
    type: 'success',
    message: ''
  })
  
  // Add error handling state
  const error = ref('')
  const showRetry = ref(false)
  
  // Methods
  const goBackToHome = async () => {
    await navigateTo('/', { external: true })
  }

  // Image limit computed properties
  const maxImages = 10
  const imageCount = computed(() => formData.value.images.length)
  const newImageCount = computed(() => imagePreviews.value.length)
  const totalImagesCount = computed(() => imageCount.value + newImageCount.value)
  const isImageLimitReached = computed(() => totalImagesCount.value >= maxImages)
  const remainingImageSlots = computed(() => Math.max(0, maxImages - totalImagesCount.value))
  const canAddMoreImages = computed(() => totalImagesCount.value < maxImages)
  
  // Load initial data
  onMounted(async () => {
    try {
      const { data } = await get(`/listings/${route.params.id}`)
      formData.value = { ...data.value }
      // Initialize category dropdowns
      if (formData.value.mainCategory) {
        subCategories.value = getSubCategories(formData.value.mainCategory)
        if (formData.value.subCategory) {
          subSubCategories.value = getSubSubCategories(formData.value.mainCategory, formData.value.subCategory)
        }
      }
    } catch (error) {
      showAlert('error', 'Erreur lors du chargement de l\'annonce')
    }
  })
  
  const updateSubCategories = () => {
    subCategories.value = getSubCategories(formData.value.mainCategory)
    formData.value.subCategory = ''
    formData.value.subSubCategory = ''
    subSubCategories.value = []
  }
  
  const updateSubSubCategories = () => {
    subSubCategories.value = getSubSubCategories(formData.value.mainCategory, formData.value.subCategory)
    formData.value.subSubCategory = ''
  }
  
  const showAlert = (type, message) => {
    alert.value = { show: true, type, message }
    setTimeout(() => { alert.value.show = false }, 3000)
  }
  
  const handleImageSelection = (event) => {
    const files = Array.from(event.target.files)
    addImages(files)
  }
  
  const handleFileDrop = (event) => {
    const files = event.dataTransfer.files
    addImages(files)
  }
  
  const addImages = (files) => {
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
      if (totalImagesCount.value >= maxImages) {
        rejectedCount += (files.length - i)
        break
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        invalidFormatCount++
        continue
      }
      
      // Check file size (15MB limit) - STRICT ENFORCEMENT
      if (file.size > 15 * 1024 * 1024) {
        oversizedCount++
        oversizedFiles.push(file.name)
        continue
      }
      
      // Add the image
      const reader = new FileReader()
      reader.onload = (e) => {
        // Double-check the limit before adding (in case of async issues)
        if (totalImagesCount.value < maxImages) {
          imagePreviews.value.push(e.target.result)
          newImageFiles.value.push(file)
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
      error.value = `${oversizedCount} image(s) non ajoutée(s) : ${fileList}. La taille maximale autorisée est de 15MB par image. Pour réduire la taille de vos images, vous pouvez utiliser des outils de compression en ligne ou ajuster la résolution.`
    } else if (rejectedCount > 0) {
      error.value = `${rejectedCount} image(s) non ajoutée(s) : limite de ${maxImages} images atteinte.`
    } else if (invalidFormatCount > 0) {
      error.value = `${invalidFormatCount} fichier(s) ignoré(s) : format non supporté. Utilisez des images (JPG, PNG, GIF, WebP, AVIF).`
    } else if (addedCount > 0) {
      // Clear any previous errors if images were successfully added
      error.value = ''
    }

    // Reset file input
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  }
  
  const removeExistingImage = (imageUrl) => {
    imagesToRemove.value.push(imageUrl)
    formData.value.images = formData.value.images.filter(img => img !== imageUrl)
  }
  
  const removeNewImage = (index) => {
    imagePreviews.value.splice(index, 1)
    newImageFiles.value.splice(index, 1)
  }
  
  const uploadImages = async () => {
    if (newImageFiles.value.length === 0) return []
    
    const formDataUpload = new FormData()
    newImageFiles.value.forEach((file, index) => {
      formDataUpload.append('images', file)
    })

    try {
      const { data, error } = await post('/listings/upload-images', formDataUpload)

      if (error?.value) {
        // Handle different types of upload errors
        if (error.value.message?.includes('size') || error.value.message?.includes('large')) {
          throw new Error('Une ou plusieurs images sont trop volumineuses. Veuillez utiliser des images plus petites.')
        } else if (error.value.message?.includes('format') || error.value.message?.includes('type')) {
          throw new Error('Format d\'image non supporté. Veuillez utiliser des fichiers JPG, PNG, GIF, WebP, AVIF.')
        } else if (error.value.message?.includes('network') || error.value.message?.includes('timeout')) {
          throw new Error('Problème de connexion lors de l\'upload. Vérifiez votre connexion internet.')
        } else {
          throw new Error('Erreur lors de l\'upload des images. Veuillez réessayer.')
        }
      }

      return data?.value?.imageUrls || []
    } catch (error) {
      // Re-throw with more context if it's a network error
      if (error.message?.includes('fetch') || !navigator.onLine) {
        throw new Error('Problème de connexion réseau. Vérifiez votre connexion internet et réessayez.')
      }
      throw error
    }
  }
  
  const handleSubmit = async () => {
    if (!validateCategories.value) {
      error.value = 'Veuillez sélectionner toutes les catégories requises.'
      return
    }

    if (totalImagesCount.value === 0) {
      error.value = 'Veuillez ajouter au moins une image pour votre annonce.'
      return
    }

    if (totalImagesCount.value > maxImages) {
      error.value = `Vous ne pouvez pas avoir plus de ${maxImages} images. Supprimez quelques images et réessayez.`
      return
    }

    isSubmitting.value = true
    error.value = ''
    showRetry.value = false
    
    try {
      let newImageUrls = []
      
      // Only attempt image upload if there are new images
      if (newImageFiles.value.length > 0) {
        newImageUrls = await uploadImages()
        
        if (!newImageUrls || !Array.isArray(newImageUrls)) {
          throw new Error("Erreur: Aucune URL d'image reçue après l'upload.")
        }
      }
      
      // Prepare listing data with existing and new images
      const listingData = {
        ...formData.value,
        mainCategory: formData.value.mainCategory,
        subCategory: formData.value.subCategory,
        subSubCategory: formData.value.subSubCategory || null
      }

      // Handle image updates if needed
      if (imagesToRemove.value.length > 0 || newImageUrls.length > 0) {
        await listingsStore.updateListingImages(route.params.id, {
          imagesToRemove: imagesToRemove.value,
          imagesToAdd: newImageUrls
        })
      }

      // Update the main listing data
      await listingsStore.updateListing(route.params.id, listingData)

      showAlert('success', 'Annonce mise à jour avec succès')
      router.push(`/listings/${route.params.id}`)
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
      isSubmitting.value = false
    }
  }

  const confirmDelete = () => {
    showDeleteModal.value = true
  }

  const deleteListing = async () => {
    try {
      await listingsStore.deleteListing(route.params.id)
      showAlert('success', 'Annonce supprimée avec succès')
      router.push('/')
    } catch (error) {
      console.error(error)
      showAlert('error', 'Erreur lors de la suppression de l\'annonce')
    } finally {
      showDeleteModal.value = false
    }
  }

  const retryImageUpload = async () => {
    error.value = ''
    showRetry.value = false
    handleSubmit()
  }

  // Auto-clear error after 10 seconds
  watch(error, (newError) => {
    if (newError) {
      setTimeout(() => {
        error.value = ''
        showRetry.value = false
      }, 10000)
    }
  })

  definePageMeta({
    middleware: ['auth'],
    layout: 'v2'
  })

  useHead({
    title: 'Modifier une annonce - Kadeel',
    meta: [
      { name: 'description', content: 'Modifier une annonce sur Kadeel' }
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

  /* Drag and drop zone styles */
  .drag-over {
    border-color: #71A1A4;
    background-color: rgba(113, 161, 164, 0.1);
  }

  /* Smooth transitions */
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s ease;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }

  /* Alert animations */
  @keyframes slideIn {
    from {
      transform: translateY(-100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateY(0);
      opacity: 1;
    }
    to {
      transform: translateY(-100%);
      opacity: 0;
    }
  }

  .alert-enter-active {
    animation: slideIn 0.3s ease-out;
  }

  .alert-leave-active {
    animation: slideOut 0.3s ease-in;
  }

  /* Modal transitions */
  .modal-enter-active,
  .modal-leave-active {
    transition: opacity 0.3s ease;
  }

  .modal-enter-from,
  .modal-leave-to {
    opacity: 0;
  }

  /* Image preview hover effects */
  .image-preview {
    transition: transform 0.2s ease;
  }

  .image-preview:hover {
    transform: scale(1.05);
  }

  /* Custom scrollbar for overflowing content */
  .custom-scroll {
    scrollbar-width: thin;
    scrollbar-color: #71A1A4 #EDF2F7;
  }

  .custom-scroll::-webkit-scrollbar {
    width: 6px;
  }

  .custom-scroll::-webkit-scrollbar-track {
    background: #EDF2F7;
  }

  .custom-scroll::-webkit-scrollbar-thumb {
    background-color: #71A1A4;
    border-radius: 3px;
  }

  /* Disabled button styles */
  button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* Focus styles for better accessibility */
  .focus-visible:focus {
    outline: 2px solid #71A1A4;
    outline-offset: 2px;
  }

  /* Image grid responsive adjustments */
  @media (max-width: 640px) {
    .grid-cols-3 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 480px) {
    .grid-cols-3 {
      grid-template-columns: repeat(1, minmax(0, 1fr));
    }
  }
  </style>