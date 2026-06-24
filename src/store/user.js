import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const username = ref(sessionStorage.getItem('username') || '')

  const isLoggedIn = computed(() => !!token.value)

  function login(name) {
    token.value = 'MOCK_TOKEN_GEN_GIANT_2026'
    username.value = name
    localStorage.setItem('token', token.value)
    sessionStorage.setItem('username', name)
  }

  function logout() {
    token.value = ''
    username.value = ''
    localStorage.removeItem('token')
    sessionStorage.removeItem('username')
  }

  return { token, username, isLoggedIn, login, logout }
})