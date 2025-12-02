import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Home from './components/Home.vue'
import Products from './components/Products.vue'
// import About from './components/About.vue' // تحتاج لإنشاء هذا المكون
import ContactUs from './components/ContactUs.vue'
import LoginPage from './components/Loginpage.vue'
import Signup from './components/Signup.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/products', name: 'Products', component: Products },
  { path: '/contact', name: 'Contact', component: ContactUs },
  { path: '/login', name: 'Login', component: LoginPage },
  { path: '/signup', name: 'Signup', component: Signup },
]
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    } else {
      return { top: 0 }
    }
  }
})

export default router
createApp(App).use(router).mount('#app')
