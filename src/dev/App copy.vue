<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          U Vue UI Components
        </h1>
        <p class="text-lg text-gray-600 mb-4">
          Modern Vue 3 UI components with Tailwind CSS and Vuetify-inspired design
        </p>
        
        <!-- Documentation Link -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <UButton 
            color="primary" 
            size="lg"
            @click="openDocumentation"
            class="font-semibold"
          >
            📚 View Full Documentation
          </UButton>
          <UButton 
            variant="outline" 
            color="primary"
            @click="scrollToExamples"
          >
            Quick Examples Below
          </UButton>
        </div>
      </div>

      <!-- Documentation Preview Card -->
      <div class="mb-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
        <UCard class="bg-transparent border-0">
          <div class="text-center py-6">
            <div class="flex items-center justify-center mb-4">
              <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">Comprehensive Documentation</h2>
            <p class="text-gray-600 mb-4 max-w-2xl mx-auto">
              Explore our complete documentation with interactive examples, API references, best practices, and Vuetify-inspired design patterns. 
              Features detailed guides for Autocomplete, Combobox, Expansion Panels, and more.
            </p>
            <div class="flex flex-wrap justify-center gap-2 mb-4">
              <UBadge color="primary" variant="soft">Interactive Examples</UBadge>
              <UBadge color="success" variant="soft">API Reference</UBadge>
              <UBadge color="warning" variant="soft">Best Practices</UBadge>
              <UBadge color="error" variant="soft">Accessibility</UBadge>
            </div>
            <UButton 
              color="primary" 
              variant="outline"
              @click="openDocumentation"
            >
              Open Documentation →
            </UButton>
          </div>
        </UCard>
      </div>

      <!-- Buttons Section -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Buttons</h2>
        <UCard>
          <div class="space-y-6">
            <!-- Variants -->
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Variants</h3>
              <div class="flex flex-wrap gap-3">
                <UButton variant="solid">Solid</UButton>
                <UButton variant="outline">Outline</UButton>
                <UButton variant="ghost">Ghost</UButton>
                <UButton variant="soft">Soft</UButton>
              </div>
            </div>

            <!-- Colors -->
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Colors</h3>
              <div class="flex flex-wrap gap-3">
                <UButton color="primary">Primary</UButton>
                <UButton color="success">Success</UButton>
                <UButton color="warning">Warning</UButton>
                <UButton color="error">Error</UButton>
                <UButton color="gray">Gray</UButton>
              </div>
            </div>

            <!-- Sizes -->
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Sizes</h3>
              <div class="flex flex-wrap items-center gap-3">
                <UButton size="xs">Extra Small</UButton>
                <UButton size="sm">Small</UButton>
                <UButton size="md">Medium</UButton>
                <UButton size="lg">Large</UButton>
                <UButton size="xl">Extra Large</UButton>
              </div>
            </div>

            <!-- States -->
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">States</h3>
              <div class="flex flex-wrap gap-3">
                <UButton>Normal</UButton>
                <UButton disabled>Disabled</UButton>
                <UButton loading>Loading</UButton>
              </div>
            </div>

            <!-- Special -->
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Special</h3>
              <div class="flex flex-wrap gap-3">
                <UButton block>Block Button</UButton>
              </div>
              <div class="flex flex-wrap gap-3 mt-3">
                <UButton pill>Pill Button</UButton>
                <UButton icon square>
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                </UButton>
              </div>
            </div>
          </div>
        </UCard>
      </section>

      <!-- Cards Section -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Cards</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <UCard elevated>
            <template #header>
              <h3 class="text-lg font-semibold">Elevated Card</h3>
            </template>
            <p class="text-gray-600">
              This is an elevated card with a header and footer.
            </p>
            <template #footer>
              <div class="flex justify-end">
                <UButton size="sm">Action</UButton>
              </div>
            </template>
          </UCard>

          <UCard outlined>
            <template #header>
              <h3 class="text-lg font-semibold">Outlined Card</h3>
            </template>
            <p class="text-gray-600">
              This is an outlined card with border styling.
            </p>
          </UCard>

          <UCard flat>
            <h3 class="text-lg font-semibold mb-2">Flat Card</h3>
            <p class="text-gray-600">
              This is a flat card with no elevation or border.
            </p>
          </UCard>
        </div>
      </section>

      <!-- Inputs Section -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Inputs</h2>
        <UCard>
          <div class="space-y-6 max-w-md">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Basic Input
              </label>
              <UInput
                v-model="inputValue"
                placeholder="Enter some text..."
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Input with Icon
              </label>
              <UInput
                v-model="emailValue"
                type="email"
                placeholder="Enter your email..."
                icon="@"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Clearable Input
              </label>
              <UInput
                v-model="clearableValue"
                placeholder="Type something to see clear button..."
                clearable
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Input with Error
              </label>
              <UInput
                v-model="errorValue"
                placeholder="This has an error..."
                error="This field is required"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Input with Hint
              </label>
              <UInput
                v-model="hintValue"
                placeholder="Password..."
                type="password"
                hint="Must be at least 8 characters"
              />
            </div>
          </div>
        </UCard>
      </section>

      <!-- Badges Section -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Badges</h2>
        <UCard>
          <div class="space-y-6">
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Basic Badges</h3>
              <div class="flex flex-wrap gap-3">
                <UBadge>Default</UBadge>
                <UBadge color="success">Success</UBadge>
                <UBadge color="warning">Warning</UBadge>
                <UBadge color="error">Error</UBadge>
              </div>
            </div>

            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Pill Badges</h3>
              <div class="flex flex-wrap gap-3">
                <UBadge pill>Pill</UBadge>
                <UBadge pill color="success">Success</UBadge>
                <UBadge pill variant="outline" color="warning">Warning</UBadge>
              </div>
            </div>

            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Dot Badges</h3>
              <div class="flex flex-wrap items-center gap-3">
                <div class="flex items-center gap-2">
                  <UBadge dot color="success" />
                  <span>Online</span>
                </div>
                <div class="flex items-center gap-2">
                  <UBadge dot color="error" />
                  <span>Offline</span>
                </div>
              </div>
            </div>
          </div>
        </UCard>
      </section>

      <!-- Avatars Section -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Avatars</h2>
        <UCard>
          <div class="space-y-6">
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Text Avatars</h3>
              <div class="flex flex-wrap items-center gap-3">
                <UAvatar size="xs" text="John Doe" />
                <UAvatar size="sm" text="Jane Smith" />
                <UAvatar size="md" text="Bob Johnson" />
                <UAvatar size="lg" text="Alice Brown" />
                <UAvatar size="xl" text="Charlie Wilson" />
              </div>
            </div>

            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Square Avatars</h3>
              <div class="flex flex-wrap items-center gap-3">
                <UAvatar square size="sm" text="JS" />
                <UAvatar square size="md" text="VU" />
                <UAvatar square size="lg" text="TS" />
              </div>
            </div>

            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Default Avatar</h3>
              <div class="flex flex-wrap items-center gap-3">
                <UAvatar size="md" />
                <UAvatar square size="md" />
              </div>
            </div>
          </div>
        </UCard>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import UButton from '@/components/UButton.vue'
import UCard from '@/components/UCard.vue'
import UInput from '@/components/UInput.vue'
import UBadge from '@/components/UBadge.vue'
import UAvatar from '@/components/UAvatar.vue'

const inputValue = ref('')
const emailValue = ref('')
const clearableValue = ref('')
const errorValue = ref('')
const hintValue = ref('')

// Navigation methods
function openDocumentation() {
  // Emit event to parent to navigate to comprehensive documentation
  window.location.hash = '#comprehensive-docs'
  // For direct navigation within single page app
  document.dispatchEvent(new CustomEvent('navigate-to-docs'))
}

function scrollToExamples() {
  // Scroll to the first example section
  const buttonsSection = document.querySelector('section')
  if (buttonsSection) {
    buttonsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>