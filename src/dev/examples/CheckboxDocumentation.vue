<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
    <!-- Component Header -->
    <div id="overview" class="mb-8">
      <h1 class="text-4xl font-bold mb-4">Checkbox</h1>
      <p class="text-gray-600 text-lg leading-relaxed">
        A flexible checkbox component for binary choices and multiple selections with support for 
        indeterminate states, custom styling, and accessibility features.
      </p>
    </div>

    <!-- Installation -->
    <section id="installation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Installation</h2>
      <div class="bg-gray-900 text-white p-4 rounded-lg">
        <pre><code>import { UCheckbox } from '@/components'</code></pre>
      </div>
    </section>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Basic Usage</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Simple checkbox with label</h3>
        <div class="space-y-4">
          <UCheckbox v-model="basicValue" label="Accept terms and conditions" />
          <UCheckbox v-model="basicValue2" label="Subscribe to newsletter" />
        </div>
        <div class="mt-4 text-sm text-gray-500">
          Terms: {{ basicValue ? 'Accepted' : 'Not accepted' }} | Newsletter: {{ basicValue2 ? 'Subscribed' : 'Not subscribed' }}
        </div>
      </div>
    </section>

    <!-- Sizes -->
    <section id="sizes" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Sizes</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Available size variants</h3>
        <div class="space-y-4">
          <UCheckbox v-model="sizeXs" size="xs" label="Extra Small Checkbox" />
          <UCheckbox v-model="sizeSm" size="sm" label="Small Checkbox" />
          <UCheckbox v-model="sizeMd" size="md" label="Medium Checkbox (Default)" />
          <UCheckbox v-model="sizeLg" size="lg" label="Large Checkbox" />
          <UCheckbox v-model="sizeXl" size="xl" label="Extra Large Checkbox" />
        </div>
      </div>
    </section>

    <!-- Colors -->
    <section id="colors" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Colors</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different color themes</h3>
        <div class="space-y-4">
          <UCheckbox v-model="colorPrimary" color="primary" label="Primary Color" />
          <UCheckbox v-model="colorSecondary" color="secondary" label="Secondary Color" />
          <UCheckbox v-model="colorSuccess" color="success" label="Success Color" />
          <UCheckbox v-model="colorWarning" color="warning" label="Warning Color" />
          <UCheckbox v-model="colorError" color="error" label="Error Color" />
          <UCheckbox v-model="colorGray" color="gray" label="Gray Color" />
        </div>
      </div>
    </section>

    <!-- States -->
    <section id="states" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">States</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different checkbox states</h3>
        <div class="space-y-4">
          <UCheckbox v-model="stateNormal" label="Normal State" />
          <UCheckbox v-model="stateChecked" label="Checked State" />
          <UCheckbox v-model="stateIndeterminate" :indeterminate="true" label="Indeterminate State" />
          <UCheckbox v-model="stateDisabled" disabled label="Disabled State" />
          <UCheckbox v-model="stateDisabledChecked" disabled label="Disabled Checked State" />
          <UCheckbox v-model="stateReadonly" readonly label="Readonly State" />
        </div>
      </div>
    </section>

    <!-- Validation -->
    <section id="validation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Validation</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Validation states with error messages</h3>
        <div class="space-y-4">
          <UCheckbox 
            v-model="validationRequired" 
            label="Required Agreement" 
            required
            :error="!validationRequired ? 'You must accept the terms' : ''"
          />
          <UCheckbox 
            v-model="validationValid" 
            label="Valid Selection" 
            valid
            helper-text="Thank you for agreeing!"
          />
          <UCheckbox 
            v-model="validationError" 
            label="Error State" 
            error="This field has an error"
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
                <td class="border border-gray-300 px-4 py-2">The checked state (v-model)</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">label</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Checkbox label text</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">value</td>
                <td class="border border-gray-300 px-4 py-2">any</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Value when used in checkbox group</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">indeterminate</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Show indeterminate state</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">disabled</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Disable the checkbox</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">readonly</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Make checkbox readonly</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">required</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Mark as required field</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">size</td>
                <td class="border border-gray-300 px-4 py-2">xs | sm | md | lg | xl</td>
                <td class="border border-gray-300 px-4 py-2">md</td>
                <td class="border border-gray-300 px-4 py-2">Checkbox size</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">color</td>
                <td class="border border-gray-300 px-4 py-2">primary | secondary | success | warning | error | gray</td>
                <td class="border border-gray-300 px-4 py-2">primary</td>
                <td class="border border-gray-300 px-4 py-2">Color theme</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">error</td>
                <td class="border border-gray-300 px-4 py-2">string | boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Error message or state</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">helperText</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Helper text to display</td>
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
              <td class="border border-gray-300 px-4 py-2">Emitted when checked state changes</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">change</td>
              <td class="border border-gray-300 px-4 py-2">boolean</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when value changes</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">focus</td>
              <td class="border border-gray-300 px-4 py-2">FocusEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when checkbox receives focus</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">blur</td>
              <td class="border border-gray-300 px-4 py-2">FocusEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when checkbox loses focus</td>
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
              <th class="border border-gray-300 px-4 py-2 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">default</td>
              <td class="border border-gray-300 px-4 py-2">Custom label content (overrides label prop)</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">icon</td>
              <td class="border border-gray-300 px-4 py-2">Custom checkbox icon</td>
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
          <h3 class="font-medium mb-4">Checkbox Group</h3>
          <p class="text-gray-600 mb-4">Multiple checkboxes for selecting multiple options</p>
          <div class="space-y-2">
            <UCheckbox v-model="skills" value="javascript" label="JavaScript" />
            <UCheckbox v-model="skills" value="typescript" label="TypeScript" />
            <UCheckbox v-model="skills" value="vue" label="Vue.js" />
            <UCheckbox v-model="skills" value="react" label="React" />
            <UCheckbox v-model="skills" value="angular" label="Angular" />
          </div>
          <div class="mt-4 text-sm text-gray-500">
            Selected skills: {{ skills.length > 0 ? skills.join(', ') : 'None' }}
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Select All Functionality</h3>
          <p class="text-gray-600 mb-4">Parent checkbox with indeterminate state</p>
          <div class="space-y-2">
            <UCheckbox 
              :model-value="allItemsSelected" 
              :indeterminate="someItemsSelected && !allItemsSelected"
              @update:model-value="toggleAllItems"
              label="Select All Features"
              class="font-medium"
            />
            <div class="ml-6 space-y-2">
              <UCheckbox v-model="features" value="notifications" label="Email Notifications" />
              <UCheckbox v-model="features" value="analytics" label="Advanced Analytics" />
              <UCheckbox v-model="features" value="api" label="API Access" />
              <UCheckbox v-model="features" value="support" label="Priority Support" />
            </div>
          </div>
          <div class="mt-4 text-sm text-gray-500">
            Selected features: {{ features.length > 0 ? features.join(', ') : 'None' }}
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Custom Styled Checkbox</h3>
          <p class="text-gray-600 mb-4">Checkbox with custom icon slot</p>
          <UCheckbox v-model="customValue" size="lg" color="success">
            <template #icon>
              <span v-if="customValue" class="text-green-500">✓</span>
              <span v-else class="text-gray-400">○</span>
            </template>
            <span class="ml-2">Custom checkbox with custom icon</span>
          </UCheckbox>
        </div>
      </div>
    </section>

    <!-- Accessibility -->
    <section id="accessibility" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Accessibility</h2>
      <div class="prose prose-gray max-w-none">
        <ul class="space-y-2">
          <li><strong>ARIA Support:</strong> Proper checkbox role and ARIA states</li>
          <li><strong>Keyboard Navigation:</strong> Space bar to toggle, Tab to navigate</li>
          <li><strong>Screen Reader:</strong> Announces label, state, and changes</li>
          <li><strong>Focus Indication:</strong> Clear focus ring for keyboard users</li>
          <li><strong>Label Association:</strong> Proper label-input relationships</li>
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
              <li>Use clear, concise labels</li>
              <li>Group related checkboxes logically</li>
              <li>Provide feedback for state changes</li>
              <li>Use indeterminate for partial selections</li>
              <li>Consider mobile touch targets</li>
              <li>Test with keyboard navigation</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-red-700 mb-2">✗ Don't</h4>
            <ul class="space-y-1 text-sm">
              <li>Use for mutually exclusive options</li>
              <li>Make labels too long or unclear</li>
              <li>Forget disabled/readonly states</li>
              <li>Ignore validation feedback</li>
              <li>Make clickable areas too small</li>
              <li>Override accessibility features</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { UCheckbox } from '@/index'

// Basic values
const basicValue = ref(false)
const basicValue2 = ref(false)

// Size values
const sizeXs = ref(false)
const sizeSm = ref(false)
const sizeMd = ref(true)
const sizeLg = ref(false)
const sizeXl = ref(false)

// Color values
const colorPrimary = ref(true)
const colorSecondary = ref(false)
const colorSuccess = ref(true)
const colorWarning = ref(false)
const colorError = ref(false)
const colorGray = ref(true)

// State values
const stateNormal = ref(false)
const stateChecked = ref(true)
const stateIndeterminate = ref(false)
const stateDisabled = ref(false)
const stateDisabledChecked = ref(true)
const stateReadonly = ref(true)

// Validation values
const validationRequired = ref(false)
const validationValid = ref(true)
const validationError = ref(false)

// Example values
const skills = ref(['javascript', 'vue'])
const features = ref(['notifications', 'analytics'])
const customValue = ref(true)

// Select all functionality
const allItemsSelected = computed(() => 
  features.value.length === 4
)

const someItemsSelected = computed(() => 
  features.value.length > 0 && features.value.length < 4
)

function toggleAllItems(value: boolean) {
  if (value) {
    features.value = ['notifications', 'analytics', 'api', 'support']
  } else {
    features.value = []
  }
}
</script>