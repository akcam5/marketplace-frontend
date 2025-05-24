<!-- pages/listings/[id]/edit.vue -->
<template>
    <div class="container mx-auto px-4 py-8 max-w-3xl">
      <h1 class="font-['Plus_Jakarta_Sans'] font-bold text-[24px] md:text-[32px] leading-none mb-8 text-center text-v2-primary">Modifier l'annonce</h1>
  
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
            <label class="block text-gray-700 text-sm font-bold">Images</label>
            <span class="text-sm text-gray-500">{{ totalImagesCount }}/10 images</span>
          </div>
  
          <div 
            class="border-dashed border-2 border-v2-teal/30 rounded-lg p-4 text-center cursor-pointer hover:bg-v2-teal/5 transition-colors"
            @click="$refs.fileInput.click()"
            @dragover.prevent
            @drop.prevent="handleFileDrop"
            :class="{ 'opacity-50 cursor-not-allowed': totalImagesCount >= 10 }">
            <p class="text-v2-teal">Glissez et déposez vos images ici ou cliquez pour sélectionner</p>
            <input 
              ref="fileInput" 
              type="file" 
              multiple 
              accept="image/*" 
              class="hidden" 
              @change="handleImageSelection"
              :disabled="totalImagesCount >= 10">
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
            :disabled="isSubmitting || !validateCategories"
            style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
            class="px-4 py-2 text-sm font-medium text-white rounded-lg hover:shadow-md hover:translate-y-[-2px] focus-visible focus:outline-none focus:ring-2 focus:ring-v2-teal disabled:opacity-50">
            {{ isSubmitting ? 'Enregistrement...' : 'Enregistrer' }}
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
  import { ref, computed, onMounted } from 'vue'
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
  
  const totalImagesCount = computed(() => {
    return formData.value.images.length + imagePreviews.value.length
  })
  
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
  const maxImages = 10
  const remainingSlots = maxImages - formData.value.images.length - imagePreviews.value.length
  
  if (remainingSlots <= 0) {
    showAlert('error', 'Nombre maximum d\'images atteint (10)')
    return
  }

  // Convert FileList to Array and filter for images only
  const imageFiles = Array.from(files)
    .filter(file => file.type.startsWith('image/'))
    .slice(0, remainingSlots)

  imageFiles.forEach(file => {
    // Add size validation if needed
    if (file.size > 5 * 1024 * 1024) { // 5MB limit example
      showAlert('error', `L'image ${file.name} est trop volumineuse. Taille maximum: 5MB`)
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreviews.value.push(e.target.result)
      newImageFiles.value.push(file)
    }
    reader.readAsDataURL(file)
  })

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
      throw new Error(error.value)
    }

    return data?.value?.imageUrls || []
  } catch (error) {
    console.error('Erreur lors de l\'upload des images:', error)
    showAlert('error', 'Erreur lors de l\'upload des images')
    throw error
  }
}
  
const handleSubmit = async () => {
  if (!validateCategories.value) {
    showAlert('error', 'Veuillez sélectionner toutes les catégories requises')
    return
  }

  isSubmitting.value = true
  
  try {
    let newImageUrls = []
    
    // Only attempt image upload if there are new images
    if (newImageFiles.value.length > 0) {
      newImageUrls = await uploadImages()
      
      if (!newImageUrls || !Array.isArray(newImageUrls)) {
        throw new Error('Erreur lors de la récupération des URLs des images')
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
  } catch (error) {
    console.error('Erreur lors de la mise à jour:', error)
    showAlert('error', error.message || 'Erreur lors de la mise à jour de l\'annonce')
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