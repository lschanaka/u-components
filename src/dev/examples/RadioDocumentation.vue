<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
    <!-- Component Header -->
    <div id="overview" class="mb-8">
      <h1 class="text-4xl font-bold mb-4">Radio</h1>
      <p class="text-gray-600 text-lg leading-relaxed">
        A radio button component for selecting a single option from a group of mutually exclusive choices
        with customizable styling and accessibility features.
      </p>
    </div>

    <!-- Installation -->
    <section id="installation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Installation</h2>
      <div class="bg-gray-900 text-white p-4 rounded-lg">
        <pre><code>import { URadio } from '@/components'</code></pre>
      </div>
    </section>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Basic Usage</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Radio group for selecting one option</h3>
        <div class="space-y-3">
          <URadio v-model="basicValue" value="option1" label="Option 1" />
          <URadio v-model="basicValue" value="option2" label="Option 2" />
          <URadio v-model="basicValue" value="option3" label="Option 3" />
        </div>
        <div class="mt-4 text-sm text-gray-500">
          Selected: {{ basicValue || 'None' }}
        </div>
      </div>
    </section>

    <!-- Sizes -->
    <section id="sizes" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Sizes</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Available size variants</h3>
        <div class="space-y-4">
          <div>
            <h4 class="text-sm font-medium mb-2">Extra Small</h4>
            <div class="space-y-2">
              <URadio v-model="sizeXsValue" value="xs1" size="xs" label="Extra Small Option 1" />
              <URadio v-model="sizeXsValue" value="xs2" size="xs" label="Extra Small Option 2" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Small</h4>
            <div class="space-y-2">
              <URadio v-model="sizeSmValue" value="sm1" size="sm" label="Small Option 1" />
              <URadio v-model="sizeSmValue" value="sm2" size="sm" label="Small Option 2" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Medium (Default)</h4>
            <div class="space-y-2">
              <URadio v-model="sizeMdValue" value="md1" size="md" label="Medium Option 1" />
              <URadio v-model="sizeMdValue" value="md2" size="md" label="Medium Option 2" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Large</h4>
            <div class="space-y-2">
              <URadio v-model="sizeLgValue" value="lg1" size="lg" label="Large Option 1" />
              <URadio v-model="sizeLgValue" value="lg2" size="lg" label="Large Option 2" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Extra Large</h4>
            <div class="space-y-2">
              <URadio v-model="sizeXlValue" value="xl1" size="xl" label="Extra Large Option 1" />
              <URadio v-model="sizeXlValue" value="xl2" size="xl" label="Extra Large Option 2" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Colors -->
    <section id="colors" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Colors</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different color themes</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 class="text-sm font-medium mb-2">Primary</h4>
            <div class="space-y-2">
              <URadio v-model="colorPrimary" value="primary1" color="primary" label="Primary Option 1" />
              <URadio v-model="colorPrimary" value="primary2" color="primary" label="Primary Option 2" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Secondary</h4>
            <div class="space-y-2">
              <URadio v-model="colorSecondary" value="secondary1" color="secondary" label="Secondary Option 1" />
              <URadio v-model="colorSecondary" value="secondary2" color="secondary" label="Secondary Option 2" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Success</h4>
            <div class="space-y-2">
              <URadio v-model="colorSuccess" value="success1" color="success" label="Success Option 1" />
              <URadio v-model="colorSuccess" value="success2" color="success" label="Success Option 2" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Warning</h4>
            <div class="space-y-2">
              <URadio v-model="colorWarning" value="warning1" color="warning" label="Warning Option 1" />
              <URadio v-model="colorWarning" value="warning2" color="warning" label="Warning Option 2" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Error</h4>
            <div class="space-y-2">
              <URadio v-model="colorError" value="error1" color="error" label="Error Option 1" />
              <URadio v-model="colorError" value="error2" color="error" label="Error Option 2" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Gray</h4>
            <div class="space-y-2">
              <URadio v-model="colorGray" value="gray1" color="gray" label="Gray Option 1" />
              <URadio v-model="colorGray" value="gray2" color="gray" label="Gray Option 2" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- States -->
    <section id="states" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">States</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different radio button states</h3>
        <div class="space-y-4">
          <div>
            <h4 class="text-sm font-medium mb-2">Normal State</h4>
            <div class="space-y-2">
              <URadio v-model="stateNormal" value="normal1" label="Normal Option 1" />
              <URadio v-model="stateNormal" value="normal2" label="Normal Option 2" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Disabled State</h4>
            <div class="space-y-2">
              <URadio v-model="stateDisabled" value="disabled1" disabled label="Disabled Option 1" />
              <URadio v-model="stateDisabled" value="disabled2" disabled label="Disabled Option 2 (Selected)" />
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Readonly State</h4>
            <div class="space-y-2">
              <URadio v-model="stateReadonly" value="readonly1" readonly label="Readonly Option 1" />
              <URadio v-model="stateReadonly" value="readonly2" readonly label="Readonly Option 2 (Selected)" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Validation -->
    <section id="validation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Validation</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Validation states with error messages</h3>
        <div class="space-y-6">
          <div>
            <h4 class="text-sm font-medium mb-2">Required Selection</h4>
            <div class="space-y-2">
              <URadio v-model="validationRequired" value="req1" label="Required Option 1" required />
              <URadio v-model="validationRequired" value="req2" label="Required Option 2" required />
            </div>
            <div v-if="!validationRequired" class="text-sm text-red-500 mt-1">
              Please select an option
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Valid Selection</h4>
            <div class="space-y-2">
              <URadio v-model="validationValid" value="valid1" label="Valid Option 1" valid />
              <URadio v-model="validationValid" value="valid2" label="Valid Option 2" valid />
            </div>
            <div class="text-sm text-green-500 mt-1">Good choice!</div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Error State</h4>
            <div class="space-y-2">
              <URadio v-model="validationError" value="error1" label="Error Option 1" error />
              <URadio v-model="validationError" value="error2" label="Error Option 2" error />
            </div>
            <div class="text-sm text-red-500 mt-1">There is an error with this selection</div>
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
                <td class="border border-gray-300 px-4 py-2 font-mono">modelValue</td>
                <td class="border border-gray-300 px-4 py-2">any</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">The selected value (v-model)</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">value</td>
                <td class="border border-gray-300 px-4 py-2">any</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">The value of this radio button</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">label</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Radio button label text</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">name</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Name attribute for the radio group</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">disabled</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Disable the radio button</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">readonly</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Make radio button readonly</td>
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
                <td class="border border-gray-300 px-4 py-2">Radio button size</td>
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
                <td class="border border-gray-300 px-4 py-2 font-mono">valid</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Show valid state</td>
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
              <td class="border border-gray-300 px-4 py-2">any</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when selection changes</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">change</td>
              <td class="border border-gray-300 px-4 py-2">any</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when value changes</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">focus</td>
              <td class="border border-gray-300 px-4 py-2">FocusEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when radio receives focus</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">blur</td>
              <td class="border border-gray-300 px-4 py-2">FocusEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when radio loses focus</td>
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
          </tbody>
        </table>
      </div>
    </section>

    <!-- Examples -->
    <section id="examples" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Advanced Examples</h2>
      <div class="space-y-8">
        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Payment Method Selection</h3>
          <p class="text-gray-600 mb-4">Real-world example with descriptive options</p>
          <div class="space-y-3">
            <URadio v-model="paymentMethod" value="credit" label="Credit Card" />
            <URadio v-model="paymentMethod" value="debit" label="Debit Card" />
            <URadio v-model="paymentMethod" value="paypal" label="PayPal" />
            <URadio v-model="paymentMethod" value="bank" label="Bank Transfer" />
          </div>
          <div class="mt-4 text-sm text-gray-500">
            Selected payment method: {{ paymentMethod || 'None' }}
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Priority Level Selection</h3>
          <p class="text-gray-600 mb-4">Radio buttons with different colors for context</p>
          <div class="space-y-3">
            <URadio v-model="priority" value="low" color="success" label="Low Priority" />
            <URadio v-model="priority" value="medium" color="warning" label="Medium Priority" />
            <URadio v-model="priority" value="high" color="error" label="High Priority" />
            <URadio v-model="priority" value="urgent" color="error" label="Urgent" />
          </div>
          <div class="mt-4 text-sm text-gray-500">
            Selected priority: {{ priority || 'None' }}
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Custom Label Content</h3>
          <p class="text-gray-600 mb-4">Using slots for rich label content</p>
          <div class="space-y-4">
            <URadio v-model="plan" value="basic" size="lg">
              <div class="ml-2">
                <div class="font-medium">Basic Plan</div>
                <div class="text-sm text-gray-500">$9/month - Up to 10 projects</div>
              </div>
            </URadio>
            <URadio v-model="plan" value="pro" size="lg" color="primary">
              <div class="ml-2">
                <div class="font-medium">Pro Plan</div>
                <div class="text-sm text-gray-500">$29/month - Up to 100 projects</div>
              </div>
            </URadio>
            <URadio v-model="plan" value="enterprise" size="lg" color="secondary">
              <div class="ml-2">
                <div class="font-medium">Enterprise Plan</div>
                <div class="text-sm text-gray-500">$99/month - Unlimited projects</div>
              </div>
            </URadio>
          </div>
          <div class="mt-4 text-sm text-gray-500">
            Selected plan: {{ plan || 'None' }}
          </div>
        </div>
      </div>
    </section>

    <!-- Accessibility -->
    <section id="accessibility" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Accessibility</h2>
      <div class="prose prose-gray max-w-none">
        <ul class="space-y-2">
          <li><strong>ARIA Support:</strong> Proper radio role and ARIA states</li>
          <li><strong>Keyboard Navigation:</strong> Arrow keys to navigate within group, Space/Enter to select</li>
          <li><strong>Screen Reader:</strong> Announces label, group, and selection state</li>
          <li><strong>Focus Management:</strong> Focus moves between radio buttons in group</li>
          <li><strong>Label Association:</strong> Proper label-input relationships</li>
          <li><strong>Group Semantics:</strong> Related radio buttons are grouped semantically</li>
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
              <li>Use for mutually exclusive options</li>
              <li>Provide clear, descriptive labels</li>
              <li>Group related options together</li>
              <li>Consider default selections</li>
              <li>Use consistent naming conventions</li>
              <li>Test with keyboard navigation</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-red-700 mb-2">✗ Don't</h4>
            <ul class="space-y-1 text-sm">
              <li>Use for multiple selections (use checkboxes)</li>
              <li>Make labels too long or unclear</li>
              <li>Use single radio buttons</li>
              <li>Forget to group related options</li>
              <li>Ignore validation feedback</li>
              <li>Make clickable areas too small</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { URadio } from '@/index'

// Basic values
const basicValue = ref('option2')

// Size values
const sizeXsValue = ref('xs1')
const sizeSmValue = ref('sm2')
const sizeMdValue = ref('md1')
const sizeLgValue = ref('lg2')
const sizeXlValue = ref('xl1')

// Color values
const colorPrimary = ref('primary1')
const colorSecondary = ref('')
const colorSuccess = ref('success2')
const colorWarning = ref('')
const colorError = ref('error1')
const colorGray = ref('gray2')

// State values
const stateNormal = ref('normal1')
const stateDisabled = ref('disabled2')
const stateReadonly = ref('readonly2')

// Validation values
const validationRequired = ref('')
const validationValid = ref('valid1')
const validationError = ref('')

// Example values
const paymentMethod = ref('credit')
const priority = ref('medium')
const plan = ref('pro')
</script>