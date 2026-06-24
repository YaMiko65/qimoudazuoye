import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../store/user'
import Index from '../views/Index.vue'

const routes = [
  { path: '/', name: 'index', component: Index },
  { path: '/bikes', name: 'bikes', component: () => import('../views/Bikes.vue') },
  { path: '/technology', name: 'technology', component: () => import('../views/Technology.vue') },
  { path: '/gear', name: 'gear', component: () => import('../views/Gear.vue') },
  { path: '/stores', name: 'stores', component: () => import('../views/Stores.vue') },
  { path: '/support', name: 'support', component: () => import('../views/Support.vue'), meta: { requiresAuth: true } },
  { path: '/login', name: 'login', component: () => import('../views/Login.vue') },
  { path: '/enroll', name: 'enroll', component: () => import('../views/Enroll.vue') },
  { path: '/forget', name: 'forget', component: () => import('../views/Forget.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// beforeEach 拦截卫士
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router