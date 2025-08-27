<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
        <!-- Component Header -->
        <header class="mb-12">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h1 class="text-4xl font-bold text-gray-900">Modal</h1>
              <p class="text-lg text-gray-600 mt-2">Dialog overlay component for focused interactions</p>
            </div>
          </div>
          
          <!-- Quick Stats -->
          <div class="grid grid-cols-4 gap-4 mt-6">
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Props</div>
              <div class="text-2xl font-semibold text-gray-900">10</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Events</div>
              <div class="text-2xl font-semibold text-gray-900">3</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Slots</div>
              <div class="text-2xl font-semibold text-gray-900">4</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Examples</div>
              <div class="text-2xl font-semibold text-gray-900">5</div>
            </div>
          </div>
        </header>

        <!-- Installation Section -->
        <section id="installation" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              📦
            </span>
            Installation
          </h2>
          <div class="bg-gray-900 rounded-lg p-4">
            <code class="text-green-400 text-sm font-mono">
              import { UModal } from '@/components'
            </code>
          </div>
        </section>

        <!-- Basic Usage Section -->
        <section id="basic-usage" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              🚀
            </span>
            Basic Usage
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="mb-4">
              <h3 class="text-lg font-medium text-gray-900 mb-3">Simple Modal</h3>
              <div class="flex items-center space-x-4 p-4 bg-gray-50 rounded-md">
                <UButton @click="showBasicModal = true">Open Basic Modal</UButton>
                <UButton @click="showScrollModal = true" variant="outline">Scrollable Content</UButton>
              </div>
            </div>
          </div>

          <!-- Basic Modal -->
          <UModal v-model="showBasicModal" title="Basic Modal">
            <div class="space-y-4">
              <p class="text-gray-600">
                This is a basic modal with a title and some content. You can place any content here,
                including forms, images, or other components.
              </p>
              <p class="text-gray-600">
                The modal will automatically handle focus management and keyboard navigation for accessibility.
              </p>
            </div>
            <template #footer>
              <div class="flex justify-end space-x-3">
                <UButton variant="outline" @click="showBasicModal = false">Cancel</UButton>
                <UButton @click="showBasicModal = false">Confirm</UButton>
              </div>
            </template>
          </UModal>

          <!-- Scrollable Modal -->
          <UModal v-model="showScrollModal" title="Scrollable Modal" size="lg" scrollable>
            <div class="space-y-4">
              <p class="text-gray-600">This modal has a lot of content that will scroll when it exceeds the viewport height.</p>
              <div v-for="i in 20" :key="i" class="p-4 bg-gray-50 rounded-md">
                <h4 class="font-medium text-gray-900">Section {{ i }}</h4>
                <p class="text-gray-600 mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                </p>
              </div>
            </div>
            <template #footer>
              <div class="flex justify-end space-x-3">
                <UButton variant="outline" @click="showScrollModal = false">Cancel</UButton>
                <UButton @click="showScrollModal = false">Save</UButton>
              </div>
            </template>
          </UModal>
        </section>

        <!-- Sizes Section -->
        <section id="sizes" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              📏
            </span>
            Sizes
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-md">
              <UButton @click="showSmallModal = true" size="sm">Small Modal</UButton>
              <UButton @click="showMediumModal = true">Medium Modal</UButton>
              <UButton @click="showLargeModal = true">Large Modal</UButton>
              <UButton @click="showFullModal = true">Full Screen</UButton>
            </div>
          </div>

          <!-- Size Modals -->
          <UModal v-model="showSmallModal" title="Small Modal" size="sm">
            <p class="text-gray-600">This is a small modal, perfect for simple confirmations or alerts.</p>
            <template #footer>
              <UButton @click="showSmallModal = false" class="w-full">Close</UButton>
            </template>
          </UModal>

          <UModal v-model="showMediumModal" title="Medium Modal" size="md">
            <div class="space-y-4">
              <p class="text-gray-600">This is a medium-sized modal, good for forms and detailed content.</p>
              <div class="space-y-3">
                <UInput v-model="formName" label="Name" placeholder="Enter your name" />
                <UInput v-model="formEmail" label="Email" placeholder="Enter your email" />
              </div>
            </div>
            <template #footer>
              <div class="flex justify-end space-x-3">
                <UButton variant="outline" @click="showMediumModal = false">Cancel</UButton>
                <UButton @click="showMediumModal = false">Submit</UButton>
              </div>
            </template>
          </UModal>

          <UModal v-model="showLargeModal" title="Large Modal" size="lg">
            <div class="space-y-4">
              <p class="text-gray-600">This is a large modal with plenty of space for complex content.</p>
              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-3">
                  <UInput v-model="formName" label="First Name" />
                  <UInput v-model="formEmail" label="Email" />
                  <UInput v-model="formPhone" label="Phone" />
                </div>
                <div class="space-y-3">
                  <UInput v-model="formLastName" label="Last Name" />
                  <UInput v-model="formCompany" label="Company" />
                  <UInput v-model="formAddress" label="Address" />
                </div>
              </div>
            </div>
            <template #footer>
              <div class="flex justify-end space-x-3">
                <UButton variant="outline" @click="showLargeModal = false">Cancel</UButton>
                <UButton @click="showLargeModal = false">Save</UButton>
              </div>
            </template>
          </UModal>

          <UModal v-model="showFullModal" title="Full Screen Modal" size="full">
            <div class="space-y-6">
              <p class="text-gray-600">This modal takes up the entire screen, perfect for complex workflows or detailed views.</p>
              <div class="grid grid-cols-3 gap-6">
                <div class="space-y-4">
                  <h3 class="text-lg font-medium text-gray-900">Section 1</h3>
                  <div class="space-y-3">
                    <UInput label="Field 1" />
                    <UInput label="Field 2" />
                    <UInput label="Field 3" />
                  </div>
                </div>
                <div class="space-y-4">
                  <h3 class="text-lg font-medium text-gray-900">Section 2</h3>
                  <div class="space-y-3">
                    <UInput label="Field 4" />
                    <UInput label="Field 5" />
                    <UInput label="Field 6" />
                  </div>
                </div>
                <div class="space-y-4">
                  <h3 class="text-lg font-medium text-gray-900">Section 3</h3>
                  <div class="space-y-3">
                    <UInput label="Field 7" />
                    <UInput label="Field 8" />
                    <UInput label="Field 9" />
                  </div>
                </div>
              </div>
            </div>
            <template #footer>
              <div class="flex justify-end space-x-3">
                <UButton variant="outline" @click="showFullModal = false">Cancel</UButton>
                <UButton @click="showFullModal = false">Save Changes</UButton>
              </div>
            </template>
          </UModal>
        </section>

        <!-- States Section -->
        <section id="states" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              ⚡
            </span>
            States & Variations
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-md">
              <UButton @click="showConfirmModal = true" color="success">Confirmation</UButton>
              <UButton @click="showWarningModal = true" color="warning">Warning</UButton>
              <UButton @click="showErrorModal = true" color="error">Error</UButton>
              <UButton @click="showLoadingModal = true" variant="outline">Loading</UButton>
            </div>
          </div>

          <!-- State Modals -->
          <UModal v-model="showConfirmModal" title="Confirm Action" size="sm">
            <div class="flex items-start space-x-3">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
              </div>
              <div>
                <p class="text-gray-900">Are you sure you want to proceed with this action?</p>
                <p class="text-gray-500 text-sm mt-1">This action cannot be undone.</p>
              </div>
            </div>
            <template #footer>
              <div class="flex justify-end space-x-3">
                <UButton variant="outline" @click="showConfirmModal = false">Cancel</UButton>
                <UButton color="success" @click="showConfirmModal = false">Confirm</UButton>
              </div>
            </template>
          </UModal>

          <UModal v-model="showWarningModal" title="Warning" size="sm">
            <div class="flex items-start space-x-3">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                  </svg>
                </div>
              </div>
              <div>
                <p class="text-gray-900">This action may have unintended consequences.</p>
                <p class="text-gray-500 text-sm mt-1">Please review your changes before proceeding.</p>
              </div>
            </div>
            <template #footer>
              <div class="flex justify-end space-x-3">
                <UButton variant="outline" @click="showWarningModal = false">Review</UButton>
                <UButton color="warning" @click="showWarningModal = false">Continue</UButton>
              </div>
            </template>
          </UModal>

          <UModal v-model="showErrorModal" title="Error" size="sm">
            <div class="flex items-start space-x-3">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </div>
              </div>
              <div>
                <p class="text-gray-900">Something went wrong!</p>
                <p class="text-gray-500 text-sm mt-1">Please try again or contact support if the problem persists.</p>
              </div>
            </div>
            <template #footer>
              <div class="flex justify-end space-x-3">
                <UButton variant="outline" @click="showErrorModal = false">Close</UButton>
                <UButton color="error" @click="showErrorModal = false">Retry</UButton>
              </div>
            </template>
          </UModal>

          <UModal v-model="showLoadingModal" title="Processing..." size="sm">
            <div class="flex items-center justify-center py-8">
              <div class="flex items-center space-x-3">
                <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
                <span class="text-gray-600">Please wait while we process your request...</span>
              </div>
            </div>
          </UModal>
        </section>

        <!-- Props Section -->
        <section id="props" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              ⚙️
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
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">modelValue</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">boolean</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">false</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Modal visibility state (v-model)</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">title</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">string</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">-</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Modal title</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">size</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">'sm' | 'md' | 'lg' | 'xl' | 'full'</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">'md'</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Modal size</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">closable</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">boolean</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">true</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Show close button</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">closeOnEscape</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">boolean</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">true</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Close on ESC key</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">closeOnClickOutside</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">boolean</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">true</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Close when clicking backdrop</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Events Section -->
        <section id="events" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              📡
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
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">@update:modelValue</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="blue">boolean</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">Fired when modal visibility changes</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">@open</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="blue">void</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">Fired when modal opens</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">@close</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="blue">void</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">Fired when modal closes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Slots Section -->
        <section id="slots" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              🧩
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
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">#default</td>
                  <td class="px-4 py-3 text-sm text-gray-400">-</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Modal body content</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">#header</td>
                  <td class="px-4 py-3 text-sm text-gray-400">-</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Custom header content</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">#footer</td>
                  <td class="px-4 py-3 text-sm text-gray-400">-</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Modal footer content</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">#title</td>
                  <td class="px-4 py-3 text-sm text-gray-400">-</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Custom title content</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Examples Section -->
        <section id="examples" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              💡
            </span>
            Advanced Examples
          </h2>
          
          <div class="space-y-8">
            <div class="bg-white border border-gray-200 rounded-lg p-6">
              <h3 class="text-lg font-medium text-gray-900 mb-4">Custom Header and Footer</h3>
              <UButton @click="showCustomModal = true">Open Custom Modal</UButton>
            </div>
          </div>

          <UModal v-model="showCustomModal" size="lg">
            <template #header>
              <div class="flex items-center space-x-3 p-6 border-b">
                <div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-medium text-gray-900">Custom Header Modal</h3>
                  <p class="text-sm text-gray-500">With custom styling and layout</p>
                </div>
              </div>
            </template>

            <div class="p-6 space-y-4">
              <p class="text-gray-600">
                This modal demonstrates custom header and footer slots, allowing for more complex layouts and styling.
              </p>
              <div class="bg-gray-50 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 mb-2">Features:</h4>
                <ul class="text-gray-600 space-y-1">
                  <li>• Custom header with icon and description</li>
                  <li>• Styled footer with multiple action buttons</li>
                  <li>• Flexible content area</li>
                  <li>• Consistent spacing and typography</li>
                </ul>
              </div>
            </div>

            <template #footer>
              <div class="flex items-center justify-between p-6 border-t bg-gray-50">
                <div class="flex items-center space-x-2 text-sm text-gray-500">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span>Custom footer with additional info</span>
                </div>
                <div class="flex space-x-3">
                  <UButton variant="ghost" @click="showCustomModal = false">Cancel</UButton>
                  <UButton variant="outline" @click="showCustomModal = false">Save Draft</UButton>
                  <UButton @click="showCustomModal = false">Publish</UButton>
                </div>
              </div>
            </template>
          </UModal>
        </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UButton, UBadge, UModal, UInput } from '@/index'

// Modal states
const showBasicModal = ref(false)
const showScrollModal = ref(false)
const showSmallModal = ref(false)
const showMediumModal = ref(false)
const showLargeModal = ref(false)
const showFullModal = ref(false)
const showConfirmModal = ref(false)
const showWarningModal = ref(false)
const showErrorModal = ref(false)
const showLoadingModal = ref(false)
const showCustomModal = ref(false)

// Form values
const formName = ref('')
const formEmail = ref('')
const formPhone = ref('')
const formLastName = ref('')
const formCompany = ref('')
const formAddress = ref('')
</script>