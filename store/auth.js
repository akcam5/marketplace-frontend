import { defineStore } from 'pinia'
import { useApi } from '~/composables/useApi'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null,
    isLoading: false,
    error: null,
    adminMode: false
  }),

  actions: {
    setUser(user) {
      this.user = user
    },

    setToken(token) {
      this.token = token
      if (import.meta.client) {
        localStorage.setItem('authToken', token)
      }
    },

    setLoading(status) {
      this.isLoading = status
    },

    setError(error) {
      this.error = error
      // Auto-clear error after 5 seconds
      if (error) {
        setTimeout(() => {
          this.error = null
        }, 5000)
      }
    },

    // Admin mode functions
    checkAdminMode() {
      if (import.meta.client) {
        this.adminMode = localStorage.getItem('kadeel-admin-access') === 'granted'
      }
    },

    exitAdminMode() {
      this.adminMode = false
      if (import.meta.client) {
        localStorage.removeItem('kadeel-admin-access')
        navigateTo('/coming-soon')
      }
    },

    async login(credentials) {
      this.setLoading(true)
      this.setError(null)
      const { post } = useApi()

      try {
        const { data, error } = await post('/auth/login', credentials)
        if (error.value) throw error.value

        if (data.value) {
          this.setUser(data.value.user)
          this.setToken(data.value.token)
        }
        return data.value
      } catch (err) {
        console.error('Login failed:', err)
        this.setError('Problème lors de la connexion. Veuillez vérifier vos identifiants et réessayer.')
        throw err
      } finally {
        this.setLoading(false)
      }
    },

    async register(userData) {
      this.setLoading(true)
      this.setError(null)
      const { post } = useApi()

      try {
        const { data, error } = await post('/auth/register', userData)
        if (error.value) throw error.value

        if (data.value) {
          this.setUser(data.value.user)
          this.setToken(data.value.token)
        }
        return data.value
      } catch (err) {
        console.error('Erreur lors de l\'inscription:', err)
        this.setError('Erreur lors de l\'inscription. Veuillez réessayer.')
        throw err
      } finally {
        this.setLoading(false)
      }
    },

    logout() {
      this.user = null
      this.token = null
      if (import.meta.client) {
        localStorage.removeItem('authToken')
      }
    },

    async fetchUser() {
      if (!this.token) return

      this.setLoading(true)
      this.setError(null)
      const { get } = useApi()

      try {
        const { data, error } = await get('/auth/user')
        if (error.value) throw error.value

        if (data.value) {
          this.setUser(data.value)
        }
      } catch (err) {
        console.error('Failed to fetch user:', err)
        this.setError('Failed to fetch user data. Please try logging in again.')
        this.logout()
      } finally {
        this.setLoading(false)
      }
    },

    async updateProfile(userData) {
        this.setLoading(true)
        this.setError(null)
        const { put } = useApi()
      
        try {
          const { data, error } = await put('/auth/profile', userData)
          if (error.value) throw error.value
      
          if (data.value) {
            this.setUser(data.value)
          }
          return data.value
        } catch (err) {
          console.error('Failed to update profile:', err)
          this.setError('Failed to update profile. Please try again.')
          throw err
        } finally {
          this.setLoading(false)
        }
      },

      async forgotPassword(email) {
        this.setLoading(true)
        this.setError(null)
        const { post } = useApi()

        try {
          const { data, error } = await post('/auth/forgot-password', { email })
          if (error.value) throw error.value
        } catch (err) {
          console.error('Failed to send forgot password email:', err)
          this.setError('Failed to send forgot password email. Please try again.')
          throw err
        } finally {
          this.setLoading(false)
        }
      },

      async resetPassword(token, newPassword) {
        this.setLoading(true)
        this.setError(null)
        const { post } = useApi()

        try {
          const { data, error } = await post('/auth/reset-password', { token, newPassword })
          if (error.value) throw error.value
        } catch (err) {
          console.error('Failed to reset password:', err)
          this.setError('Failed to reset password. Please try again.')
          throw err
        } finally {
          this.setLoading(false)
        }
      }
  },

  getters: {
    isAuthenticated: (state) => !!state.token,
    getCurrentUser: (state) => state.user,
    isAuthLoading: (state) => state.isLoading,
    getAuthError: (state) => state.error,
    isAdminMode: (state) => state.adminMode
  }
})