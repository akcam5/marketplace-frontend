<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
      <div class="mb-10">
        <h2 class="text-center text-3xl font-extrabold text-gray-900">
          Créer votre compte
        </h2>
      </div>

      <form class="space-y-6" @submit.prevent="handleSignup">
        <div class="space-y-5">
          <!-- Nom complet -->
          <div class="form-group">
            <label for="name" class="form-label">
              Nom complet <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input id="name" 
                type="text" 
                v-model="name"
                required
                class="form-input"
                :class="{'form-input-filled': name}"
                placeholder="Entrez votre nom complet">
            </div>
          </div>

          <!-- Email -->
          <div class="form-group">
            <label for="email-address" class="form-label">
              Adresse email <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input id="email-address" 
                type="email" 
                v-model="email"
                required
                class="form-input"
                :class="{'form-input-filled': email}"
                placeholder="exemple@email.com">
            </div>
            <div v-if="email && !isEmailValid" class="mt-1 text-sm text-red-500">
              Veuillez entrer une adresse email valide
            </div>
          </div>

          <!-- Mot de passe -->
          <div class="form-group">
            <label for="password" class="form-label">
              Mot de passe <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input id="password" 
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                required
                class="form-input pr-10"
                :class="{'form-input-filled': password}"
                placeholder="Votre mot de passe">
              <button 
                type="button"
                @click="showPassword = !showPassword"
                class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600">
                <i class="fas" :class="showPassword ? 'fa-eye-slash' : 'fa-eye'"></i>
              </button>
            </div>
            <p class="mt-1 text-sm text-gray-500">
              Au moins 8 caractères, un chiffre et un caractère spécial
            </p>
            <div v-if="password && !isPasswordValid" class="mt-1 text-sm text-red-500">
              Le mot de passe ne respecte pas les critères de sécurité
            </div>
          </div>

          <!-- Confirmer mot de passe -->
          <div class="form-group">
            <label for="confirm-password" class="form-label">
              Confirmer le mot de passe <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input id="confirm-password" 
                :type="showPassword ? 'text' : 'password'"
                v-model="confirmPassword"
                required
                class="form-input"
                :class="{'form-input-filled': confirmPassword}"
                placeholder="Confirmez votre mot de passe">
            </div>
            <div v-if="password && confirmPassword && password !== confirmPassword" 
              class="mt-1 text-sm text-red-500">
              Les mots de passe ne correspondent pas
            </div>
          </div>

          <!-- Ville -->
          <div class="form-group">
            <label for="town" class="form-label">
              Ville <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input id="town" 
                type="text" 
                v-model="town"
                required
                class="form-input"
                :class="{'form-input-filled': town}"
                placeholder="Votre ville">
            </div>
          </div>

          <!-- Quartier -->
          <div class="form-group">
            <label for="neighborhood" class="form-label">
              Quartier <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input id="neighborhood" 
                type="text" 
                v-model="neighborhood"
                required
                class="form-input"
                :class="{'form-input-filled': neighborhood}"
                placeholder="Votre quartier">
            </div>
          </div>

          <!-- Téléphone -->
          <div class="form-group">
            <label for="phoneNumber" class="form-label">
              Numéro de téléphone
            </label>
            <div class="relative">
              <input id="phoneNumber" 
                type="tel" 
                v-model="phoneNumber"
                class="form-input"
                :class="{'form-input-filled': phoneNumber}"
                placeholder="Votre numéro de téléphone">
            </div>
          </div>
        </div>

        <div class="mt-8">
          <button type="submit"
            :disabled="!isFormValid"
            class="w-full flex justify-center py-3 px-4 rounded-lg text-sm font-semibold text-white transition-all duration-200 ease-in-out transform hover:scale-[1.02]"
            :class="[
              isFormValid ? 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-500/30' : 
                          'bg-gray-400 cursor-not-allowed'
            ]">
            S'inscrire
          </button>
        </div>
      </form>

      <div v-if="authStore.error" 
        class="mt-4 p-3 rounded-lg bg-red-50 text-center text-red-600 text-sm">
        {{ authStore.error }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '~/store/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const showPassword = ref(false)

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const town = ref('')
const neighborhood = ref('')
const phoneNumber = ref('')

const isPasswordValid = computed(() => {
  const passwordRegex = /^(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  return passwordRegex.test(password.value)
})

const isEmailValid = computed(() => {
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
  return emailRegex.test(email.value)
})

const isFormValid = computed(() => {
  return name.value && 
         email.value && 
         isEmailValid.value && 
         password.value && 
         confirmPassword.value && 
         town.value && 
         neighborhood.value && 
         isPasswordValid.value && 
         password.value === confirmPassword.value
})

const handleSignup = async () => {
  if (!isFormValid.value) return

  try {
    await authStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
      town: town.value,
      neighborhood: neighborhood.value,
      phoneNumber: phoneNumber.value
    })
    router.push('/')
  } catch (error) {
    console.error('Signup failed', error)
  }
}
</script>

<style scoped>
.form-group {
  @apply space-y-1;
}

.form-label {
  @apply block text-sm font-medium text-gray-700;
}

.form-input {
  @apply block w-full px-4 py-3 rounded-lg border border-gray-300 shadow-sm
         text-gray-900 placeholder-gray-400
         transition-all duration-200
         focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500
         hover:border-gray-400;
}

.form-input-filled {
  @apply border-gray-400;
}

/* Animation d'apparition */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.form-group {
  animation: slideIn 0.3s ease-out forwards;
}
</style>