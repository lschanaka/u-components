<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Quick Navigation Bar -->
    <QuickNavigationBar
      :component-name="componentName"
      :status="status"
      :active-section="activeSection"
      @scroll-to-section="scrollToSection"
    />
    
    <!-- Main Content Centered -->
    <main class="mr-64">
      <div class="max-w-6xl mx-auto px-8 pt-8 pb-16">
        <!-- Component Header -->
        <header class="mb-12">
          <div class="flex items-center justify-between mb-6">
            <div>
              <div class="flex items-center mb-4">
                <router-link 
                  to="/" 
                  class="flex items-center text-gray-500 hover:text-gray-700 transition-colors mr-4"
                >
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span class="text-sm font-medium">Back to Components</span>
                </router-link>
              </div>
              
              <h1 class="text-4xl font-bold text-gray-900 mb-3">{{ componentName }}</h1>
              <p class="text-xl text-gray-600 max-w-3xl">{{ componentDescription }}</p>
            </div>
            <div class="flex flex-col items-end space-y-2">
              <UBadge :color="statusColor" variant="soft" size="lg">{{ status }}</UBadge>
              <span class="text-sm text-gray-500">v{{ version }}</span>
            </div>
          </div>
          
          <!-- Quick Stats Cards -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-white border border-gray-200 rounded-lg p-4 text-center">
              <div class="text-2xl font-bold text-primary-600">{{ props.length }}</div>
              <div class="text-sm text-gray-500 font-medium">Props</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-4 text-center">
              <div class="text-2xl font-bold text-blue-600">{{ events.length }}</div>
              <div class="text-sm text-gray-500 font-medium">Events</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-4 text-center">
              <div class="text-2xl font-bold text-purple-600">{{ slots.length }}</div>
              <div class="text-sm text-gray-500 font-medium">Slots</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-4 text-center">
              <div class="text-2xl font-bold text-green-600">{{ exampleCount || 0 }}</div>
              <div class="text-sm text-gray-500 font-medium">Examples</div>
            </div>
          </div>
        </header>

        <!-- Installation Section -->
        <section id="installation" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <InstallIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Installation</h2>
          </div>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Import the component</h3>
            <div class="bg-gray-900 rounded-lg p-4 mb-4">
              <code class="text-green-400 text-sm font-mono">
                import { {{ componentName }} } from '@/components'
              </code>
            </div>
            <div class="flex space-x-2">
              <button 
                @click="copyImportStatement"
                class="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors text-sm font-medium"
              >
                Copy Import
              </button>
              <button 
                @click="openPlayground"
                class="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium"
              >
                Open Playground
              </button>
            </div>
          </div>
        </section>

        <!-- Usage Section -->
        <section id="usage" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <UsageIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Usage</h2>
          </div>
          <slot name="usage" />
        </section>

        <!-- Sizes Section -->
        <section id="sizes" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <SizesIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Sizes</h2>
          </div>
          <slot name="sizes" />
        </section>

        <!-- Variants Section -->
        <section id="variants" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <VariantsIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Variants</h2>
          </div>
          <slot name="variants" />
        </section>

        <!-- Colors Section -->
        <section id="colors" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <ColorsIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Colors</h2>
          </div>
          <slot name="colors" />
        </section>

        <!-- States Section -->
        <section id="states" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <StatesIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">States</h2>
          </div>
          <slot name="states" />
        </section>

        <!-- Validation Section -->
        <section id="validation" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <ValidationIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Validation</h2>
          </div>
          <slot name="validation" />
        </section>

        <!-- API Reference Section -->
        <section id="api" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <ApiIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">API Reference</h2>
          </div>
          <slot name="api" />
        </section>

        <!-- Props Section -->
        <section id="props" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <PropsIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Props</h2>
          </div>
          
          <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Default</th>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Required</th>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="prop in props" :key="prop.name" class="hover:bg-gray-50">
                    <td class="px-6 py-4 text-sm font-mono font-semibold text-gray-900">{{ prop.name }}</td>
                    <td class="px-6 py-4 text-sm">
                      <UBadge variant="outline" size="sm" color="gray">{{ prop.type }}</UBadge>
                    </td>
                    <td class="px-6 py-4 text-sm font-mono text-gray-600">
                      <code class="bg-gray-100 px-2 py-1 rounded text-xs">{{ prop.default || '-' }}</code>
                    </td>
                    <td class="px-6 py-4 text-sm">
                      <UBadge v-if="prop.required" color="error" size="sm">Required</UBadge>
                      <span v-else class="text-gray-400 text-sm">Optional</span>
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-600">{{ prop.description }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <!-- Events Section -->
        <section id="events" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <EventsIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Events</h2>
          </div>
          
          <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payload</th>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="event in events" :key="event.name" class="hover:bg-gray-50">
                    <td class="px-6 py-4 text-sm font-mono font-semibold text-gray-900">@{{ event.name }}</td>
                    <td class="px-6 py-4 text-sm">
                      <UBadge variant="outline" size="sm" color="blue">{{ event.payload }}</UBadge>
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-600">{{ event.description }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <slot name="events" />
        </section>

        <!-- Slots Section -->
        <section id="slots" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <SlotsIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Slots</h2>
          </div>
          
          <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slot</th>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Props</th>
                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="slot in slots" :key="slot.name" class="hover:bg-gray-50">
                    <td class="px-6 py-4 text-sm font-mono font-semibold text-gray-900">#{{ slot.name }}</td>
                    <td class="px-6 py-4 text-sm">
                      <div class="flex flex-wrap gap-2">
                        <UBadge 
                          v-for="prop in slot.props" 
                          :key="prop" 
                          variant="outline" 
                          size="sm" 
                          color="purple"
                        >
                          {{ prop }}
                        </UBadge>
                        <span v-if="slot.props.length === 0" class="text-gray-400">-</span>
                      </div>
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-600">{{ slot.description }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <slot name="slots" />
        </section>

        <!-- Best Practices Section -->
        <section id="best-practices" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <BestPracticesIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Best Practices</h2>
          </div>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <!-- Do's -->
            <div class="bg-green-50 border border-green-200 rounded-lg p-6">
              <div class="flex items-center mb-4">
                <CheckIcon class="h-6 w-6 text-green-600 mr-3" />
                <h4 class="text-lg font-semibold text-green-900">Do's</h4>
              </div>
              <ul class="text-green-800 space-y-3">
                <li v-for="practice in bestPractices.dos" :key="practice" class="flex items-start">
                  <span class="text-green-500 mr-3 mt-0.5 text-lg">✓</span>
                  <span>{{ practice }}</span>
                </li>
              </ul>
            </div>
            
            <!-- Don'ts -->
            <div class="bg-red-50 border border-red-200 rounded-lg p-6">
              <div class="flex items-center mb-4">
                <XIcon class="h-6 w-6 text-red-600 mr-3" />
                <h4 class="text-lg font-semibold text-red-900">Don'ts</h4>
              </div>
              <ul class="text-red-800 space-y-3">
                <li v-for="practice in bestPractices.donts" :key="practice" class="flex items-start">
                  <span class="text-red-500 mr-3 mt-0.5 text-lg">✗</span>
                  <span>{{ practice }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Examples Section -->
        <section id="examples" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <ExamplesIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Examples</h2>
          </div>
          <slot name="examples" />
        </section>

        <!-- Accessibility Section -->
        <section id="accessibility" class="mb-16 scroll-mt-24">
          <div class="flex items-center mb-6">
            <div class="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-4">
              <AccessibilityIcon class="h-6 w-6" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900">Accessibility</h2>
          </div>
          
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <div class="flex items-start">
              <InfoIcon class="h-6 w-6 text-blue-600 mt-0.5 mr-4 flex-shrink-0" />
              <div>
                <h4 class="text-lg font-semibold text-blue-900 mb-3">Accessibility Features</h4>
                <ul class="text-blue-800 space-y-2">
                  <li v-for="feature in accessibilityFeatures" :key="feature" class="flex items-start">
                    <span class="text-blue-500 mr-2 mt-1">•</span>
                    <span>{{ feature }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <slot name="accessibility" />
        </section>

      </div>
    </main>

    <!-- Right Sidebar - Page Navigation -->
    <aside class="w-64 bg-white border-l border-gray-200 overflow-y-auto fixed right-0 top-0 h-full z-20">
      <div class="p-4 border-b border-gray-200">
        <h3 class="text-sm font-semibold text-gray-900">On this page</h3>
      </div>
      
      <nav class="p-4">
        <ul class="space-y-2">
          <li v-for="section in navigationSections" :key="section.id">
            <a
              :href="`#${section.id}`"
              @click.prevent="scrollToSection(section.id)"
              :class="[
                'group flex items-center px-3 py-2 text-sm rounded-md transition-all duration-200',
                activeSection === section.id
                  ? 'bg-primary-50 text-primary-700 font-semibold border-l-2 border-primary-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-2 border-transparent'
              ]"
            >
              <span 
                :class="[
                  'w-2 h-2 rounded-full mr-3 transition-all duration-200',
                  activeSection === section.id
                    ? 'bg-primary-600'
                    : 'bg-gray-300 group-hover:bg-gray-500'
                ]"
              />
              {{ section.title }}
            </a>
          </li>
        </ul>
      </nav>

      <!-- Progress Indicator -->
      <div class="px-4 pb-4">
        <div class="bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            class="bg-primary-500 h-full transition-all duration-300"
            :style="`width: ${scrollProgress}%`"
          />
        </div>
        <div class="flex items-center justify-between mt-2">
          <p class="text-xs text-gray-500">Progress</p>
          <p class="text-xs font-medium text-gray-600">{{ scrollProgress }}%</p>
        </div>
      </div>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import UBadge from '@/components/UBadge.vue'
import QuickNavigationBar from './QuickNavigationBar.vue'

interface NavigationSection {
  id: string
  title: string
}

interface PropDefinition {
  name: string
  type: string
  default?: string
  required?: boolean
  description: string
}

interface EventDefinition {
  name: string
  payload: string
  description: string
}

interface SlotDefinition {
  name: string
  props: string[]
  description: string
}

interface BestPractices {
  dos: string[]
  donts: string[]
}

interface Props {
  componentName: string
  componentDescription: string
  status?: 'stable' | 'beta' | 'experimental' | 'deprecated'
  version?: string
  props?: PropDefinition[]
  events?: EventDefinition[]
  slots?: SlotDefinition[]
  accessibilityFeatures?: string[]
  bestPractices?: BestPractices
  exampleCount?: number
}

const props = withDefaults(defineProps<Props>(), {
  status: 'stable',
  version: '1.0.0',
  props: () => [],
  events: () => [],
  slots: () => [],
  accessibilityFeatures: () => [],
  bestPractices: () => ({ dos: [], donts: [] }),
  exampleCount: 0
})

const router = useRouter()
const activeSection = ref('usage')
const scrollProgress = ref(0)

const navigationSections: NavigationSection[] = [
  { id: 'installation', title: 'Installation' },
  { id: 'usage', title: 'Usage' },
  { id: 'sizes', title: 'Sizes' },
  { id: 'variants', title: 'Variants' },
  { id: 'colors', title: 'Colors' },
  { id: 'states', title: 'States' },
  { id: 'validation', title: 'Validation' },
  { id: 'api', title: 'API Reference' },
  { id: 'props', title: 'Props' },
  { id: 'events', title: 'Events' },
  { id: 'slots', title: 'Slots' },
  { id: 'examples', title: 'Examples' },
  { id: 'accessibility', title: 'Accessibility' },
  { id: 'best-practices', title: 'Best Practices' }
]

const statusColor = computed(() => {
  switch (props.status) {
    case 'stable': return 'success'
    case 'beta': return 'warning'
    case 'experimental': return 'error'
    case 'deprecated': return 'gray'
    default: return 'primary'
  }
})

function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId)
  if (element) {
    const yOffset = -96 // Offset for sticky header
    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
    activeSection.value = sectionId
    
    // Update URL hash without scrolling
    history.replaceState(null, '', `#${sectionId}`)
  }
}

function updateActiveSection() {
  const sections = navigationSections.map(s => s.id)
  const scrollPosition = window.scrollY + 150

  // Calculate scroll progress
  const windowHeight = window.innerHeight
  const documentHeight = document.documentElement.scrollHeight - windowHeight
  scrollProgress.value = documentHeight > 0 ? Math.round((window.scrollY / documentHeight) * 100) : 0

  // Find active section
  for (let i = sections.length - 1; i >= 0; i--) {
    const sectionId = sections[i]
    const element = document.getElementById(sectionId)
    if (element) {
      const rect = element.getBoundingClientRect()
      const elementTop = window.scrollY + rect.top
      if (scrollPosition >= elementTop) {
        activeSection.value = sectionId
        break
      }
    }
  }
}

function copyImportStatement() {
  const importStatement = `import { ${props.componentName} } from '@/components'`
  navigator.clipboard.writeText(importStatement).then(() => {
    console.log('Import statement copied to clipboard!')
  })
}

function openPlayground() {
  router.push(`/playground/${props.componentName.toLowerCase()}`)
}

// Handle hash on mount
onMounted(() => {
  window.addEventListener('scroll', updateActiveSection)
  
  // Check for hash in URL
  const hash = window.location.hash
  if (hash) {
    const sectionId = hash.substring(1)
    setTimeout(() => scrollToSection(sectionId), 100)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveSection)
})

// Icons
const InstallIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"/></svg>`
}

const UsageIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`
}

const SizesIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>`
}

const VariantsIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM14 3h5a2 2 0 012 2v12a4 4 0 01-4 4 4 4 0 01-4-4V5a2 2 0 012-2z"/></svg>`
}

const ColorsIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm7-18h5a2 2 0 012 2v12a4 4 0 01-8 0V5a2 2 0 012-2z"/></svg>`
}

const StatesIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`
}

const ValidationIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
}

const ApiIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`
}

const PropsIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>`
}

const EventsIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM4 19h6v-6H4v6zm8-12h8v8h-8V7zM4 7h6V1H4v6z"/></svg>`
}

const SlotsIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>`
}

const ExamplesIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`
}

const AccessibilityIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`
}

const BestPracticesIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`
}

const CheckIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`
}

const XIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`
}

const InfoIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
}
</script>

<style scoped>
/* Custom scrollbar for right sidebar */
aside::-webkit-scrollbar {
  width: 4px;
}

aside::-webkit-scrollbar-track {
  background: #f3f4f6;
}

aside::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 2px;
}

aside::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}

/* Smooth scroll behavior */
html {
  scroll-behavior: smooth;
}
</style>