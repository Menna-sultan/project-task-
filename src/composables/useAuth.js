import { ref, computed } from 'vue'

const isLoggedIn = ref(false)
const currentUser = ref(null)

// Load user data from localStorage on initialization
const loadUser = () => {
  const userData = localStorage.getItem('user')
  if (userData) {
    currentUser.value = JSON.parse(userData)
    isLoggedIn.value = true
  }
}

// Save user data to localStorage
const saveUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user))
  currentUser.value = user
  isLoggedIn.value = true
}

// Remove user data from localStorage
const removeUser = () => {
  localStorage.removeItem('user')
  currentUser.value = null
  isLoggedIn.value = false
}

// Signup function
const signup = (userData) => {
  // Check if user already exists
  const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
  const userExists = existingUsers.find(user => user.email === userData.email)

  if (userExists) {
    throw new Error('User already exists')
  }

  // Add new user to users array
  existingUsers.push(userData)
  localStorage.setItem('users', JSON.stringify(existingUsers))

  // Set as current user
  saveUser(userData)
}

// Login function
const login = (email, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const user = users.find(u => u.email === email && u.password === password)

  if (!user) {
    throw new Error('Invalid credentials')
  }

  saveUser(user)
}

// Logout function
const logout = () => {
  removeUser()
}

// Initialize on module load
loadUser()

export const useAuth = () => {
  return {
    isLoggedIn: computed(() => isLoggedIn.value),
    currentUser: computed(() => currentUser.value),
    signup,
    login,
    logout
  }
}
