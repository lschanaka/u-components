<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
    <!-- Component Header -->
    <div id="overview" class="mb-8">
      <h1 class="text-4xl font-bold mb-4">Toggle</h1>
      <p class="text-gray-600 text-lg leading-relaxed">
        A modern toggle switch component for boolean states and settings with smooth animations,
        customizable styling, and comprehensive accessibility support.
      </p>
    </div>

    <!-- Installation -->
    <section id="installation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Installation</h2>
      <div class="bg-gray-900 text-white p-4 rounded-lg">
        <pre><code>import { UToggle } from '@/components'</code></pre>
      </div>
    </section>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Basic Usage</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Simple toggle switches</h3>
        <div class="space-y-4">
          <div class="flex items-center space-x-3">
            <UToggle v-model="basicValue1" />
            <span>Enable notifications</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="basicValue2" />
            <span>Dark mode</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="basicValue3" />
            <span>Auto-save</span>
          </div>
        </div>
        <div class="mt-4 text-sm text-gray-500">
          Notifications: {{ basicValue1 ? 'On' : 'Off' }} | 
          Dark mode: {{ basicValue2 ? 'On' : 'Off' }} | 
          Auto-save: {{ basicValue3 ? 'On' : 'Off' }}
        </div>
      </div>
    </section>

    <!-- Sizes -->
    <section id="sizes" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Sizes</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Available size variants</h3>
        <div class="space-y-4">
          <div class="flex items-center space-x-3">
            <UToggle v-model="sizeXs" size="xs" />
            <span>Extra Small Toggle</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="sizeSm" size="sm" />
            <span>Small Toggle</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="sizeMd" size="md" />
            <span>Medium Toggle (Default)</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="sizeLg" size="lg" />
            <span>Large Toggle</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="sizeXl" size="xl" />
            <span>Extra Large Toggle</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Colors -->
    <section id="colors" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Colors</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different color themes when active</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="flex items-center space-x-3">
            <UToggle v-model="colorPrimary" color="primary" />
            <span>Primary Color</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="colorSecondary" color="secondary" />
            <span>Secondary Color</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="colorSuccess" color="success" />
            <span>Success Color</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="colorWarning" color="warning" />
            <span>Warning Color</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="colorError" color="error" />
            <span>Error Color</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="colorGray" color="gray" />
            <span>Gray Color</span>
          </div>
        </div>
      </div>
    </section>

    <!-- States -->
    <section id="states" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">States</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different toggle states</h3>
        <div class="space-y-4">
          <div class="flex items-center space-x-3">
            <UToggle v-model="stateNormal" />
            <span>Normal State</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="stateDisabled" disabled />
            <span class="text-gray-400">Disabled State (Off)</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="stateDisabledOn" disabled />
            <span class="text-gray-400">Disabled State (On)</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="stateReadonly" readonly />
            <span>Readonly State</span>
          </div>
          <div class="flex items-center space-x-3">
            <UToggle v-model="stateLoading" loading />
            <span>Loading State</span>
          </div>
        </div>
      </div>
    </section>

    <!-- With Labels -->
    <section id="labels" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">With Labels</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Toggles with built-in labels</h3>
        <div class="space-y-4">
          <UToggle v-model="labelValue1" label="Enable email notifications" />
          <UToggle v-model="labelValue2" label="Allow location access" />
          <UToggle v-model="labelValue3" label="Show online status" />
          <UToggle v-model="labelValue4" label="Enable two-factor authentication" helper-text="Recommended for better security" />
        </div>
      </div>
    </section>

    <!-- Validation -->
    <section id="validation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Validation</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Validation states with messages</h3>
        <div class="space-y-4">
          <UToggle 
            v-model="validationRequired" 
            label="Accept terms and conditions" 
            required
            :error="!validationRequired ? 'You must accept the terms' : ''"
          />
          <UToggle 
            v-model="validationValid" 
            label="Subscribe to newsletter" 
            valid
            helper-text="Thank you for subscribing!"
          />
          <UToggle 
            v-model="validationError" 
            label="Enable premium features" 
            error="Premium subscription required"
          />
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
                <td class="border border-gray-300 px-4 py-2 font-mono">modelValue</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">The toggle state (v-model)</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">label</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Toggle label text</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">disabled</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Disable the toggle</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">readonly</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Make toggle readonly</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">loading</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Show loading state</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">required</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Mark as required field</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">size</td>
                <td class="border border-gray-300 px-4 py-2">xs | sm | md | lg | xl</td>
                <td class="border border-gray-300 px-4 py-2">md</td>
                <td class="border border-gray-300 px-4 py-2">Toggle size</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">color</td>
                <td class="border border-gray-300 px-4 py-2">primary | secondary | success | warning | error | gray</td>
                <td class="border border-gray-300 px-4 py-2">primary</td>
                <td class="border border-gray-300 px-4 py-2">Active state color</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">error</td>
                <td class="border border-gray-300 px-4 py-2">string | boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Error message or state</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">helperText</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Helper text to display</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">onText</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Text shown when toggle is on</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">offText</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Text shown when toggle is off</td>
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
              <td class="border border-gray-300 px-4 py-2 font-mono">update:modelValue</td>
              <td class="border border-gray-300 px-4 py-2">boolean</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when toggle state changes</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">change</td>
              <td class="border border-gray-300 px-4 py-2">boolean</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when value changes</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">focus</td>
              <td class="border border-gray-300 px-4 py-2">FocusEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when toggle receives focus</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">blur</td>
              <td class="border border-gray-300 px-4 py-2">FocusEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when toggle loses focus</td>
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
              <td class="border border-gray-300 px-4 py-2">value</td>
              <td class="border border-gray-300 px-4 py-2">Custom label content (overrides label prop)</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">thumb</td>
              <td class="border border-gray-300 px-4 py-2">value</td>
              <td class="border border-gray-300 px-4 py-2">Custom thumb content</td>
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
          <h3 class="font-medium mb-4">Settings Panel</h3>
          <p class="text-gray-600 mb-4">Real-world settings interface</p>
          <div class="space-y-4">
            <div class="border-b pb-4">
              <h4 class="font-medium mb-3">Privacy Settings</h4>
              <div class="space-y-3">
                <UToggle v-model="settings.profileVisible" label="Make profile public" />
                <UToggle v-model="settings.showActivity" label="Show activity status" />
                <UToggle v-model="settings.allowMessages" label="Allow direct messages" />
              </div>
            </div>
            
            <div class="border-b pb-4">
              <h4 class="font-medium mb-3">Notification Preferences</h4>
              <div class="space-y-3">
                <UToggle v-model="settings.emailNotifications" label="Email notifications" />
                <UToggle v-model="settings.pushNotifications" label="Push notifications" />
                <UToggle v-model="settings.smsNotifications" label="SMS notifications" />
              </div>
            </div>
            
            <div>
              <h4 class="font-medium mb-3">Application Settings</h4>
              <div class="space-y-3">
                <UToggle v-model="settings.darkMode" label="Dark mode" color="gray" />
                <UToggle v-model="settings.autoSave" label="Auto-save changes" color="success" />
                <UToggle v-model="settings.betaFeatures" label="Enable beta features" color="warning" helper-text="May be unstable" />
              </div>
            </div>
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Toggle with On/Off Text</h3>
          <p class="text-gray-600 mb-4">Toggles with custom text indicators</p>
          <div class="space-y-4">
            <UToggle v-model="textToggle1" on-text="ON" off-text="OFF" size="lg" />
            <UToggle v-model="textToggle2" on-text="YES" off-text="NO" size="lg" color="success" />
            <UToggle v-model="textToggle3" on-text="✓" off-text="✗" size="lg" color="error" />
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Custom Styled Toggle</h3>
          <p class="text-gray-600 mb-4">Toggle with custom thumb content</p>
          <UToggle v-model="customToggle" size="xl" color="primary">
            <template #thumb="{ value }">
              <div class="w-full h-full flex items-center justify-center text-xs font-bold">
                {{ value ? '🌙' : '☀️' }}
              </div>
            </template>
            <span class="ml-3">{{ customToggle ? 'Dark Mode' : 'Light Mode' }}</span>
          </UToggle>
        </div>
      </div>
    </section>

    <!-- Accessibility -->
    <section id="accessibility" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Accessibility</h2>
      <div class="prose prose-gray max-w-none">
        <ul class="space-y-2">
          <li><strong>ARIA Support:</strong> Proper switch role and ARIA states</li>
          <li><strong>Keyboard Navigation:</strong> Space bar to toggle, Tab to navigate</li>
          <li><strong>Screen Reader:</strong> Announces label, state, and changes</li>
          <li><strong>Focus Indication:</strong> Clear focus ring for keyboard users</li>
          <li><strong>Label Association:</strong> Proper label-input relationships</li>
          <li><strong>State Announcements:</strong> Clear communication of on/off states</li>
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
              <li>Use for binary state changes</li>
              <li>Provide immediate visual feedback</li>
              <li>Use clear, descriptive labels</li>
              <li>Group related toggles logically</li>
              <li>Consider mobile touch targets</li>
              <li>Provide loading states for async actions</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-red-700 mb-2">✗ Don't</h4>
            <ul class="space-y-1 text-sm">
              <li>Use for actions that require confirmation</li>
              <li>Make labels ambiguous about state</li>
              <li>Use without proper labeling</li>
              <li>Forget to handle loading/error states</li>
              <li>Make toggles too small for mobile</li>
              <li>Override accessibility features</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { UToggle } from '@/index'

// Basic values
const basicValue1 = ref(true)
const basicValue2 = ref(false)
const basicValue3 = ref(true)

// Size values
const sizeXs = ref(true)
const sizeSm = ref(false)
const sizeMd = ref(true)
const sizeLg = ref(false)
const sizeXl = ref(true)

// Color values
const colorPrimary = ref(true)
const colorSecondary = ref(true)
const colorSuccess = ref(true)
const colorWarning = ref(true)
const colorError = ref(true)
const colorGray = ref(true)

// State values
const stateNormal = ref(false)
const stateDisabled = ref(false)
const stateDisabledOn = ref(true)
const stateReadonly = ref(true)
const stateLoading = ref(false)

// Label values
const labelValue1 = ref(true)
const labelValue2 = ref(false)
const labelValue3 = ref(true)
const labelValue4 = ref(false)

// Validation values
const validationRequired = ref(false)
const validationValid = ref(true)
const validationError = ref(false)

// Example values
const settings = reactive({
  profileVisible: true,
  showActivity: false,
  allowMessages: true,
  emailNotifications: true,
  pushNotifications: false,
  smsNotifications: false,
  darkMode: false,
  autoSave: true,
  betaFeatures: false
})

const textToggle1 = ref(true)
const textToggle2 = ref(false)
const textToggle3 = ref(true)
const customToggle = ref(false)
</script>