import { createMemoryHistory, createRouter } from 'vue-router'

import { isLoggedIn } from './auth'
import HomeView from '../pages/index.vue'
import HomePage from '../pages/home.vue'
import UploadPage from '../pages/upload.vue'
import ProfilePage from '../pages/profile.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/home', component: HomePage },
  { path: '/upload', component: UploadPage },
  { path: '/profile', component: ProfilePage },
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

router.beforeEach((to) => {
  const needAuth = to.path === '/home' || to.path === '/upload' || to.path === '/profile'
  if (needAuth && !isLoggedIn()) {
    return '/'
  }
  if (to.path === '/' && isLoggedIn()) {
    return '/home'
  }
  return true
})
