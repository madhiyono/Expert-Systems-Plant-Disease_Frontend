import { createApp } from 'vue'
import { createWebHistory, createRouter } from 'vue-router'

// Styles
import '@fortawesome/fontawesome-free/css/all.min.css'
import '@/assets/styles/index.css'

// Mounting point for the whole app
import App from '@/App.vue'

// Store Management Using Pinia
import { createPinia } from 'pinia'

// Router Middleware
import { authMiddleware } from '@/middleware/AuthMiddleware'
import { accessMiddleware } from '@/middleware/AccessMiddleware'
import { storeMiddleware } from '@/middleware/StoreMiddleware'

// Layouts
import UserLayout from '@/layouts/UserLayout.vue'

// Pages For Admin
import HomeAdmin from '@/pages/admin/HomeAdmin.vue'
import PenyakitAdmin from '@/pages/admin/PenyakitAdmin.vue'
import GejalaAdmin from '@/pages/admin/GejalaAdmin.vue'
import PenggunaAdmin from '@/pages/admin/PenggunaAdmin.vue'
import SistemAdmin from '@/pages/admin/SistemAdmin.vue'
import TrainingAdmin from '@/pages/admin/TrainingAdmin.vue'

// Pages For Auth
import LoginPage from '@/pages/LoginPage.vue'
import RegisterPage from '@/pages/RegisterPage.vue'
import ResetPage from '@/pages/ResetPage.vue'
import ConfirmPage from '@/pages/ConfirmPage.vue'
import ActivateAccount from '@/pages/ActivateAccount.vue'

// Pages For User
import HomePage from '@/pages/HomePage.vue'
import ProfilePage from '@/pages/ProfilePage.vue'
import TanyaPage from '@/pages/TanyaPage.vue'
import ResultPage from '@/pages/ResultPage.vue'

// Routes
const routes = [
  {
    path: '/',
    redirect: '/home',
    component: UserLayout,
    children: [
      {
        path: '/home',
        name: 'HomePage',
        component: HomePage
      },
      {
        path: '/login',
        name: 'LoginPage',
        meta: { requiresAuth: false, preventAfterLogin: true },
        component: LoginPage
      },
      {
        path: '/register',
        name: 'RegisterPage',
        meta: { requiresAuth: false, preventAfterLogin: true },
        component: RegisterPage
      },
      {
        path: '/reset-password',
        name: 'ResetPage',
        meta: { requiresAuth: false, preventAfterLogin: true },
        component: ResetPage
      },
      {
        path: '/send-email',
        name: 'ConfirmPage',
        meta: { requiresAuth: false, preventAfterLogin: true, requiresDirectAccess: true },
        component: ConfirmPage
      },
      {
        path: '/profil',
        name: 'ProfilPage',
        meta: { requiresAuth: true, isAdmin: false },
        component: ProfilePage
      },
      {
        path: '/tanyasistem',
        name: 'TanyaPage',
        meta: { requiresAuth: true, isAdmin: false, requiresDirectAccess: true },
        component: TanyaPage
      },
      {
        path: '/result/:id',
        name: 'ResultPage',
        meta: { requiresAuth: true, isAdmin: false, requiresDirectAccess: true },
        component: ResultPage
      }
    ]
  },
  {
    path: '/admin/home',
    name: 'HomeAdmin',
    meta: { requiresAuth: true, isAdmin: true },
    component: HomeAdmin
  },
  {
    path: '/admin/penyakit',
    name: 'PenyakitAdmin',
    meta: { requiresAuth: true, isAdmin: true },
    component: PenyakitAdmin
  },
  {
    path: '/admin/gejala',
    name: 'GejalaAdmin',
    meta: { requiresAuth: true, isAdmin: true },
    component: GejalaAdmin
  },
  {
    path: '/admin/pengguna',
    name: 'PenggunaAdmin',
    meta: { requiresAuth: true, isAdmin: true },
    component: PenggunaAdmin
  },
  {
    path: '/admin/sistem',
    name: 'SistemAdmin',
    meta: { requiresAuth: true, isAdmin: true },
    component: SistemAdmin
  },
  {
    path: '/admin/training',
    name: 'TrainingAdmin',
    meta: { requiresAuth: true, isAdmin: true },
    component: TrainingAdmin
  },
  {
    path: '/activate/:r',
    name: 'ActivateAccount',
    meta: { requiresAuth: false, preventAfterLogin: true },
    component: ActivateAccount
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    } else {
      return { top: 0 }
    }
  }
})

router.beforeEach(storeMiddleware)
router.beforeEach(accessMiddleware)
router.beforeEach(authMiddleware)

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)

import { useStyleStore } from '@/stores/StyleStore'
import { darkModeKey, styleKey } from '@/utils/config'

const styleStore = useStyleStore()
styleStore.setStyle(localStorage[styleKey] ?? 'basic')
/* Dark mode */
if (
  (!localStorage[darkModeKey] && window.matchMedia('(prefers-color-scheme: dark)').matches) ||
  localStorage[darkModeKey] === '1'
) {
  styleStore.setDarkMode(true)
}

app.use(router)

app.mount('#app')
