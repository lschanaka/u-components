<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0.6))] -z-10"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div class="text-center">
          <!-- Logo/Brand -->
          <div class="flex items-center justify-center mb-8">
            <div class="relative">
              <div class="w-20 h-20 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <span class="text-3xl font-bold text-white">U</span>
              </div>
              <div class="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
              </div>
            </div>
          </div>
          
          <!-- Title & Subtitle -->
          <h1 class="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
            <span class="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              U Vue UI
            </span>
            <br>
            <span class="text-gray-800">Components</span>
          </h1>
          
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Modern, accessible Vue 3 UI components built with 
            <span class="font-semibold text-blue-600">Tailwind CSS</span> and 
            <span class="font-semibold text-indigo-600">TypeScript</span>. 
            Inspired by Vuetify's design philosophy with enhanced developer experience.
          </p>
          
          <!-- Stats -->
          <div class="flex flex-wrap items-center justify-center gap-8 mb-8 text-sm text-gray-500">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <span>20+ Components</span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
              </svg>
              <span>TypeScript Ready</span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"/>
              </svg>
              <span>Fully Accessible</span>
            </div>
          </div>
          
          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
            <UButton 
              color="primary" 
              size="lg"
              @click="openDocumentation"
              class="font-semibold px-8 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
              View Documentation
            </UButton>
            <UButton 
              color="primary" 
              size="lg"
              @click="openComponents"
              class="font-semibold px-8 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
              View Components
            </UButton>
            <UButton 
              variant="outline" 
              color="gray"
              size="lg"
              @click="scrollToExamples"
              class="font-medium"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
              Explore Examples
            </UButton>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Grid -->
    <section class="py-16 bg-white/60 backdrop-blur-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">Why Choose U Vue UI?</h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Built with modern development practices and designed for scalability
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center group">
            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Lightning Fast</h3>
            <p class="text-gray-600">Optimized for performance with tree-shaking and minimal bundle size</p>
          </div>
          
          <div class="text-center group">
            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Type Safe</h3>
            <p class="text-gray-600">Full TypeScript support with comprehensive type definitions</p>
          </div>
          
          <div class="text-center group">
            <div class="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3V1m0 18v2m8-10a4 4 0 00-4-4H9m0 0V3m0 4a4 4 0 004 4h2m-6 0a4 4 0 004 4v2"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Customizable</h3>
            <p class="text-gray-600">Easy theming and customization with Tailwind CSS classes</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Examples Section -->
    <section id="examples" class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">Component Showcase</h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our comprehensive component library with live examples
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Buttons Section -->
          <div class="group">
            <UCard class="h-full hover:shadow-lg transition-all duration-200 border-0 bg-white/70 backdrop-blur-sm">
              <template #header>
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-xl font-semibold text-gray-900">Buttons</h3>
                    <p class="text-sm text-gray-500">Interactive button components</p>
                  </div>
                </div>
              </template>
              
              <div class="space-y-6">
                <!-- Variants -->
                <div>
                  <h4 class="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Variants</h4>
                  <div class="flex flex-wrap gap-2">
                    <UButton variant="solid" size="sm">Solid</UButton>
                    <UButton variant="outline" size="sm">Outline</UButton>
                    <UButton variant="ghost" size="sm">Ghost</UButton>
                  </div>
                </div>

                <!-- Colors -->
                <div>
                  <h4 class="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Colors</h4>
                  <div class="flex flex-wrap gap-2">
                    <UButton color="primary" size="sm">Primary</UButton>
                    <UButton color="success" size="sm">Success</UButton>
                    <UButton color="warning" size="sm">Warning</UButton>
                    <UButton color="error" size="sm">Error</UButton>
                  </div>
                </div>

                <!-- States -->
                <div>
                  <h4 class="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">States</h4>
                  <div class="flex flex-wrap gap-2">
                    <UButton size="sm">Normal</UButton>
                    <UButton disabled size="sm">Disabled</UButton>
                    <UButton loading size="sm">Loading</UButton>
                  </div>
                </div>
              </div>
            </UCard>
          </div>

          <!-- Inputs Section -->
          <div class="group">
            <UCard class="h-full hover:shadow-lg transition-all duration-200 border-0 bg-white/70 backdrop-blur-sm">
              <template #header>
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-xl font-semibold text-gray-900">Form Inputs</h3>
                    <p class="text-sm text-gray-500">Text input components</p>
                  </div>
                </div>
              </template>
              
              <div class="space-y-4 max-w-xs">
                <div>
                  <UInput
                    v-model="inputValue"
                    placeholder="Basic input..."
                    size="sm"
                  />
                </div>

                <div>
                  <UInput
                    v-model="emailValue"
                    type="email"
                    placeholder="Email input..."
                    size="sm"
                  />
                </div>

                <div>
                  <UInput
                    v-model="clearableValue"
                    placeholder="Clearable input..."
                    clearable
                    size="sm"
                  />
                </div>

                <div>
                  <UInput
                    v-model="errorValue"
                    placeholder="Input with error..."
                    error="This field is required"
                    size="sm"
                  />
                </div>
              </div>
            </UCard>
          </div>
        </div>

        <!-- Second Row -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <!-- Badges Section -->
          <div class="group">
            <UCard class="h-full hover:shadow-lg transition-all duration-200 border-0 bg-white/70 backdrop-blur-sm">
              <template #header>
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-xl font-semibold text-gray-900">Badges</h3>
                    <p class="text-sm text-gray-500">Status and notification badges</p>
                  </div>
                </div>
              </template>
              
              <div class="space-y-6">
                <div>
                  <h4 class="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Basic</h4>
                  <div class="flex flex-wrap gap-2">
                    <UBadge>Default</UBadge>
                    <UBadge color="success">Success</UBadge>
                    <UBadge color="warning">Warning</UBadge>
                    <UBadge color="error">Error</UBadge>
                  </div>
                </div>

                <div>
                  <h4 class="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Variants</h4>
                  <div class="flex flex-wrap gap-2">
                    <UBadge pill>Pill</UBadge>
                    <UBadge pill color="success">Success</UBadge>
                    <UBadge variant="outline" color="warning">Outline</UBadge>
                  </div>
                </div>

                <div>
                  <h4 class="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Status Dots</h4>
                  <div class="space-y-2">
                    <div class="flex items-center gap-2">
                      <UBadge dot color="success" />
                      <span class="text-sm text-gray-600">Online</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <UBadge dot color="error" />
                      <span class="text-sm text-gray-600">Offline</span>
                    </div>
                  </div>
                </div>
              </div>
            </UCard>
          </div>

          <!-- Avatars Section -->
          <div class="group">
            <UCard class="h-full hover:shadow-lg transition-all duration-200 border-0 bg-white/70 backdrop-blur-sm">
              <template #header>
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-xl font-semibold text-gray-900">Avatars</h3>
                    <p class="text-sm text-gray-500">User profile avatars</p>
                  </div>
                </div>
              </template>
              
              <div class="space-y-6">
                <div>
                  <h4 class="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Sizes</h4>
                  <div class="flex flex-wrap items-center gap-3">
                    <UAvatar size="xs" text="XS" />
                    <UAvatar size="sm" text="SM" />
                    <UAvatar size="md" text="MD" />
                    <UAvatar size="lg" text="LG" />
                  </div>
                </div>

                <div>
                  <h4 class="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Styles</h4>
                  <div class="flex flex-wrap items-center gap-3">
                    <UAvatar text="John Doe" />
                    <UAvatar square text="VU" />
                    <UAvatar />
                  </div>
                </div>

                <div>
                  <h4 class="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Examples</h4>
                  <div class="flex flex-wrap items-center gap-2">
                    <UAvatar text="Alice Brown" size="sm" />
                    <UAvatar text="Bob Smith" size="sm" />
                    <UAvatar text="Carol White" size="sm" />
                  </div>
                </div>
              </div>
            </UCard>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action Section -->
    <section class="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="text-white">
          <h2 class="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p class="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Explore our complete documentation with detailed examples, API references, and best practices
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
            <UButton 
              color="white" 
              size="lg"
              @click="openDocumentation"
              class="font-semibold px-8"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
              Browse Documentation
            </UButton>
            <UButton 
              variant="outline" 
              color="white"
              size="lg"
              @click="scrollToTop"
              class="font-medium border-white/30 hover:bg-white/10"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
              </svg>
              Back to Top
            </UButton>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import UButton from '@/components/UButton.vue'
import UCard from '@/components/UCard.vue'
import UInput from '@/components/UInput.vue'
import UBadge from '@/components/UBadge.vue'
import UAvatar from '@/components/UAvatar.vue'

// Form values
const inputValue = ref('')
const emailValue = ref('')
const clearableValue = ref('')
const errorValue = ref('')

// Navigation methods
function openDocumentation() {
  // Emit event to parent to navigate to comprehensive documentation
  window.location.hash = '#comprehensive-docs'
  // For direct navigation within single page app
  document.dispatchEvent(new CustomEvent('navigate-to-docs'))
}

// Navigation methods
function openComponents() {
  // Emit event to parent to navigate to comprehensive components
  window.location.href = '/components/input#basic-usage'
  // For direct navigation within single page app
  document.dispatchEvent(new CustomEvent('navigate-to-docs'))
}

function scrollToExamples() {
  // Scroll to the examples section
  const examplesSection = document.getElementById('examples')
  if (examplesSection) {
    examplesSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>