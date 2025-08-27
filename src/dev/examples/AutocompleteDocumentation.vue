<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
    <!-- Component Header -->
    <div id="overview" class="mb-8">
      <h1 class="text-4xl font-bold mb-4">Autocomplete</h1>
      <p class="text-gray-600 text-lg leading-relaxed">
        An intelligent autocomplete component with search, filtering, multiple selection, and validation
        that provides seamless user experience for data entry.
      </p>
    </div>

    <!-- Installation -->
    <section id="installation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Installation</h2>
      <div class="bg-gray-900 text-white p-4 rounded-lg">
        <pre><code>import { UAutocomplete } from '@/components'</code></pre>
      </div>
    </section>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Basic Usage</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Simple autocomplete with array of options</h3>
        <div class="max-w-md">
          <UAutocomplete
            v-model="basicValue"
            :options="basicOptions"
            label="Choose Framework"
            placeholder="Search frameworks..."
          />
        </div>
        <div class="mt-3 text-sm text-gray-500">Selected: {{ basicValue || 'None' }}</div>
      </div>
    </section>

    <!-- Sizes -->
    <section id="sizes" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Sizes</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Available size variants: xs, sm, md, lg, xl</h3>
        <div class="space-y-4 max-w-md">
          <UAutocomplete v-model="xsValue" :options="basicOptions" size="xs" label="Extra Small" />
          <UAutocomplete v-model="smValue" :options="basicOptions" size="sm" label="Small" />
          <UAutocomplete v-model="mdValue" :options="basicOptions" size="md" label="Medium (default)" />
          <UAutocomplete v-model="lgValue" :options="basicOptions" size="lg" label="Large" />
          <UAutocomplete v-model="xlValue" :options="basicOptions" size="xl" label="Extra Large" />
        </div>
      </div>
    </section>

    <!-- Variants -->
    <section id="variants" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Variants</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different visual styles: outline, filled, soft, ghost, solid, text</h3>
        <div class="space-y-4 max-w-md">
          <UAutocomplete v-model="outlineVariant" :options="basicOptions" variant="outline" label="Outline (default)" />
          <UAutocomplete v-model="filledVariant" :options="basicOptions" variant="filled" label="Filled" />
          <UAutocomplete v-model="softVariant" :options="basicOptions" variant="soft" color="primary" label="Soft" />
          <UAutocomplete v-model="ghostVariant" :options="basicOptions" variant="ghost" label="Ghost" />
          <UAutocomplete v-model="solidVariant" :options="basicOptions" variant="solid" color="primary" label="Solid" />
          <UAutocomplete v-model="textVariant" :options="basicOptions" variant="text" label="Text" />
        </div>
      </div>
    </section>

    <!-- Colors -->
    <section id="colors" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Colors</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different color themes for focus states</h3>
        <div class="space-y-4 max-w-md">
          <UAutocomplete v-model="primaryColor" :options="basicOptions" color="primary" label="Primary" />
          <UAutocomplete v-model="successColor" :options="basicOptions" color="success" label="Success" />
          <UAutocomplete v-model="warningColor" :options="basicOptions" color="warning" label="Warning" />
          <UAutocomplete v-model="errorColor" :options="basicOptions" color="error" label="Error" />
          <UAutocomplete v-model="grayColor" :options="basicOptions" color="gray" label="Gray" />
        </div>
      </div>
    </section>

    <!-- States -->
    <section id="states" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">States</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different states: disabled, readonly, loading</h3>
        <div class="space-y-4 max-w-md">
          <UAutocomplete v-model="normalState" :options="basicOptions" label="Normal State" />
          <UAutocomplete v-model="disabledState" :options="basicOptions" label="Disabled State" disabled />
          <UAutocomplete v-model="readonlyState" :options="basicOptions" label="Readonly State" readonly />
          <UAutocomplete v-model="loadingState" :options="basicOptions" label="Loading State" loading />
        </div>
      </div>
    </section>

    <!-- Validation -->
    <section id="validation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Validation</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Success, error states with validation icons and messages</h3>
        <div class="space-y-4 max-w-md">
          <UAutocomplete 
            v-model="validValue"
            :options="basicOptions"
            label="Valid Selection"
            valid
            helperText="Great choice!"
          />
          <UAutocomplete 
            v-model="errorValue"
            :options="basicOptions"
            label="Required Field"
            error="Please select a framework"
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
                <td class="border border-gray-300 px-4 py-2">any | any[]</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">The selected value(s) (v-model)</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">options</td>
                <td class="border border-gray-300 px-4 py-2">any[]</td>
                <td class="border border-gray-300 px-4 py-2">[]</td>
                <td class="border border-gray-300 px-4 py-2">Array of options to choose from</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">label</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Input label text</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">multiple</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Allow multiple selections</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">size</td>
                <td class="border border-gray-300 px-4 py-2">xs | sm | md | lg | xl</td>
                <td class="border border-gray-300 px-4 py-2">md</td>
                <td class="border border-gray-300 px-4 py-2">Component size</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">color</td>
                <td class="border border-gray-300 px-4 py-2">primary | success | warning | error | gray</td>
                <td class="border border-gray-300 px-4 py-2">primary</td>
                <td class="border border-gray-300 px-4 py-2">Focus color theme</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">variant</td>
                <td class="border border-gray-300 px-4 py-2">outline | filled | soft | ghost | solid | text</td>
                <td class="border border-gray-300 px-4 py-2">outline</td>
                <td class="border border-gray-300 px-4 py-2">Visual style variant</td>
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
              <td class="border border-gray-300 px-4 py-2">any | any[]</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when selection changes</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">search</td>
              <td class="border border-gray-300 px-4 py-2">string</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when user types in search</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">select</td>
              <td class="border border-gray-300 px-4 py-2">any</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when option is selected</td>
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
              <td class="border border-gray-300 px-4 py-2 font-mono">prepend</td>
              <td class="border border-gray-300 px-4 py-2">-</td>
              <td class="border border-gray-300 px-4 py-2">Content to show before the input</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">option</td>
              <td class="border border-gray-300 px-4 py-2">option, index, selected, highlighted</td>
              <td class="border border-gray-300 px-4 py-2">Custom option template</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">no-results</td>
              <td class="border border-gray-300 px-4 py-2">-</td>
              <td class="border border-gray-300 px-4 py-2">Content when no options match search</td>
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
          <h3 class="font-medium mb-4">Multiple Selection</h3>
          <p class="text-gray-600 mb-4">Select multiple options with chips</p>
          <div class="max-w-md">
            <UAutocomplete
              v-model="multipleValue"
              :options="basicOptions"
              label="Multiple Frameworks"
              multiple
              chips
              closableChips
              placeholder="Search and select multiple..."
            />
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Object Options</h3>
          <p class="text-gray-600 mb-4">Complex options with labels and descriptions</p>
          <div class="max-w-md">
            <UAutocomplete
              v-model="objectValue"
              :options="complexOptions"
              label="Choose Technology"
              optionLabel="name"
              optionValue="id"
              optionDescription="description"
              placeholder="Search technologies..."
            />
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Custom Filter Function</h3>
          <p class="text-gray-600 mb-4">Custom filtering logic for complex searches</p>
          <div class="max-w-md">
            <UAutocomplete
              v-model="customFilterValue"
              :options="complexOptions"
              :filterFunction="customFilterFunction"
              label="Smart Search"
              optionLabel="name"
              optionValue="id"
              placeholder="Try 'fast' or 'component'..."
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Accessibility -->
    <section id="accessibility" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Accessibility</h2>
      <div class="prose prose-gray max-w-none">
        <ul class="space-y-2">
          <li><strong>ARIA Support:</strong> Full combobox implementation with proper ARIA attributes</li>
          <li><strong>Keyboard Navigation:</strong> Arrow keys for navigation, Enter to select, Escape to close</li>
          <li><strong>Screen Reader:</strong> Announces options and selection changes</li>
          <li><strong>Focus Management:</strong> Proper focus handling in dropdown</li>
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
              <li>Use descriptive labels and option text</li>
              <li>Implement proper loading states</li>
              <li>Provide helpful no-results messaging</li>
              <li>Use appropriate option limits for performance</li>
              <li>Test with keyboard navigation</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-red-700 mb-2">✗ Don't</h4>
            <ul class="space-y-1 text-sm">
              <li>Load too many options at once</li>
              <li>Use autocomplete for simple selections</li>
              <li>Forget to handle empty states</li>
              <li>Make search too restrictive</li>
              <li>Override accessibility features</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UAutocomplete } from '@/index'

// Basic options
const basicOptions = ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js']

// Complex options
const complexOptions = [
  { id: 1, name: 'Vue.js', description: 'Progressive JavaScript framework', category: 'framework', performance: 'fast' },
  { id: 2, name: 'React', description: 'JavaScript library for building user interfaces', category: 'library', performance: 'fast' },
  { id: 3, name: 'Angular', description: 'Platform for building mobile and desktop web applications', category: 'framework', performance: 'medium' },
  { id: 4, name: 'Svelte', description: 'Cybernetically enhanced web apps', category: 'compiler', performance: 'fast' },
  { id: 5, name: 'Solid.js', description: 'Simple and performant reactivity for building user interfaces', category: 'library', performance: 'fast' }
]

// Reactive values
const basicValue = ref('')
const xsValue = ref('')
const smValue = ref('')
const mdValue = ref('')
const lgValue = ref('')
const xlValue = ref('')
const outlineVariant = ref('')
const filledVariant = ref('')
const softVariant = ref('')
const ghostVariant = ref('')
const solidVariant = ref('')
const textVariant = ref('')
const primaryColor = ref('')
const successColor = ref('')
const warningColor = ref('')
const errorColor = ref('')
const grayColor = ref('')
const normalState = ref('')
const disabledState = ref('React')
const readonlyState = ref('Vue.js')
const loadingState = ref('')
const validValue = ref('Vue.js')
const errorValue = ref('')
const multipleValue = ref(['Vue.js', 'React'])
const objectValue = ref('')
const customFilterValue = ref('')

// Custom filter function
function customFilterFunction(option: any, query: string): boolean {
  if (!query || typeof query !== 'string') return true
  
  const searchTerm = query.toLowerCase()
  const name = option.name.toLowerCase()
  const description = option.description.toLowerCase()
  const category = option.category.toLowerCase()
  const performance = option.performance.toLowerCase()
  
  return name.includes(searchTerm) || 
         description.includes(searchTerm) || 
         category.includes(searchTerm) ||
         performance.includes(searchTerm)
}
</script>