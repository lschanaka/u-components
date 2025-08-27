import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Import view components
import HomeView from '../views/HomeView.vue'
import SimpleDocumentation from '../SimpleDocumentation.vue'
import VuetifyDocumentation from '../components/VuetifyDocumentation.vue'
import InstallationView from '../views/InstallationView.vue'
import UsageView from '../views/UsageView.vue'
import ThemingView from '../views/ThemingView.vue'
import BestPracticesView from '../views/BestPracticesView.vue'

// Import component examples
import ButtonExamples from '../examples/ButtonExamples.vue'
import InputExamples from '../examples/InputExamples.vue'
import ModalExamples from '../examples/ModalExamples.vue'
import CardExamples from '../examples/CardExamples.vue'
import AutocompleteExamples from '../examples/AutocompleteExamples.vue'
import ComboboxExamples from '../examples/ComboboxExamples.vue'
import ComponentDocumentationView from '../views/ComponentDocumentationView.vue'

// Import comprehensive documentation pages
import InputDocumentation from '../examples/InputDocumentation.vue'
import AutocompleteDocumentation from '../examples/AutocompleteDocumentation.vue'
import DocumentationApp from '../DocumentationApp.vue'
import Welcome from '../Welcome.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Welcome
  },
  {
    path: '/simple',
    name: 'SimpleDocumentation',
    component: SimpleDocumentation
  },
  {
    path: '/comprehensive',
    name: 'ComprehensiveDocumentation',
    component: VuetifyDocumentation
  },
  {
    path: '/installation',
    name: 'Installation',
    component: InstallationView
  },
  {
    path: '/usage',
    name: 'Usage',
    component: UsageView
  },
  {
    path: '/theming',
    name: 'Theming',
    component: ThemingView
  },
  {
    path: '/best-practices',
    name: 'BestPractices',
    component: BestPracticesView
  },
  // Component Documentation with hash navigation - now handled by DocumentationApp
  // All components now support #usage, #sizes, #variants, #colors, #states, #validation, #api, #events, #slots, #examples, #accessibility, #best-practices
  {
    path: '/components/input',
    name: 'InputDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/autocomplete',
    name: 'AutocompleteDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/button',
    name: 'ButtonDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/select',
    name: 'SelectDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/card',
    name: 'CardDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/modal',
    name: 'ModalDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/checkbox',
    name: 'CheckboxDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/radio',
    name: 'RadioDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/toggle',
    name: 'ToggleDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/badge',
    name: 'BadgeDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/textarea',
    name: 'TextareaDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/alert',
    name: 'AlertDocumentation',
    component: DocumentationApp
  },
  {
    path: '/components/slider',
    name: 'SliderDocumentation',
    component: DocumentationApp
  },
  // Legacy routes - redirect to new structure
  {
    path: '/components/combobox',
    redirect: '/components/select'
  },
  {
    path: '/components/autocompletes',
    redirect: '/components/autocomplete'
  },
  // Generic component documentation with dynamic parameter - using ComponentDocumentationView
  {
    path: '/components/:component',
    name: 'ComponentDocumentation',
    component: ComponentDocumentationView,
    props: true
  },
  // Redirect any unmatched routes to home
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Handle hash navigation for component sections
    if (to.hash) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const element = document.querySelector(to.hash)
          if (element) {
            resolve({
              el: to.hash,
              behavior: 'smooth',
              top: 80 // Offset for fixed header/navigation
            })
          } else {
            resolve({ top: 0 })
          }
        }, 100)
      })
    }
    
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router