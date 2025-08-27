<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
    <!-- Component Header -->
    <div id="overview" class="mb-8">
      <h1 class="text-4xl font-bold mb-4">Alert</h1>
      <p class="text-gray-600 text-lg leading-relaxed">
        Display contextual feedback messages with proper icons, colors, and styling to communicate
        important information, warnings, errors, and success states to users.
      </p>
    </div>

    <!-- Installation -->
    <section id="installation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Installation</h2>
      <div class="bg-gray-900 text-white p-4 rounded-lg">
        <pre><code>import { UAlert } from '@/components'</code></pre>
      </div>
    </section>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Basic Usage</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Simple alert with default styling</h3>
        <div class="space-y-4">
          <UAlert>
            This is a basic alert with default styling.
          </UAlert>
          <UAlert title="Information">
            This alert has a title and description content.
          </UAlert>
        </div>
      </div>
    </section>

    <!-- Alert Types -->
    <section id="types" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Alert Types</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different alert types with proper icons and colors</h3>
        <div class="space-y-4">
          <UAlert type="primary" title="Information">
            <template #icon>
              <InfoIcon class="h-5 w-5" />
            </template>
            This is an informational alert with proper blue styling and info icon.
          </UAlert>

          <UAlert type="success" title="Success">
            <template #icon>
              <CheckCircleIcon class="h-5 w-5" />
            </template>
            This is a success alert with green styling and check icon.
          </UAlert>

          <UAlert type="warning" title="Warning">
            <template #icon>
              <ExclamationTriangleIcon class="h-5 w-5" />
            </template>
            This is a warning alert with yellow/orange styling and warning icon.
          </UAlert>

          <UAlert type="error" title="Error">
            <template #icon>
              <ExclamationCircleIcon class="h-5 w-5" />
            </template>
            This is an error alert with red styling and error icon.
          </UAlert>
        </div>
      </div>
    </section>

    <!-- Variants -->
    <section id="variants" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Variants</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different visual styles</h3>
        <div class="space-y-6">
          <div>
            <h4 class="text-sm font-medium mb-3">Filled (Default)</h4>
            <div class="space-y-3">
              <UAlert type="primary" variant="filled" title="Filled Info">
                <template #icon><InfoIcon class="h-5 w-5" /></template>
                Filled variant with background color.
              </UAlert>
              <UAlert type="success" variant="filled" title="Filled Success">
                <template #icon><CheckCircleIcon class="h-5 w-5" /></template>
                Filled variant with background color.
              </UAlert>
            </div>
          </div>

          <div>
            <h4 class="text-sm font-medium mb-3">Outlined</h4>
            <div class="space-y-3">
              <UAlert type="warning" variant="outlined" title="Outlined Warning">
                <template #icon><ExclamationTriangleIcon class="h-5 w-5" /></template>
                Outlined variant with border styling.
              </UAlert>
              <UAlert type="error" variant="outlined" title="Outlined Error">
                <template #icon><ExclamationCircleIcon class="h-5 w-5" /></template>
                Outlined variant with border styling.
              </UAlert>
            </div>
          </div>

          <div>
            <h4 class="text-sm font-medium mb-3">Subtle</h4>
            <div class="space-y-3">
              <UAlert type="primary" variant="tonal" title="Subtle Info">
                <template #icon><InfoIcon class="h-5 w-5" /></template>
                Subtle variant with minimal background.
              </UAlert>
              <UAlert type="success" variant="tonal" title="Subtle Success">
                <template #icon><CheckCircleIcon class="h-5 w-5" /></template>
                Subtle variant with minimal background.
              </UAlert>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sizes -->
    <section id="sizes" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Sizes</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different alert sizes</h3>
        <div class="space-y-4">
          <UAlert type="primary" title="Small Alert">
            <template #icon><InfoIcon class="h-5 w-5" /></template>
            This is a compact alert with standard styling.
          </UAlert>
          
          <UAlert type="success" title="Medium Alert">
            <template #icon><CheckCircleIcon class="h-5 w-5" /></template>
            This is a medium alert with default styling.
          </UAlert>
          
          <UAlert type="warning" title="Prominent Alert" prominent>
            <template #icon><ExclamationTriangleIcon class="h-6 w-6" /></template>
            This is a prominent alert with larger styling.
          </UAlert>
        </div>
      </div>
    </section>

    <!-- Dismissible -->
    <section id="dismissible" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Dismissible Alerts</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Alerts that can be closed by the user</h3>
        <div class="space-y-4">
          <UAlert 
            v-if="showDismissible1"
            type="primary" 
            title="Dismissible Alert" 
            closable
            @close="showDismissible1 = false"
          >
            <template #icon><InfoIcon class="h-5 w-5" /></template>
            This alert can be dismissed by clicking the close button.
          </UAlert>

          <UAlert 
            v-if="showDismissible2"
            type="success" 
            title="Closable Alert" 
            closable
            @close="showDismissible2 = false"
          >
            <template #icon><CheckCircleIcon class="h-5 w-5" /></template>
            This alert can be closed by the user.
          </UAlert>

          <UAlert 
            v-if="showDismissible3"
            type="warning" 
            title="Custom Close" 
            closable
            @close="handleCustomClose"
          >
            <template #icon><ExclamationTriangleIcon class="h-5 w-5" /></template>
            This alert has a custom close handler.
          </UAlert>

          <div class="pt-4 border-t">
            <button 
              @click="resetDismissibleAlerts" 
              class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Reset All Alerts
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- API Reference -->
    <section id="api" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">API Reference</h2>
      
      <!-- Props -->
      <div class="mb-8">
        <h3 class="text-lg font-medium mb-4">Props</h3>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse border border-gray-300">
            <thead>
              <tr class="bg-gray-50">
                <th class="border border-gray-300 px-4 py-2 text-left">Prop</th>
                <th class="border border-gray-300 px-4 py-2 text-left">Type</th>
                <th class="border border-gray-300 px-4 py-2 text-left">Default</th>
                <th class="border border-gray-300 px-4 py-2 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">type</td>
                <td class="border border-gray-300 px-4 py-2">primary | success | warning | error | gray</td>
                <td class="border border-gray-300 px-4 py-2">primary</td>
                <td class="border border-gray-300 px-4 py-2">Alert type determines color scheme and default icon</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">variant</td>
                <td class="border border-gray-300 px-4 py-2">filled | outlined | tonal</td>
                <td class="border border-gray-300 px-4 py-2">tonal</td>
                <td class="border border-gray-300 px-4 py-2">Visual style variant</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">prominent</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Makes alert larger with more prominent styling</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">title</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Alert title text</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">closable</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Show close button</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Events -->
    <section id="events" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Events</h2>
      <div class="overflow-x-auto">
        <table class="w-full border-collapse border border-gray-300">
          <thead>
            <tr class="bg-gray-50">
              <th class="border border-gray-300 px-4 py-2 text-left">Event</th>
              <th class="border border-gray-300 px-4 py-2 text-left">Payload</th>
              <th class="border border-gray-300 px-4 py-2 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">close</td>
              <td class="border border-gray-300 px-4 py-2">Event</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when alert is closed</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Slots -->
    <section id="slots" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Slots</h2>
      <div class="overflow-x-auto">
        <table class="w-full border-collapse border border-gray-300">
          <thead>
            <tr class="bg-gray-50">
              <th class="border border-gray-300 px-4 py-2 text-left">Slot</th>
              <th class="border border-gray-300 px-4 py-2 text-left">Props</th>
              <th class="border border-gray-300 px-4 py-2 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">default</td>
              <td class="border border-gray-300 px-4 py-2">-</td>
              <td class="border border-gray-300 px-4 py-2">Alert content/message</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">actions</td>
              <td class="border border-gray-300 px-4 py-2">-</td>
              <td class="border border-gray-300 px-4 py-2">Custom action buttons</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Examples -->
    <section id="examples" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Advanced Examples</h2>
      <div class="space-y-8">
        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Alert with Actions</h3>
          <p class="text-gray-600 mb-4">Alerts with custom action buttons</p>
          <UAlert type="warning" title="Unsaved Changes" closable>
            You have unsaved changes that will be lost if you leave this page.
            <template #actions>
              <button class="px-3 py-1 bg-yellow-100 text-yellow-800 rounded text-sm hover:bg-yellow-200">
                Save Changes
              </button>
              <button class="px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200">
                Discard
              </button>
            </template>
          </UAlert>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">System Status Alerts</h3>
          <p class="text-gray-600 mb-4">Real-world system status examples</p>
          <div class="space-y-3">
            <UAlert type="error" title="System Maintenance" closable>
              Scheduled maintenance is currently in progress. Some features may be unavailable.
              <template #actions>
                <a href="#" class="text-red-700 underline text-sm">View status page →</a>
              </template>
            </UAlert>

            <UAlert type="success" title="Update Complete" closable>
              Your application has been successfully updated to version 2.1.0.
            </UAlert>

            <UAlert type="primary" title="New Feature Available" closable>
              Check out our new dashboard analytics feature in the settings panel.
            </UAlert>
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Form Validation Alerts</h3>
          <p class="text-gray-600 mb-4">Form-specific alert examples</p>
          <div class="space-y-4">
            <div class="p-4 bg-gray-50 rounded">
              <form class="space-y-3">
                <input type="email" placeholder="Email address" class="w-full p-2 border rounded" />
                <input type="password" placeholder="Password" class="w-full p-2 border rounded" />
                <button type="submit" class="px-4 py-2 bg-blue-500 text-white rounded">Sign In</button>
              </form>
            </div>
            
            <UAlert type="error" variant="outlined">
              Invalid email or password. Please check your credentials and try again.
            </UAlert>
          </div>
        </div>
      </div>
    </section>

    <!-- Accessibility -->
    <section id="accessibility" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Accessibility</h2>
      <div class="prose prose-gray max-w-none">
        <ul class="space-y-2">
          <li><strong>ARIA Roles:</strong> Proper alert and status roles for screen readers</li>
          <li><strong>Color Independence:</strong> Icons and text ensure information isn't color-dependent</li>
          <li><strong>Focus Management:</strong> Close buttons are keyboard accessible</li>
          <li><strong>Screen Reader:</strong> Alert content is announced when displayed</li>
          <li><strong>High Contrast:</strong> Works with high contrast mode</li>
        </ul>
      </div>
    </section>

    <!-- Best Practices -->
    <section id="best-practices" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Best Practices</h2>
      <div class="prose prose-gray max-w-none">
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <h4 class="font-semibold text-green-700 mb-2">✓ Do</h4>
            <ul class="space-y-1 text-sm">
              <li>Use appropriate alert types for context</li>
              <li>Keep alert messages clear and concise</li>
              <li>Provide actionable information when possible</li>
              <li>Use proper icons for each alert type</li>
              <li>Consider auto-dismiss for non-critical alerts</li>
              <li>Group related alerts together</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-red-700 mb-2">✗ Don't</h4>
            <ul class="space-y-1 text-sm">
              <li>Overuse alerts, causing alert fatigue</li>
              <li>Use alerts for general content display</li>
              <li>Make alerts too verbose or complex</li>
              <li>Use wrong alert types (error for info, etc.)</li>
              <li>Stack too many alerts simultaneously</li>
              <li>Forget to handle dismissal properly</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UAlert } from '@/index'

// Icons (you might need to adjust these imports based on your icon library)
const InfoIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>`
}

const CheckCircleIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>`
}

const ExclamationTriangleIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>`
}

const ExclamationCircleIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>`
}

// Reactive state for dismissible examples
const showDismissible1 = ref(true)
const showDismissible2 = ref(true)
const showDismissible3 = ref(true)

// Methods
function handleCustomClose() {
  showDismissible3.value = false
  alert('Custom close handler executed!')
}

function resetDismissibleAlerts() {
  showDismissible1.value = true
  showDismissible2.value = true
  showDismissible3.value = true
}
</script>