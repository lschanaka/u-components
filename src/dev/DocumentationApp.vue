<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-gray-900">Vue UI Components</h1>
            <span class="ml-3 px-2 py-1 text-xs font-semibold text-primary-600 bg-primary-100 rounded-full">
              Documentation
            </span>
          </div>
          
          <div class="flex items-center space-x-4">
            <UInput 
              v-model="searchQuery"
              placeholder="Search components..."
              size="sm"
              class="w-64"
              clearable
            >
              <template #prepend>
                <SearchIcon class="h-4 w-4 text-gray-400" />
              </template>
            </UInput>
            
            <UButton variant="outline" size="sm" @click="toggleTheme">
              <ThemeIcon class="h-4 w-4 mr-1" />
              {{ currentMode === 'light' ? 'Light' : currentMode === 'dark' ? 'Dark' : 'Auto' }}
            </UButton>
          </div>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex gap-8">
        <!-- Sidebar Navigation -->
        <aside class="w-80 flex-shrink-0 bg-white border-r border-gray-200">
          <div class="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
            <!-- Search and Filters -->
            <div class="p-4 border-b border-gray-200 bg-gray-50">
              <div class="space-y-3">
                <!-- Search Input -->
                <div class="relative">
                  <UInput 
                    v-model="sidebarSearch"
                    placeholder="Search components..."
                    size="sm"
                    class="pl-8"
                  />
                  <SearchIcon class="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <div v-if="sidebarSearch" class="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <button @click="clearSearch" class="text-gray-400 hover:text-gray-600">
                      <XIcon class="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <!-- Quick Filters -->
                <div class="flex flex-wrap gap-1">
                  <button
                    v-for="filter in quickFilters"
                    :key="filter.key"
                    @click="toggleFilter(filter.key)"
                    :class="[
                      'px-2 py-1 text-xs rounded-full font-medium transition-colors',
                      activeFilters.includes(filter.key)
                        ? 'bg-blue-100 text-blue-700 border border-blue-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    ]"
                  >
                    {{ filter.label }}
                  </button>
                </div>

                <!-- Results Count -->
                <div v-if="sidebarSearch" class="text-xs text-gray-500">
                  {{ filteredResults.length }} result{{ filteredResults.length !== 1 ? 's' : '' }} found
                </div>
              </div>
            </div>

            <!-- Navigation Sections -->
            <nav class="p-4 space-y-1">
              <!-- Main Documentation Sections -->
              <div class="pb-4">
                <button
                  @click="toggleSection('documentation')"
                  class="flex items-center justify-between w-full text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 hover:text-gray-700"
                >
                  <span>📚 Documentation</span>
                  <ChevronIcon :class="{ 'rotate-90': expandedSections.documentation }" class="w-3 h-3 transition-transform" />
                </button>
                <div v-show="expandedSections.documentation" class="space-y-1 ml-4">
                  <button class="nav-link text-left w-full" :class="{ active: activeSection === 'home' }" @click.prevent="setActiveSection('home')">
                    🏠 Home
                  </button>
                  <button class="nav-link text-left w-full" :class="{ active: activeSection === 'simple' }" @click.prevent="setActiveSection('simple')">
                    📋 Simple Docs
                  </button>
                  <button class="nav-link text-left w-full" :class="{ active: activeSection === 'comprehensive' }" @click.prevent="setActiveSection('comprehensive')">
                    📚 Full Documentation
                  </button>
                </div>
              </div>

              <!-- Getting Started -->
              <div class="pb-4">
                <button
                  @click="toggleSection('getting-started')"
                  class="flex items-center justify-between w-full text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 hover:text-gray-700"
                >
                  <span>🚀 Getting Started</span>
                  <ChevronIcon :class="{ 'rotate-90': expandedSections['getting-started'] }" class="w-3 h-3 transition-transform" />
                </button>
                <div v-show="expandedSections['getting-started']" class="space-y-1 ml-4">
                  <button class="nav-link text-left w-full" :class="{ active: activeSection === 'installation' }" @click.prevent="setActiveSection('installation')">
                    📦 Installation
                  </button>
                  <button class="nav-link text-left w-full" :class="{ active: activeSection === 'usage' }" @click.prevent="setActiveSection('usage')">
                    ⚡ Basic Usage
                  </button>
                  <button class="nav-link text-left w-full" :class="{ active: activeSection === 'theming' }" @click.prevent="setActiveSection('theming')">
                    🎨 Theming
                  </button>
                  <button class="nav-link text-left w-full" :class="{ active: activeSection === 'best-practices' }" @click.prevent="setActiveSection('best-practices')">
                    📋 Best Practices
                  </button>
                </div>
              </div>

            <div class="pb-4">
              <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Form Components
              </h2>
              <div class="space-y-1">
                <button v-for="component in filteredFormComponents" :key="component.id" 
                   class="nav-link flex items-center justify-between w-full text-left" 
                   :class="{ active: activeSection === component.id }"
                   @click.prevent="setActiveSection(component.id)">
                  <div class="flex items-center space-x-2">
                    <component v-if="component.icon" :is="component.icon" class="h-4 w-4" />
                    <span>{{ component.name }}</span>
                  </div>
                  <div class="flex items-center space-x-1">
                    <UBadge v-if="component.popular" size="xs" color="primary" variant="soft">Popular</UBadge>
                    <UBadge v-if="component.new" size="xs" color="success" variant="soft">New</UBadge>
                    <UBadge v-if="component.beta" size="xs" color="warning" variant="soft">Beta</UBadge>
                  </div>
                </button>
              </div>
            </div>

            <div class="pb-4">
              <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Advanced Components
              </h2>
              <div class="space-y-1">
                <button v-for="component in filteredAdvancedComponents" :key="component.id" 
                   class="nav-link flex items-center justify-between w-full text-left" 
                   :class="{ active: activeSection === component.id }"
                   @click.prevent="setActiveSection(component.id)">
                  <div class="flex items-center space-x-2">
                    <component v-if="component.icon" :is="component.icon" class="h-4 w-4" />
                    <span>{{ component.name }}</span>
                  </div>
                  <div class="flex items-center space-x-1">
                    <UBadge v-if="component.popular" size="xs" color="primary" variant="soft">Popular</UBadge>
                    <UBadge v-if="component.new" size="xs" color="success" variant="soft">New</UBadge>
                    <UBadge v-if="component.beta" size="xs" color="warning" variant="soft">Beta</UBadge>
                  </div>
                </button>
              </div>
            </div>

            <div class="pb-4">
              <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Layout & Navigation
              </h2>
              <div class="space-y-1">
                <button v-for="component in filteredLayoutComponents" :key="component.id" 
                   class="nav-link flex items-center justify-between w-full text-left" 
                   :class="{ active: activeSection === component.id }"
                   @click.prevent="setActiveSection(component.id)">
                  <div class="flex items-center space-x-2">
                    <component v-if="component.icon" :is="component.icon" class="h-4 w-4" />
                    <span>{{ component.name }}</span>
                  </div>
                  <div class="flex items-center space-x-1">
                    <UBadge v-if="component.popular" size="xs" color="primary" variant="soft">Popular</UBadge>
                    <UBadge v-if="component.new" size="xs" color="success" variant="soft">New</UBadge>
                    <UBadge v-if="component.beta" size="xs" color="warning" variant="soft">Beta</UBadge>
                  </div>
                </button>
              </div>
            </div>

            <div class="pb-4">
              <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Feedback & Display
              </h2>
              <div class="space-y-1">
                <button v-for="component in filteredFeedbackComponents" :key="component.id" 
                   class="nav-link flex items-center justify-between w-full text-left" 
                   :class="{ active: activeSection === component.id }"
                   @click.prevent="setActiveSection(component.id)">
                  <div class="flex items-center space-x-2">
                    <component v-if="component.icon" :is="component.icon" class="h-4 w-4" />
                    <span>{{ component.name }}</span>
                  </div>
                  <div class="flex items-center space-x-1">
                    <UBadge v-if="component.popular" size="xs" color="primary" variant="soft">Popular</UBadge>
                    <UBadge v-if="component.new" size="xs" color="success" variant="soft">New</UBadge>
                    <UBadge v-if="component.beta" size="xs" color="warning" variant="soft">Beta</UBadge>
                  </div>
                </button>
              </div>
            </div>
            </nav>

            <!-- Footer with keyboard shortcuts -->
            <div class="p-4 border-t border-gray-200 bg-gray-50 text-xs text-gray-500">
              <div class="space-y-2">
                <div class="flex items-center justify-between">
                  <span>Keyboard Shortcuts:</span>
                  <button @click="showShortcuts = !showShortcuts" class="text-blue-600 hover:text-blue-700">
                    {{ showShortcuts ? 'Hide' : 'Show' }}
                  </button>
                </div>
                <div v-if="showShortcuts" class="space-y-1 text-xs">
                  <div class="flex justify-between">
                    <span>Search</span>
                    <kbd class="px-1 py-0.5 bg-gray-200 rounded">Ctrl+K</kbd>
                  </div>
                  <div class="flex justify-between">
                    <span>Toggle theme</span>
                    <kbd class="px-1 py-0.5 bg-gray-200 rounded">Ctrl+T</kbd>
                  </div>
                  <div class="flex justify-between">
                    <span>Go home</span>
                    <kbd class="px-1 py-0.5 bg-gray-200 rounded">Ctrl+H</kbd>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <!-- Main Content -->
        <main class="flex-1 min-w-0 mr-64">
          <!-- Breadcrumb Navigation -->
          <nav v-if="activeSection !== 'home'" class="mb-6 px-6 py-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
            <div class="flex items-center space-x-2 text-sm">
              <button @click.prevent="setActiveSection('home')" class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200">
                Home
              </button>
              <ChevronRightIcon class="h-4 w-4 text-gray-400" />
              <span v-if="isComponentSection" class="text-gray-500 dark:text-gray-400">Components</span>
              <ChevronRightIcon v-if="isComponentSection" class="h-4 w-4 text-gray-400" />
              <span class="text-gray-900 dark:text-gray-100 font-medium">{{ currentSectionTitle }}</span>
            </div>
          </nav>
          
          <!-- Home Section -->
          <section v-if="activeSection === 'home'">
            <AppHome />
          </section>

          <!-- Simple Documentation -->
          <section v-if="activeSection === 'simple'">
            <SimpleDocumentation />
          </section>

          <!-- Comprehensive Documentation -->
          <section v-if="activeSection === 'comprehensive'">
            <VuetifyDocumentation />
          </section>

          <!-- Installation Section -->
          <section v-if="activeSection === 'installation'" class="prose max-w-none">
            <h1>Installation</h1>
            
            <h2>Install via NPM</h2>
            <CodeBlock language="bash" :code="installCode" />
            
            <h2>Vue Plugin Installation</h2>
            <CodeBlock language="javascript" :code="pluginCode" />
            
            <h2>Individual Component Import</h2>
            <CodeBlock language="javascript" :code="individualImportCode" />
          </section>

          <!-- Usage Section -->
          <section v-if="activeSection === 'usage'" class="prose max-w-none">
            <h1>Basic Usage</h1>
            
            <h2>Quick Start</h2>
            <p>Here's a simple example to get you started:</p>
            <ComponentExample 
              title="Basic Form"
              :code="basicUsageCode"
            >
              <div class="space-y-4">
                <UInput v-model="exampleInput" label="Name" placeholder="Enter your name" />
                <UButton color="primary">Submit</UButton>
              </div>
            </ComponentExample>
          </section>

          <!-- Theming Section -->
          <section v-if="activeSection === 'theming'" class="prose max-w-none">
            <h1>Theming System</h1>
            
            <p class="lead">
              Customize the look and feel of your components with our comprehensive theming system.
              Switch between light, dark, and auto modes, or create custom themes to match your brand.
            </p>
            
            <ThemeSettings />
          </section>

          <!-- Best Practices Section -->
          <section v-if="activeSection === 'best-practices'">
            <BestPracticesGuide />
          </section>

          <!-- Individual Component Examples -->
          <!-- Button Documentation -->
          <section v-show="activeSection === 'button'">
            <ButtonDocumentation />
          </section>

          <!-- Input Documentation -->
          <section v-show="activeSection === 'input'">
            <InputDocumentation />
          </section>

          <!-- Modal Documentation -->
          <section v-show="activeSection === 'modal'">
            <ModalDocumentation />
          </section>

          <!-- Card Examples -->
          <section v-show="activeSection === 'card'">
            <CardExamples />
          </section>

          <!-- Autocomplete Examples -->
          <section v-show="activeSection === 'autocomplete'">
            <AutocompleteExamples />
          </section>

          <!-- Alert Documentation -->
          <section v-show="activeSection === 'alert'">
            <AlertDocumentation />
          </section>

          <!-- Slider Documentation -->
          <section v-show="activeSection === 'slider'">
            <SliderDocumentation />
          </section>

          <!-- Generic Component Documentation (fallback for components without dedicated examples) -->
          <section v-for="component in componentsWithoutDedicatedExamples" 
            :key="component.id"
            v-show="activeSection === component.id"
            class="prose max-w-none"
          >
            <ComponentDocumentation 
              :component="component"
              @navigate-to-section="navigateToSection"
            />
          </section>
        </main>

        <!-- Right Sidebar - Component Navigation -->
        <aside v-if="isComponentSection" class="w-64 bg-white border-l border-gray-200 overflow-y-auto fixed right-0 top-0 h-full z-20">
          <div class="p-4 border-b border-gray-200">
            <h3 class="text-sm font-semibold text-gray-900">On this page</h3>
          </div>
          
          <nav class="p-4">
            <ul class="space-y-1">
              <li v-for="section in currentComponentSections" :key="section.id">
                <a
                  :href="`#${section.id}`"
                  @click.prevent="scrollToSection(section.id)"
                  :class="[
                    'group flex items-center px-3 py-2 text-sm rounded-md transition-all duration-200',
                    currentActiveSection === section.id
                      ? 'bg-primary-50 text-primary-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  ]"
                >
                  <span 
                    :class="[
                      'w-1.5 h-1.5 rounded-full mr-3 transition-all duration-200',
                      currentActiveSection === section.id
                        ? 'bg-primary-600 scale-125'
                        : 'bg-gray-400 group-hover:bg-gray-600'
                    ]"
                  />
                  {{ section.title }}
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
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { UInput, UButton, UBadge } from '@/index'
import { useTheme } from '@/composables/useTheme'
import AppHome from './App.vue'
import SimpleDocumentation from './SimpleDocumentation.vue'
import VuetifyDocumentation from './components/VuetifyDocumentation.vue'
import ComponentExample from './components/ComponentExample.vue'
import CodeBlock from './components/CodeBlock.vue'
import ThemeSettings from './components/ThemeSettings.vue'
import BestPracticesGuide from './components/BestPracticesGuide.vue'
import ComponentDocumentation from './components/ComponentDocumentation.vue'
import ButtonDocumentation from './components/docs/ButtonDocumentation.vue'
import InputDocumentation from './components/docs/InputDocumentation.vue'
import ModalDocumentation from './components/docs/ModalDocumentation.vue'
import CardExamples from './examples/CardExamples.vue'
import AutocompleteExamples from './examples/AutocompleteExamples.vue'
import AlertDocumentation from './examples/AlertDocumentation.vue'
import SliderDocumentation from './examples/SliderDocumentation.vue'

// Theme System
const {
  currentMode,
  isDark,
  currentTheme,
  toggleMode,
  initialize: initializeTheme
} = useTheme()

const route = useRoute()
const router = useRouter()

// State
const searchQuery = ref('')
const sidebarSearch = ref('')
const activeSection = ref('home')
const exampleInput = ref('')
const showShortcuts = ref(false)
const activeFilters = ref([])
const currentActiveSection = ref('installation')
const scrollProgress = ref(0)

// Sidebar state
const expandedSections = ref({
  documentation: true,
  'getting-started': true,
  'form-components': true,
  'advanced-components': false,
  'layout-components': false,
  'feedback-components': false
})

// Icons (defined first to avoid reference errors)
const SearchIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>`
}

const XIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>`
}

const ChevronIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>`
}

// Component icons
const ButtonIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2z" /></svg>`
}

const InputIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>`
}

const TextareaIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`
}

const SelectIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4" /></svg>`
}

const AutocompleteIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>`
}

const ComboboxIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>`
}

const CheckboxIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
}

const RadioIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>`
}

const SwitchIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>`
}

const SliderIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>`
}

const RatingIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>`
}

const ColorPickerIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3V1m0 18v2m8-10a4 4 0 00-4-4H9m0 0V3m0 4a4 4 0 004 4h2m-6 0a4 4 0 004 4v2" /></svg>`
}

const FileIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>`
}

const ModalIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>`
}

const TooltipIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
}

const DropdownIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>`
}

const TabsIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>`
}

const AccordionIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4a1 1 0 011-1h4M4 16v4a1 1 0 001 1h4m8-16h4a1 1 0 011 1v4m-4 12h4a1 1 0 001-1v-4" /></svg>`
}

const CardIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>`
}

const DividerIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" /></svg>`
}

const BreadcrumbIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>`
}

const PaginationIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>`
}

const AlertIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>`
}

const BadgeIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>`
}

const ChipIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>`
}

const AvatarIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>`
}

const ProgressIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>`
}

const SpinnerIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>`
}

const ThemeIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3V1m0 18v2m8-10a4 4 0 00-4-4H9m0 0V3m0 4a4 4 0 004 4h2m-6 0a4 4 0 004 4v2" /></svg>`
}

const ChevronRightIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>`
}

// Component Categories with enhanced data
const formComponents = [
  { id: 'button', name: 'Button', icon: ButtonIcon, popular: true, tags: ['interaction', 'action'] },
  { id: 'input', name: 'Input', icon: InputIcon, popular: true, tags: ['form', 'text'] },
  { id: 'textarea', name: 'Textarea', icon: TextareaIcon, tags: ['form', 'text', 'multiline'] },
  { id: 'select', name: 'Select', icon: SelectIcon, popular: true, tags: ['form', 'dropdown'] },
  { id: 'autocomplete', name: 'Autocomplete', icon: AutocompleteIcon, new: true, tags: ['form', 'search', 'filter'] },
  { id: 'combobox', name: 'Combobox', icon: ComboboxIcon, new: true, tags: ['form', 'search', 'create'] },
  { id: 'checkbox', name: 'Checkbox', icon: CheckboxIcon, popular: true, tags: ['form', 'selection'] },
  { id: 'radio', name: 'Radio', icon: RadioIcon, tags: ['form', 'selection'] },
  { id: 'toggle', name: 'Toggle', icon: SwitchIcon, tags: ['form', 'toggle'] },
  { id: 'slider', name: 'Slider', icon: SliderIcon, tags: ['form', 'range'] },
  { id: 'rating', name: 'Rating', icon: RatingIcon, new: true, tags: ['feedback', 'stars'] },
  { id: 'color-picker', name: 'Color Picker', icon: ColorPickerIcon, beta: true, tags: ['form', 'color'] },
  { id: 'file-input', name: 'File Input', icon: FileIcon, tags: ['form', 'upload'] }
]

const advancedComponents = [
  { id: 'modal', name: 'Modal', icon: ModalIcon, popular: true, tags: ['overlay', 'dialog'] },
  { id: 'tooltip', name: 'Tooltip', icon: TooltipIcon, popular: true, tags: ['overlay', 'hint'] },
  { id: 'dropdown', name: 'Dropdown', icon: DropdownIcon, popular: true, tags: ['menu', 'overlay'] },
  { id: 'tabs', name: 'Tabs', icon: TabsIcon, popular: true, tags: ['navigation', 'content'] },
  { id: 'accordion', name: 'Accordion', icon: AccordionIcon, tags: ['collapsible', 'content'] }
]

const layoutComponents = [
  { id: 'card', name: 'Card', icon: CardIcon, popular: true, tags: ['container', 'content'] },
  { id: 'divider', name: 'Divider', icon: DividerIcon, tags: ['separator', 'layout'] },
  { id: 'breadcrumb', name: 'Breadcrumb', icon: BreadcrumbIcon, tags: ['navigation', 'path'] },
  { id: 'pagination', name: 'Pagination', icon: PaginationIcon, tags: ['navigation', 'pages'] }
]

const feedbackComponents = [
  { id: 'alert', name: 'Alert', icon: AlertIcon, popular: true, tags: ['message', 'status'] },
  { id: 'badge', name: 'Badge', icon: BadgeIcon, popular: true, tags: ['indicator', 'count'] },
  { id: 'chip', name: 'Chip', icon: ChipIcon, tags: ['tag', 'removable'] },
  { id: 'avatar', name: 'Avatar', icon: AvatarIcon, popular: true, tags: ['user', 'image'] },
  { id: 'progress', name: 'Progress', icon: ProgressIcon, tags: ['loading', 'status'] },
  { id: 'spinner', name: 'Spinner', icon: SpinnerIcon, tags: ['loading', 'wait'] }
]

// Quick filters
const quickFilters = [
  { key: 'new', label: 'New' },
  { key: 'popular', label: 'Popular' },
  { key: 'form', label: 'Form' },
  { key: 'layout', label: 'Layout' },
  { key: 'feedback', label: 'Feedback' }
]

const allComponents = computed(() => [
  ...formComponents,
  ...advancedComponents,
  ...layoutComponents,
  ...feedbackComponents
])

// Components that have dedicated documentation pages
const dedicatedExampleComponents = ['button', 'input', 'modal', 'card', 'autocompletes', 'alert', 'slider']

// Components without dedicated example pages (fallback to generic documentation)
const componentsWithoutDedicatedExamples = computed(() => 
  allComponents.value.filter(component => !dedicatedExampleComponents.includes(component.id))
)

// Filtering logic
const filteredFormComponents = computed(() => {
  return filterComponents(formComponents)
})

const filteredAdvancedComponents = computed(() => {
  return filterComponents(advancedComponents)
})

const filteredLayoutComponents = computed(() => {
  return filterComponents(layoutComponents)
})

const filteredFeedbackComponents = computed(() => {
  return filterComponents(feedbackComponents)
})

// Navigation helpers
const isComponentSection = computed(() => 
  allComponents.value.some(c => c.id === activeSection.value)
)

const currentSectionTitle = computed(() => {
  if (isComponentSection.value) {
    const component = allComponents.value.find(c => c.id === activeSection.value)
    return component?.name || activeSection.value
  }
  
  const sectionTitles: Record<string, string> = {
    installation: 'Installation',
    usage: 'Basic Usage',
    theming: 'Theming',
    'best-practices': 'Best Practices',
    simple: 'Simple Documentation',
    comprehensive: 'Full Documentation'
  }
  
  return sectionTitles[activeSection.value] || activeSection.value
})

const filteredResults = computed(() => {
  return filterComponents(allComponents.value)
})

// Component documentation sections for right sidebar
const currentComponentSections = computed(() => {
  if (!isComponentSection.value) return []
  
  // Define sections based on component type
  const componentSections = {
    alert: [
      { id: 'overview', title: 'Overview' },
      { id: 'installation', title: 'Installation' },
      { id: 'usage', title: 'Usage' },
      { id: 'types', title: 'Types' },
      { id: 'variants', title: 'Variants' },
      { id: 'sizes', title: 'Sizes' },
      { id: 'dismissible', title: 'Dismissible' },
      { id: 'api', title: 'API Reference' },
      { id: 'events', title: 'Events' },
      { id: 'slots', title: 'Slots' },
      { id: 'examples', title: 'Examples' },
      { id: 'accessibility', title: 'Accessibility' },
      { id: 'best-practices', title: 'Best Practices' }
    ],
    slider: [
      { id: 'overview', title: 'Overview' },
      { id: 'installation', title: 'Installation' },
      { id: 'usage', title: 'Basic Usage' },
      { id: 'range', title: 'Range Slider' },
      { id: 'sizes', title: 'Sizes' },
      { id: 'colors', title: 'Colors' },
      { id: 'ticks', title: 'Ticks & Labels' },
      { id: 'validation', title: 'Validation' },
      { id: 'api', title: 'API Reference' },
      { id: 'events', title: 'Events' },
      { id: 'examples', title: 'Examples' },
      { id: 'accessibility', title: 'Accessibility' },
      { id: 'best-practices', title: 'Best Practices' }
    ],
    default: [
      { id: 'installation', title: 'Installation' },
      { id: 'basic-usage', title: 'Basic Usage' },
      { id: 'variants', title: 'Variants' },
      { id: 'sizes', title: 'Sizes' },
      { id: 'colors', title: 'Colors' },
      { id: 'states', title: 'States' },
      { id: 'validation', title: 'Validation' },
      { id: 'props', title: 'Props' },
      { id: 'events', title: 'Events' },
      { id: 'slots', title: 'Slots' },
      { id: 'examples', title: 'Examples' },
      { id: 'accessibility', title: 'Accessibility' },
      { id: 'best-practices', title: 'Best Practices' }
    ]
  }
  
  // Return component-specific sections or default sections
  return componentSections[activeSection.value] || componentSections.default
})

function filterComponents(components) {
  let filtered = components
  
  // Search filter
  if (sidebarSearch.value) {
    const searchTerm = sidebarSearch.value.toLowerCase()
    filtered = filtered.filter(component =>
      component.name.toLowerCase().includes(searchTerm) ||
      component.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
    )
  }
  
  // Quick filters
  if (activeFilters.value.length > 0) {
    filtered = filtered.filter(component => {
      return activeFilters.value.some(filter => {
        if (filter === 'new') return component.new
        if (filter === 'popular') return component.popular
        if (filter === 'form') return component.tags?.includes('form')
        if (filter === 'layout') return component.tags?.includes('container') || component.tags?.includes('layout')
        if (filter === 'feedback') return component.tags?.includes('feedback') || component.tags?.includes('message')
        return false
      })
    })
  }
  
  return filtered
}

// Code Examples
const installCode = `npm install @your-org/vue-ui-components
# or
yarn add @your-org/vue-ui-components`

const pluginCode = `import { createApp } from 'vue'
import App from './App.vue'
import VueUIComponents from '@your-org/vue-ui-components'
import '@your-org/vue-ui-components/dist/style.css'

const app = createApp(App)
app.use(VueUIComponents)
app.mount('#app')`

const individualImportCode = `import { UButton, UInput, UCard } from '@your-org/vue-ui-components'
import '@your-org/vue-ui-components/dist/style.css'`

const basicUsageCode = `<template>
  <div class="space-y-4">
    <UInput v-model="name" label="Name" placeholder="Enter your name" />
    <UButton color="primary">Submit</UButton>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { UInput, UButton } from '@your-org/vue-ui-components'

const name = ref('')
<\/script>`


// Methods
function setActiveSection(section: string, subsection?: string) {
  // Check if it's a component section that should navigate to a route
  const isComponent = allComponents.value.some(c => c.id === section)
  
  if (isComponent) {
    // Navigate to component route
    const targetRoute = `/components/${section}${subsection ? `#${subsection}` : ''}`
    router.push(targetRoute)
  } else {
    // Handle non-component sections (home, installation, etc.)
    const routeMap: Record<string, string> = {
      'home': '/',
      'simple': '/simple',
      'comprehensive': '/comprehensive',
      'installation': '/installation',
      'usage': '/usage',
      'theming': '/theming',
      'best-practices': '/best-practices'
    }
    
    const targetRoute = routeMap[section] || '/'
    router.push(targetRoute)
  }
  
  // Auto-expand relevant sidebar sections
  if (formComponents.some(c => c.id === section)) {
    expandedSections.value['form-components'] = true
  } else if (advancedComponents.some(c => c.id === section)) {
    expandedSections.value['advanced-components'] = true
  } else if (layoutComponents.some(c => c.id === section)) {
    expandedSections.value['layout-components'] = true
  } else if (feedbackComponents.some(c => c.id === section)) {
    expandedSections.value['feedback-components'] = true
  }
}

// Navigate to specific section within a component
function navigateToSection(componentId: string, sectionId?: string) {
  setActiveSection(componentId)
  
  if (sectionId) {
    // Wait for component to render, then scroll to section
    nextTick(() => {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
  }
}

function toggleTheme() {
  toggleMode()
}


function toggleSection(section: string) {
  expandedSections.value[section] = !expandedSections.value[section]
}

function toggleFilter(filterKey: string) {
  const index = activeFilters.value.indexOf(filterKey)
  if (index > -1) {
    activeFilters.value.splice(index, 1)
  } else {
    activeFilters.value.push(filterKey)
  }
}

function clearSearch() {
  sidebarSearch.value = ''
}

// Right sidebar scroll functions
function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId)
  if (element) {
    const yOffset = -80
    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
    currentActiveSection.value = sectionId
    
    history.replaceState(null, '', `#${sectionId}`)
  }
}

function updateActiveSection() {
  if (!isComponentSection.value) return
  
  const sections = currentComponentSections.value.map(s => s.id)
  const scrollPosition = window.scrollY + 100

  const windowHeight = window.innerHeight
  const documentHeight = document.documentElement.scrollHeight - windowHeight
  scrollProgress.value = Math.round((window.scrollY / documentHeight) * 100)

  for (let i = sections.length - 1; i >= 0; i--) {
    const sectionId = sections[i]
    const element = document.getElementById(sectionId)
    if (element) {
      const rect = element.getBoundingClientRect()
      const elementTop = window.scrollY + rect.top
      if (scrollPosition >= elementTop) {
        currentActiveSection.value = sectionId
        break
      }
    }
  }
}

// Keyboard shortcuts
function handleKeyboardShortcuts(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey) {
    switch (event.key) {
      case 'k':
        event.preventDefault()
        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement
        searchInput?.focus()
        break
      case 't':
        event.preventDefault()
        toggleTheme()
        break
      case 'h':
        event.preventDefault()
        setActiveSection('home')
        break
    }
  }
}

// Watch for route changes to update active section
watch(
  () => route.path,
  (newPath) => {
    updateActiveSectionFromRoute(newPath)
  },
  { immediate: true }
)

// Helper function to update active section based on route
function updateActiveSectionFromRoute(path: string) {
  if (path.startsWith('/components/')) {
    const componentPath = path.replace('/components/', '')
    const componentId = componentPath.split('/')[0]
    if (componentId && allComponents.value.some(c => c.id === componentId)) {
      activeSection.value = componentId
    }
  } else {
    // Handle non-component routes
    const sectionMap: Record<string, string> = {
      '/': 'home',
      '/simple': 'simple',
      '/comprehensive': 'comprehensive',
      '/installation': 'installation',
      '/usage': 'usage',
      '/theming': 'theming',
      '/best-practices': 'best-practices'
    }
    
    activeSection.value = sectionMap[path] || 'home'
  }
}

// Lifecycle hooks

onMounted(() => {
  initializeTheme()
  document.addEventListener('keydown', handleKeyboardShortcuts)
  window.addEventListener('scroll', updateActiveSection)
  
  // Handle hash navigation on load
  const hash = window.location.hash
  if (hash) {
    const sectionId = hash.substring(1)
    setTimeout(() => scrollToSection(sectionId), 100)
  }
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyboardShortcuts)
  window.removeEventListener('scroll', updateActiveSection)
})

</script>

<style scoped>
.nav-link {
  @apply block px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200;
}

.nav-link.active {
  @apply text-primary-600 bg-primary-50;
}

.prose {
  @apply text-gray-700;
}

.prose h1 {
  @apply text-3xl font-bold text-gray-900 mb-6;
}

.prose h2 {
  @apply text-2xl font-semibold text-gray-900 mt-8 mb-4;
}

.prose h3 {
  @apply text-xl font-semibold text-gray-900 mt-6 mb-3;
}

.prose p {
  @apply mb-4 leading-relaxed;
}
</style>