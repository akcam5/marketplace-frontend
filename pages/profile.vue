<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Alert Message -->
    <div v-if="alert.show" 
      :class="`fixed top-4 right-4 p-4 rounded-md z-50 ${alert.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`">
      {{ alert.message }}
    </div>

    <div class="max-w-2xl mx-auto">
      <!-- Back Arrow for Mobile -->
      <div class="flex items-center gap-3 mb-4 md:hidden">
        <button 
          @click="goBack"
          class="p-1 -ml-1 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
        >
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 class="text-lg font-semibold text-gray-900">Mon profil</h1>
      </div>
      <!-- Profile Header -->
      <div class="bg-[#DDCDBA33] shadow-md rounded-lg overflow-hidden mb-4 md:mb-6">
        <div class="bg-gradient-to-r from-v2-teal to-transparent h-24 md:h-32"></div>
        <div class="px-4 md:px-6 pb-4 md:pb-6">
          <div class="relative -mt-14 md:-mt-16 mb-3 md:mb-4">
            <div class="relative profile-image-container">
              <!-- Show default user icon if no picture -->
              <div v-if="!profileImageUrl || profileImageUrl === ''" 
                class="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg bg-gray-200 mx-auto flex items-center justify-center">
                <svg class="w-16 h-16 md:w-20 md:h-20 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
              </div>
              <!-- Show actual image if exists -->
              <img v-else
                :src="profileImageUrl" 
                alt="Photo de profil"
                class="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg object-cover mx-auto"
              >
              
              <!-- Image Actions Overlay -->
              <div 
                v-if="showImageActions || !isMobile"
                @click.stop="(event) => toggleImageActions(event)"
                :class="`absolute inset-0 w-28 h-28 md:w-32 md:h-32 mx-auto rounded-full bg-black bg-opacity-50 flex items-center justify-center transition-opacity duration-200 ${isMobile && showImageActions ? 'opacity-100' : 'opacity-0 hover:opacity-100'}`">
                <div class="flex flex-col items-center space-y-2">
                  <!-- Upload button -->
                  <button 
                    @click.stop="$refs.profileImageInput.click()"
                    class="p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </button>
                  <!-- Delete button - only show if there's an existing image or preview -->
                  <button 
                    v-if="profileImageUrl && profileImageUrl !== ''"
                    @click.stop="confirmDeletePicture"
                    class="p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
              <!-- Mobile Click Target -->
              <div 
                v-if="!showImageActions && isMobile"
                @click="(event) => toggleImageActions(event)"
                class="absolute inset-0 w-28 h-28 md:w-32 md:h-32 mx-auto rounded-full cursor-pointer">
              </div>
            </div>
            <input
              ref="profileImageInput"
              type="file"
              accept="image/*"
              class="hidden"
              @change="handleProfileImageUpload"
            >
          </div>
          <h1 class="text-center text-xl md:text-2xl font-bold text-gray-900">{{ editedUser.name || 'Votre nom' }}</h1>
          <p class="text-center text-sm md:text-base text-gray-500">{{ editedUser.email }}</p>
          <!-- Added Seller Profile Link -->
          <div class="text-center mt-2 md:mt-3">
            <NuxtLink 
              :to="`/seller/${user._id}`"
              class="inline-flex items-center text-sm md:text-base text-v2-teal hover:text-v2-primary transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 md:h-5 md:w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Voir mon profil vendeur
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Profile Form -->
      <div class="bg-[#DDCDBA33] shadow-md rounded-lg overflow-hidden">
        <div class="p-4 md:p-6 space-y-3 md:space-y-4">
          <!-- Grid layout for desktop -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div v-for="(label, key) in userFields" :key="key" 
              class="transition-all duration-200 hover:bg-gray-50 p-3 md:p-4 rounded-lg -mx-3 md:-mx-2">
              <div class="flex items-center justify-between">
                <div class="flex-grow">
                  <label :for="key" class="block text-xs md:text-sm font-medium text-gray-700">
                    {{ label }}
                  </label>
                  <div class="mt-1 relative">
                    <input
                      v-if="editingField[key]"
                      :id="key"
                      v-model="tempEditValue[key]"
                      type="text"
                      class="shadow-sm focus:ring-2 focus:ring-v2-accent focus:border-v2-accent block w-full text-xs md:text-sm border-gray-300 rounded-md py-1.5 md:py-2"
                    >
                    <p v-else class="py-1.5 md:py-2 text-xs md:text-sm text-gray-900">{{ editedUser[key] || `Ajouter ${label.toLowerCase()}` }}</p>
                  </div>
                </div>
                <div class="ml-2 md:ml-4 flex-shrink-0">
                  <button
                    v-if="!editingField[key]"
                    @click="startEdit(key)"
                    class="text-v2-accent hover:text-v2-primary p-1.5 md:p-2 rounded-full hover:bg-v2-accent hover:bg-opacity-10 transition-colors">
                    <svg class="h-4 w-4 md:h-5 md:w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                  <div v-else class="flex space-x-1 md:space-x-2">
                    <button
                      @click="confirmEdit(key)"
                      class="text-v2-success hover:text-green-800 p-1.5 md:p-2 rounded-full hover:bg-v2-success hover:bg-opacity-10 transition-colors">
                      <svg class="h-4 w-4 md:h-5 md:w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                      </svg>
                    </button>
                    <button
                      @click="cancelEdit(key)"
                      class="text-red-500 hover:text-red-700 p-1.5 md:p-2 rounded-full hover:bg-red-100 transition-colors">
                      <svg class="h-4 w-4 md:h-5 md:w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Save Button -->
          <div class="pt-3 md:pt-4 md:col-span-2">
            <button
              @click="updateProfile"
              :disabled="isUpdating || (!hasChanges && !newProfileImage)"
              style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
              class="w-full flex justify-center items-center px-4 py-2.5 md:py-3 border border-transparent text-xs md:text-sm font-medium rounded text-white hover:shadow-md hover:translate-y-[-2px] transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              <svg v-if="isUpdating" class="animate-spin -ml-1 mr-2 md:mr-3 h-4 w-4 md:h-5 md:w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ isUpdating ? 'Mise à jour...' : 'Sauvegarder les modifications' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Delete Picture Confirmation Modal -->
    <div v-if="showDeletePictureModal" 
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg p-6 max-w-sm w-full">
        <h3 class="text-lg font-medium mb-4">Supprimer la photo de profil</h3>
        <p class="text-gray-600 mb-6">Êtes-vous sûr de vouloir supprimer votre photo de profil ?</p>
        <div class="flex justify-end space-x-4">
          <button 
            @click="showDeletePictureModal = false"
            class="px-4 py-2 text-gray-600 hover:text-gray-800">
            Annuler
          </button>
          <button 
            @click="deleteProfilePicture"
            style="background: linear-gradient(to bottom, #71A1A4, #568991); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); transform: translateY(-1px); transition: transform 0.2s, box-shadow 0.2s;"
            class="px-4 py-2 text-white rounded hover:shadow-md hover:translate-y-[-2px]">
            Supprimer
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
  
<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '~/store/auth'

definePageMeta({
  middleware: ['auth'],
  layout: 'v2'
})

const authStore = useAuthStore()
const profileImageInput = ref(null)
const isUpdating = ref(false)
const newProfileImage = ref(null)
const newProfileImagePreview = ref(null)
const showDeletePictureModal = ref(false)
const showImageActions = ref(false)
const isMobile = ref(false)

const profileImageUrl = computed(() => {
  if (newProfileImagePreview.value) return newProfileImagePreview.value
  if (!editedUser.value.profilePicture || editedUser.value.profilePicture === '') return null
  return editedUser.value.profilePicture
})

const user = ref({ ...authStore.getCurrentUser })
const editedUser = ref({ ...user.value })
const tempEditValue = ref({ ...user.value })

const alert = ref({
  show: false,
  type: 'success',
  message: ''
})

const userFields = {
  name: 'Nom complet',
  email: 'Adresse email',
  town: 'Ville',
  neighborhood: 'Quartier',
  phoneNumber: 'Numéro de téléphone'
}

const editingField = reactive({
  name: false,
  email: false,
  town: false,
  neighborhood: false,
  phoneNumber: false
})

const showAlert = (type, message) => {
  alert.value = { show: true, type, message }
  setTimeout(() => { alert.value.show = false }, 3000)
}

const handleProfileImageUpload = (event) => {
  const file = event.target.files[0]
  if (!file) return

  // Validate file
  if (!file.type.startsWith('image/')) {
    showAlert('error', 'Veuillez sélectionner une image valide')
    return
  }

  if (file.size > 15 * 1024 * 1024) { // 15MB limit
    showAlert('error', 'L\'image ne doit pas dépasser 15MB')
    return
  }

  // Store the file for later upload
  newProfileImage.value = file

  // Create preview
  const reader = new FileReader()
  reader.onload = (e) => {
    newProfileImagePreview.value = e.target.result
  }
  reader.readAsDataURL(file)
}

const uploadProfileImage = async () => {
  if (!newProfileImage.value) return null

  const formData = new FormData()
  formData.append('profilePicture', newProfileImage.value)

  try {
    const { data, error } = await useApi().put('/auth/profile/picture', formData)
    
    if (error?.value) throw error.value
    return data.value.location
  } catch (error) {
    console.error('Failed to upload profile image:', error)
    throw new Error('Erreur lors du téléchargement de l\'image')
  }
}

const confirmDeletePicture = () => {
  showDeletePictureModal.value = true
}

const deleteProfilePicture = async () => {
  isUpdating.value = true
  try {
    // Reset any new image that might have been selected
    newProfileImage.value = null
    newProfileImagePreview.value = null
    
    // Update user data with removed profile picture
    const updatedUserData = {
      ...editedUser.value,
      profilePicture: ''  // Use empty string for no profile picture
    }

    console.log('deleting profile picture', updatedUserData)

    await authStore.updateProfile(updatedUserData)

    // Update local state
    user.value = { ...updatedUserData }
    editedUser.value = { ...updatedUserData }

    showAlert('success', 'Photo de profil supprimée avec succès')
  } catch (error) {
    console.error('Failed to delete profile picture:', error)
    showAlert('error', 'Erreur lors de la suppression de la photo de profil')
  } finally {
    isUpdating.value = false
    showDeletePictureModal.value = false
  }
}

const startEdit = (field) => {
  Object.keys(editingField).forEach(key => editingField[key] = false)
  editingField[field] = true
  tempEditValue.value[field] = editedUser.value[field]
}

const confirmEdit = (field) => {
  editedUser.value[field] = tempEditValue.value[field]
  editingField[field] = false
}

const cancelEdit = (field) => {
  tempEditValue.value[field] = editedUser.value[field]
  editingField[field] = false
}

const updateProfile = async () => {
  if (!hasChanges.value && !newProfileImage.value) {
    showAlert('error', 'Aucune modification à enregistrer')
    return
  }

  isUpdating.value = true
  try {
    // First, upload the new profile picture if exists
    let profilePictureUrl = null
    if (newProfileImage.value) {
      profilePictureUrl = await uploadProfileImage()
    }

    // Prepare updated user data
    const updatedUserData = {
      ...editedUser.value,
      ...(profilePictureUrl && { profilePicture: profilePictureUrl })
    }

    // Update profile in backend
    await authStore.updateProfile(updatedUserData)

    // Update local state
    user.value = { ...updatedUserData }
    editedUser.value = { ...updatedUserData }
    
    // Reset image upload state
    newProfileImage.value = null
    newProfileImagePreview.value = null

    showAlert('success', 'Profil mis à jour avec succès')
  } catch (error) {
    console.error('Failed to update profile:', error)
    showAlert('error', 'Erreur lors de la mise à jour du profil')
  } finally {
    isUpdating.value = false
  }
}

const hasChanges = computed(() => {
  const profilePictureChanged = newProfileImage.value !== null
  const dataChanged = JSON.stringify(user.value) !== JSON.stringify(editedUser.value)
  return profilePictureChanged || dataChanged
})

// Navigation functions
const goBack = () => {
  if (window.history.length > 2) {
    window.history.back()
  } else {
    navigateTo('/')
  }
}

// Check if the device is mobile on component mount
onMounted(() => {
  checkIfMobile()
  window.addEventListener('resize', checkIfMobile)
  document.addEventListener('click', handleOutsideClick)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkIfMobile)
  document.removeEventListener('click', handleOutsideClick)
})

const checkIfMobile = () => {
  isMobile.value = window.innerWidth < 768
}

const handleOutsideClick = (event) => {
  // Close image actions if clicked outside and on mobile
  if (showImageActions.value && isMobile.value) {
    // Check if the click was outside the profile image area
    const profileImage = document.querySelector('.profile-image-container')
    // First check if we have the element, then check if the click was outside it
    if (profileImage && !profileImage.contains(event.target)) {
      // If this is a click outside, close the actions
      showImageActions.value = false
    }
  }
}

const toggleImageActions = (event) => {
  if (isMobile.value) {
    // Stop propagation to prevent the click event from bubbling up
    // This prevents the document click handler from immediately closing the overlay
    event.stopPropagation()
    showImageActions.value = !showImageActions.value
  }
}

useHead({
  title: 'Profil - Kadeel',
  meta: [
    { name: 'description', content: 'Profil de l\'utilisateur sur Kadeel' }
  ]
})
</script>

<style scoped>
.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Hover effects */
.hover-trigger .hover-target {
  opacity: 0;
  transition: opacity 0.2s ease-in-out;
}

.hover-trigger:hover .hover-target {
  opacity: 1;
}

/* Input transitions */
.input-transition {
  transition: all 0.2s ease-in-out;
}

.input-transition:focus {
  transform: translateY(-1px);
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

/* Action button hover effects */
.action-button {
  transition: all 0.2s ease-in-out;
}

.action-button:hover {
  transform: scale(1.1);
}
</style>