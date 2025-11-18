import { defineStore } from 'pinia'
import { login as apiLogin } from '../services/auth.js'

export const useUserStore = defineStore('user', {
    state: () => ({
        user: null,          
        loading: false,
        error: null
    }),

    getters: {
        isAuthenticated: (state) => state.user !== null,
        userName: (state) => state.user?.name || '',
        userEmail: (state) => state.user?.email || ''
    },

    actions: {
        // Ahora recibe email y password como parámetros
        async loginUser(email, password) {
            try {
                this.loading = true
                this.error = null

                const user = await apiLogin({ email, password })
                this.user = user

            } catch (err) {
                this.error = err.message
            } finally {
                this.loading = false
            }
        },

        logoutUser() {
            this.user = null
        }
    }
})
