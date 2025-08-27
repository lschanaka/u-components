<template>
  <div class="flex min-h-screen bg-gray-50">
    <!-- Sidebar -->
    <aside class="w-64 bg-white border-r border-gray-200 overflow-y-auto fixed left-0 top-0 h-full">
      <div class="p-4 border-b border-gray-200">
        <h2 class="text-lg font-semibold text-gray-900">{{ componentName }}</h2>
        <p class="text-sm text-gray-500">{{ componentDescription }}</p>
      </div>

      <nav class="p-4">
        <ul class="space-y-1">
          <li v-for="section in navigationSections" :key="section.id">
            <button
              @click="scrollToSection(section.id)"
              :class="[
                'w-full text-left px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200',
                activeSection === section.id
                  ? 'bg-primary-100 text-primary-900'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              ]"
            >
              <div class="flex items-center">
                <component :is="section.icon" class="h-4 w-4 mr-3" />
                {{ section.title }}
              </div>
            </button>
          </li>
        </ul>
      </nav>

      <!-- Component Status -->
      <div class="p-4 border-t border-gray-200">
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-gray-500">Status</span>
            <UBadge :color="statusColor" variant="soft" size="sm">{{ status }}</UBadge>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-gray-500">Version</span>
            <span class="text-xs text-gray-600">{{ version }}</span>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 ml-64">
      <div class="max-w-4xl mx-auto px-6 py-8">
        <!-- Component Header -->
        <header class="mb-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">{{ componentName }}</h1>
              <p class="text-lg text-gray-600 mt-2">{{ componentDescription }}</p>
            </div>
            <div class="flex items-center space-x-2">
              <UBadge :color="statusColor" variant="soft">{{ status }}</UBadge>
              <UBadge color="gray" variant="outline">v{{ version }}</UBadge>
            </div>
          </div>
        </header>

        <!-- Quick Installation -->
        <section id="installation" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            <InstallIcon class="h-6 w-6 mr-3" />
            Installation
          </h2>
          <div class="bg-gray-900 rounded-lg p-4">
            <code class="text-green-400 text-sm font-mono">
              import { {{ componentName }} } from '@/components'
            </code>
          </div>
        </section>

        <!-- Usage Section -->
        <section id="usage" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <UsageIcon class="h-6 w-6 mr-3" />
            Usage
          </h2>
          <slot name="usage" />
        </section>

        <!-- Sizes Section -->
        <section id="sizes" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <SizesIcon class="h-6 w-6 mr-3" />
            Sizes
          </h2>
          <slot name="sizes" />
        </section>

        <!-- Variants Section -->
        <section id="variants" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <VariantsIcon class="h-6 w-6 mr-3" />
            Variants
          </h2>
          <slot name="variants" />
        </section>

        <!-- Colors Section -->
        <section id="colors" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <ColorsIcon class="h-6 w-6 mr-3" />
            Colors
          </h2>
          <slot name="colors" />
        </section>

        <!-- States Section -->
        <section id="states" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <StatesIcon class="h-6 w-6 mr-3" />
            States
          </h2>
          <slot name="states" />
        </section>

        <!-- Validation Section -->
        <section id="validation" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <ValidationIcon class="h-6 w-6 mr-3" />
            Validation
          </h2>
          <slot name="validation" />
        </section>

        <!-- API Section -->
        <section id="api" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <ApiIcon class="h-6 w-6 mr-3" />
            API Reference
          </h2>
          
          <!-- Props Table -->
          <div class="mb-8">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Props</h3>
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Default</th>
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
                    <td class="px-4 py-3 text-sm text-gray-600">{{ prop.description }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <slot name="api" />
        </section>

        <!-- Events Section -->
        <section id="events" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <EventsIcon class="h-6 w-6 mr-3" />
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
        <section id="slots" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <SlotsIcon class="h-6 w-6 mr-3" />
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
                    <div class="space-y-1">
                      <UBadge v-for="prop in slot.props" :key="prop" variant="outline" size="sm" color="purple">
                        {{ prop }}
                      </UBadge>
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
        <section id="examples" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <ExamplesIcon class="h-6 w-6 mr-3" />
            Examples
          </h2>
          <slot name="examples" />
        </section>

        <!-- Accessibility Section -->
        <section id="accessibility" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <AccessibilityIcon class="h-6 w-6 mr-3" />
            Accessibility
          </h2>
          
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <div class="flex items-start">
              <InfoIcon class="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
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
        <section id="best-practices" class="mb-12">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <BestPracticesIcon class="h-6 w-6 mr-3" />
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
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import UBadge from '@/components/UBadge.vue'

interface NavigationSection {
  id: string
  title: string
  icon: string
}

interface PropDefinition {
  name: string
  type: string
  default?: string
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
}

const props = withDefaults(defineProps<Props>(), {
  status: 'stable',
  version: '1.0.0',
  props: () => [],
  events: () => [],
  slots: () => [],
  accessibilityFeatures: () => [],
  bestPractices: () => ({ dos: [], donts: [] })
})

const activeSection = ref('usage')

const navigationSections: NavigationSection[] = [
  { id: 'installation', title: 'Installation', icon: 'InstallIcon' },
  { id: 'usage', title: 'Usage', icon: 'UsageIcon' },
  { id: 'sizes', title: 'Sizes', icon: 'SizesIcon' },
  { id: 'variants', title: 'Variants', icon: 'VariantsIcon' },
  { id: 'colors', title: 'Colors', icon: 'ColorsIcon' },
  { id: 'states', title: 'States', icon: 'StatesIcon' },
  { id: 'validation', title: 'Validation', icon: 'ValidationIcon' },
  { id: 'api', title: 'API', icon: 'ApiIcon' },
  { id: 'events', title: 'Events', icon: 'EventsIcon' },
  { id: 'slots', title: 'Slots', icon: 'SlotsIcon' },
  { id: 'examples', title: 'Examples', icon: 'ExamplesIcon' },
  { id: 'accessibility', title: 'Accessibility', icon: 'AccessibilityIcon' },
  { id: 'best-practices', title: 'Best Practices', icon: 'BestPracticesIcon' }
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
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeSection.value = sectionId
  }
}

function updateActiveSection() {
  const sections = navigationSections.map(s => s.id)
  const scrollPosition = window.scrollY + 100

  for (const sectionId of sections) {
    const element = document.getElementById(sectionId)
    if (element) {
      const rect = element.getBoundingClientRect()
      const elementTop = window.scrollY + rect.top
      if (scrollPosition >= elementTop) {
        activeSection.value = sectionId
      }
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', updateActiveSection)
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
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4 4 4 0 004-4V5z"/></svg>`
}

const ColorsIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4 4 4 0 004-4V5z"/></svg>`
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