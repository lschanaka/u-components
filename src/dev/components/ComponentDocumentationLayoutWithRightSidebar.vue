<template>
  <div class="flex min-h-screen bg-gray-50">
    <!-- Left Sidebar - Component Info -->
    <aside class="w-64 bg-white border-r border-gray-200 overflow-y-auto fixed left-0 top-0 h-full z-20">
      <div class="p-4 border-b border-gray-200">
        <router-link to="/" class="flex items-center text-gray-600 hover:text-gray-900 mb-4">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span class="text-sm">Back to Components</span>
        </router-link>
        <h2 class="text-lg font-semibold text-gray-900">{{ componentName }}</h2>
        <p class="text-sm text-gray-500 mt-1">{{ componentDescription }}</p>
      </div>

      <!-- Component Status -->
      <div class="p-4 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-gray-500">Status</span>
          <UBadge :color="statusColor" variant="soft" size="sm">{{ status }}</UBadge>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-gray-500">Version</span>
          <span class="text-xs text-gray-600">{{ version }}</span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-gray-500">Import</span>
          <code class="text-xs bg-gray-100 px-2 py-1 rounded">{{ componentName }}</code>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="p-4 border-t border-gray-200">
        <h3 class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Quick Actions</h3>
        <div class="space-y-2">
          <button @click="copyImportStatement" class="w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded-md transition-colors">
            📋 Copy Import
          </button>
          <button @click="viewSource" class="w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded-md transition-colors">
            📄 View Source
          </button>
          <button @click="openPlayground" class="w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded-md transition-colors">
            🎮 Playground
          </button>
        </div>
      </div>
    </aside>

    <!-- Quick Navigation Bar -->
    <QuickNavigationBar
      :component-name="componentName"
      :status="status"
      :active-section="activeSection"
      @scroll-to-section="scrollToSection"
    />
    
    <!-- Main Content -->
    <main class="flex-1 ml-64 mr-64">
      <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
        <!-- Component Header -->
        <header class="mb-12">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h1 class="text-4xl font-bold text-gray-900">{{ componentName }}</h1>
              <p class="text-lg text-gray-600 mt-2">{{ componentDescription }}</p>
            </div>
          </div>
          
          <!-- Quick Stats -->
          <div class="grid grid-cols-4 gap-4 mt-6">
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Props</div>
              <div class="text-2xl font-semibold text-gray-900">{{ props.length }}</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Events</div>
              <div class="text-2xl font-semibold text-gray-900">{{ events.length }}</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Slots</div>
              <div class="text-2xl font-semibold text-gray-900">{{ slots.length }}</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Examples</div>
              <div class="text-2xl font-semibold text-gray-900">{{ exampleCount }}</div>
            </div>
          </div>
        </header>

        <!-- Installation Section -->
        <section id="installation" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <InstallIcon class="h-5 w-5" />
            </span>
            Installation
          </h2>
          <div class="bg-gray-900 rounded-lg p-4">
            <code class="text-green-400 text-sm font-mono">
              import { {{ componentName }} } from '@/components'
            </code>
          </div>
        </section>

        <!-- Usage Section -->
        <section id="usage" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <UsageIcon class="h-5 w-5" />
            </span>
            Usage
          </h2>
          <slot name="usage" />
        </section>

        <!-- Sizes Section -->
        <section id="sizes" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <SizesIcon class="h-5 w-5" />
            </span>
            Sizes
          </h2>
          <slot name="sizes" />
        </section>

        <!-- Variants Section -->
        <section id="variants" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <VariantsIcon class="h-5 w-5" />
            </span>
            Variants
          </h2>
          <slot name="variants" />
        </section>

        <!-- Colors Section -->
        <section id="colors" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <ColorsIcon class="h-5 w-5" />
            </span>
            Colors
          </h2>
          <slot name="colors" />
        </section>

        <!-- States Section -->
        <section id="states" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <StatesIcon class="h-5 w-5" />
            </span>
            States
          </h2>
          <slot name="states" />
        </section>

        <!-- Validation Section -->
        <section id="validation" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <ValidationIcon class="h-5 w-5" />
            </span>
            Validation
          </h2>
          <slot name="validation" />
        </section>

        <!-- API Section -->
        <section id="api" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <ApiIcon class="h-5 w-5" />
            </span>
            API Reference
          </h2>
          <slot name="api" />
        </section>

        <!-- Props Section -->
        <section id="props" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <PropsIcon class="h-5 w-5" />
            </span>
            Props
          </h2>
          
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Default</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Required</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="prop in props" :key="prop.name" class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">{{ prop.name }}</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">{{ prop.type }}</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">{{ prop.default || '-' }}</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge v-if="prop.required" color="error" size="sm">Required</UBadge>
                    <span v-else class="text-gray-400">Optional</span>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">{{ prop.description }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Events Section -->
        <section id="events" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <EventsIcon class="h-5 w-5" />
            </span>
            Events
          </h2>
          
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payload</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="event in events" :key="event.name" class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">@{{ event.name }}</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="blue">{{ event.payload }}</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">{{ event.description }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <slot name="events" />
        </section>

        <!-- Slots Section -->
        <section id="slots" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <SlotsIcon class="h-5 w-5" />
            </span>
            Slots
          </h2>
          
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Props</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="slot in slots" :key="slot.name" class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">#{{ slot.name }}</td>
                  <td class="px-4 py-3 text-sm">
                    <div class="flex flex-wrap gap-1">
                      <UBadge v-for="prop in slot.props" :key="prop" variant="outline" size="sm" color="purple">
                        {{ prop }}
                      </UBadge>
                      <span v-if="slot.props.length === 0" class="text-gray-400">-</span>
                    </div>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">{{ slot.description }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <slot name="slots" />
        </section>

        <!-- Examples Section -->
        <section id="examples" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <ExamplesIcon class="h-5 w-5" />
            </span>
            Examples
          </h2>
          <slot name="examples" />
        </section>

        <!-- Accessibility Section -->
        <section id="accessibility" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <AccessibilityIcon class="h-5 w-5" />
            </span>
            Accessibility
          </h2>
          
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <div class="flex items-start">
              <InfoIcon class="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h4 class="text-sm font-medium text-blue-900 mb-1">Accessibility Features</h4>
                <ul class="text-sm text-blue-800 space-y-1">
                  <li v-for="feature in accessibilityFeatures" :key="feature">• {{ feature }}</li>
                </ul>
              </div>
            </div>
          </div>
          <slot name="accessibility" />
        </section>

        <!-- Best Practices Section -->
        <section id="best-practices" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              <BestPracticesIcon class="h-5 w-5" />
            </span>
            Best Practices
          </h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Do's -->
            <div class="bg-green-50 border border-green-200 rounded-lg p-4">
              <div class="flex items-center mb-3">
                <CheckIcon class="h-5 w-5 text-green-600 mr-2" />
                <h4 class="text-sm font-medium text-green-900">Do's</h4>
              </div>
              <ul class="text-sm text-green-800 space-y-2">
                <li v-for="practice in bestPractices.dos" :key="practice" class="flex items-start">
                  <span class="text-green-500 mr-2">✓</span>
                  {{ practice }}
                </li>
              </ul>
            </div>

            <!-- Don'ts -->
            <div class="bg-red-50 border border-red-200 rounded-lg p-4">
              <div class="flex items-center mb-3">
                <XIcon class="h-5 w-5 text-red-600 mr-2" />
                <h4 class="text-sm font-medium text-red-900">Don'ts</h4>
              </div>
              <ul class="text-sm text-red-800 space-y-2">
                <li v-for="practice in bestPractices.donts" :key="practice" class="flex items-start">
                  <span class="text-red-500 mr-2">✗</span>
                  {{ practice }}
                </li>
              </ul>
            </div>
          </div>
          <slot name="best-practices" />
        </section>
      </div>
    </main>

    <!-- Right Sidebar - Page Navigation -->
    <aside class="w-64 bg-white border-l border-gray-200 overflow-y-auto fixed right-0 top-0 h-full z-20">
      <div class="p-4 border-b border-gray-200">
        <h3 class="text-sm font-semibold text-gray-900">On this page</h3>
      </div>
      
      <nav class="p-4">
        <ul class="space-y-1">
          <li v-for="section in navigationSections" :key="section.id">
            <a
              :href="`#${section.id}`"
              @click.prevent="scrollToSection(section.id)"
              :class="[
                'group flex items-center px-3 py-2 text-sm rounded-md transition-all duration-200',
                activeSection === section.id
                  ? 'bg-primary-50 text-primary-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              ]"
            >
              <span 
                :class="[
                  'w-1.5 h-1.5 rounded-full mr-3 transition-all duration-200',
                  activeSection === section.id
                    ? 'bg-primary-600 scale-125'
                    : 'bg-gray-400 group-hover:bg-gray-600'
                ]"
              />
              {{ section.title }}
              
              <!-- Show subsections for active section -->
              <div v-if="activeSection === section.id && section.subsections" class="ml-4 mt-1">
                <a
                  v-for="sub in section.subsections"
                  :key="sub.id"
                  :href="`#${sub.id}`"
                  class="block py-1 text-xs text-gray-500 hover:text-gray-700"
                >
                  {{ sub.title }}
                </a>
              </div>
            </a>
          </li>
        </ul>
      </nav>

      <!-- Progress Indicator -->
      <div class="px-4 pb-4">
        <div class="bg-gray-200 rounded-full h-1 overflow-hidden">
          <div 
            class="bg-primary-500 h-full transition-all duration-300"
            :style="`width: ${scrollProgress}%`"
          />
        </div>
        <p class="text-xs text-gray-500 mt-2 text-center">{{ scrollProgress }}% complete</p>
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
  icon?: string
  subsections?: Array<{ id: string; title: string }>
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
    const yOffset = -80 // Offset for fixed header
    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
    activeSection.value = sectionId
    
    // Update URL hash without scrolling
    history.replaceState(null, '', `#${sectionId}`)
  }
}

function updateActiveSection() {
  const sections = navigationSections.map(s => s.id)
  const scrollPosition = window.scrollY + 100

  // Calculate scroll progress
  const windowHeight = window.innerHeight
  const documentHeight = document.documentElement.scrollHeight - windowHeight
  scrollProgress.value = Math.round((window.scrollY / documentHeight) * 100)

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
  navigator.clipboard.writeText(importStatement)
  
  // Show toast notification (you can implement a proper toast system)
  alert('Import statement copied to clipboard!')
}

function viewSource() {
  // Navigate to source code (implement based on your source location)
  console.log('View source for:', props.componentName)
}

function openPlayground() {
  // Open interactive playground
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

// Icons as simple SVG components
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
/* Custom scrollbar for sidebars */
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