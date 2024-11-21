<template>
    <div class="container mx-auto px-4 py-8">
        <div class="max-w-2xl mx-auto bg-white shadow-md rounded-lg overflow-hidden">
            <div class="p-4 sm:p-6">
                <div class="flex items-center space-x-4 mb-6">
                    <div class="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center">
                        <svg class="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                        </svg>
                    </div>
                    <h1 class="text-2xl font-bold">{{ user.name }}</h1>
                </div>

                <div class="space-y-4">
                    <div v-for="(label, key) in userFields" :key="key" class="flex items-center justify-between">
                        <div class="flex-grow mr-4">
                            <p class="text-sm font-medium text-gray-500">{{ label }}</p>
                            <p v-if="!editingField[key]" class="mt-1 text-sm text-gray-900">{{ editedUser[key] }}</p>
                            <input v-else v-model="tempEditValue[key]"
                                class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                        </div>
                        <div class="flex items-center">
                            <button v-if="!editingField[key]" @click="startEdit(key)"
                                class="text-indigo-600 hover:text-indigo-900 mr-2">
                                <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"
                                    fill="currentColor" aria-hidden="true">
                                    <path
                                        d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                </svg>
                            </button>
                            <template v-else>
                                <button @click="confirmEdit(key)" class="text-green-600 hover:text-green-900 mr-2">
                                    <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"
                                        fill="currentColor" aria-hidden="true">
                                        <path fill-rule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clip-rule="evenodd" />
                                    </svg>
                                </button>
                                <button @click="cancelEdit(key)" class="text-red-600 hover:text-red-900">
                                    <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"
                                        fill="currentColor" aria-hidden="true">
                                        <path fill-rule="evenodd"
                                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                            clip-rule="evenodd" />
                                    </svg>
                                </button>
                            </template>
                        </div>
                    </div>
                </div>

                <div class="mt-6">
                    <button @click="updateProfile"
                        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        Mettre à jour le profil
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
definePageMeta({
    middleware: ['auth']
})
import { useAuthStore } from '~/store/auth'
import { ref, reactive } from 'vue'

const authStore = useAuthStore()
const user = ref({ ...authStore.getCurrentUser })
const editedUser = ref({ ...user.value })
const tempEditValue = ref({ ...user.value })

const userFields = {
    name: 'Nom',
    email: 'Email',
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

const startEdit = (field) => {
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
    try {
        if (JSON.stringify(user.value) !== JSON.stringify(editedUser.value)) {
            await authStore.updateProfile(editedUser.value)
            user.value = { ...editedUser.value }
            console.log('Profile updated successfully')
        } else {
            console.log('No changes to update')
        }
    } catch (error) {
        console.error('Failed to update profile', error)
        alert('Failed to update profile')
    }
}
</script>