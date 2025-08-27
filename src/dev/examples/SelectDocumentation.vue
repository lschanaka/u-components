<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
    <!-- Component Header -->
    <div id="overview" class="mb-8">
      <h1 class="text-4xl font-bold mb-4">Select</h1>
      <p class="text-gray-600 text-lg leading-relaxed">
        A versatile select component with single and multiple selection modes, search functionality,
        and customizable styling options for dropdown menus.
      </p>
    </div>

    <!-- Installation -->
    <section id="installation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Installation</h2>
      <div class="bg-gray-900 text-white p-4 rounded-lg">
        <pre><code>import { USelect } from '@/components'</code></pre>
      </div>
    </section>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Basic Usage</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Simple select with array of options</h3>
        <div class="max-w-md">
          <USelect
            v-model="basicValue"
            :options="basicOptions"
            label="Choose Framework"
            placeholder="Select a framework..."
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
          <USelect v-model="xsValue" :options="basicOptions" size="xs" label="Extra Small" />
          <USelect v-model="smValue" :options="basicOptions" size="sm" label="Small" />
          <USelect v-model="mdValue" :options="basicOptions" size="md" label="Medium (default)" />
          <USelect v-model="lgValue" :options="basicOptions" size="lg" label="Large" />
          <USelect v-model="xlValue" :options="basicOptions" size="xl" label="Extra Large" />
        </div>
      </div>
    </section>

    <!-- Variants -->
    <section id="variants" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Variants</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different visual styles</h3>
        <div class="space-y-4 max-w-md">
          <USelect v-model="outlineVariant" :options="basicOptions" variant="outline" label="Outline (default)" />
          <USelect v-model="filledVariant" :options="basicOptions" variant="filled" label="Filled" />
          <USelect v-model="softVariant" :options="basicOptions" variant="soft" color="primary" label="Soft" />
          <USelect v-model="ghostVariant" :options="basicOptions" variant="ghost" label="Ghost" />
        </div>
      </div>
    </section>

    <!-- Colors -->
    <section id="colors" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Colors</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different color themes</h3>
        <div class="space-y-4 max-w-md">
          <USelect v-model="primaryColor" :options="basicOptions" color="primary" label="Primary" />
          <USelect v-model="successColor" :options="basicOptions" color="success" label="Success" />
          <USelect v-model="warningColor" :options="basicOptions" color="warning" label="Warning" />
          <USelect v-model="errorColor" :options="basicOptions" color="error" label="Error" />
          <USelect v-model="grayColor" :options="basicOptions" color="gray" label="Gray" />
        </div>
      </div>
    </section>

    <!-- States -->
    <section id="states" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">States</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different component states</h3>
        <div class="space-y-4 max-w-md">
          <USelect v-model="normalState" :options="basicOptions" label="Normal State" />
          <USelect v-model="disabledState" :options="basicOptions" label="Disabled State" disabled />
          <USelect v-model="readonlyState" :options="basicOptions" label="Readonly State" readonly />
          <USelect v-model="loadingState" :options="basicOptions" label="Loading State" loading />
        </div>
      </div>
    </section>

    <!-- Validation -->
    <section id="validation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Validation</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Validation states with messages</h3>
        <div class="space-y-4 max-w-md">
          <USelect 
            v-model="validValue"
            :options="basicOptions"
            label="Valid Selection"
            valid
            helperText="Great choice!"
          />
          <USelect 
            v-model="errorValue"
            :options="basicOptions"
            label="Required Field"
            error="Please select a framework"
            required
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
                <td class="border border-gray-300 px-4 py-2 font-mono">placeholder</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Placeholder text</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">multiple</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Allow multiple selections</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">searchable</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Enable search functionality</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">clearable</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">true</td>
                <td class="border border-gray-300 px-4 py-2">Show clear button</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">size</td>
                <td class="border border-gray-300 px-4 py-2">xs | sm | md | lg | xl</td>
                <td class="border border-gray-300 px-4 py-2">md</td>
                <td class="border border-gray-300 px-4 py-2">Component size</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">color</td>
                <td class="border border-gray-300 px-4 py-2">primary | success | warning | error | gray</td>
                <td class="border border-gray-300 px-4 py-2">primary</td>
                <td class="border border-gray-300 px-4 py-2">Color theme</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">variant</td>
                <td class="border border-gray-300 px-4 py-2">outline | filled | soft | ghost</td>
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
              <td class="border border-gray-300 px-4 py-2 font-mono">change</td>
              <td class="border border-gray-300 px-4 py-2">any | any[]</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when value changes</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">open</td>
              <td class="border border-gray-300 px-4 py-2">-</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when dropdown opens</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">close</td>
              <td class="border border-gray-300 px-4 py-2">-</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when dropdown closes</td>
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
              <td class="border border-gray-300 px-4 py-2">Content to prepend to the select</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">append</td>
              <td class="border border-gray-300 px-4 py-2">-</td>
              <td class="border border-gray-300 px-4 py-2">Content to append to the select</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">option</td>
              <td class="border border-gray-300 px-4 py-2">option, index, selected</td>
              <td class="border border-gray-300 px-4 py-2">Custom option template</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">empty</td>
              <td class="border border-gray-300 px-4 py-2">-</td>
              <td class="border border-gray-300 px-4 py-2">Content when no options available</td>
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
          <p class="text-gray-600 mb-4">Select multiple options with tags</p>
          <div class="max-w-md">
            <USelect
              v-model="multipleValue"
              :options="basicOptions"
              label="Multiple Frameworks"
              multiple
              placeholder="Select multiple frameworks..."
            />
          </div>
          <div class="mt-3 text-sm text-gray-500">
            Selected: {{ Array.isArray(multipleValue) ? multipleValue.join(', ') : 'None' }}
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Searchable Select</h3>
          <p class="text-gray-600 mb-4">Enable search functionality for large option lists</p>
          <div class="max-w-md">
            <USelect
              v-model="searchableValue"
              :options="countries"
              label="Choose Country"
              searchable
              placeholder="Search countries..."
            />
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Object Options</h3>
          <p class="text-gray-600 mb-4">Complex options with custom display</p>
          <div class="max-w-md">
            <USelect
              v-model="objectValue"
              :options="complexOptions"
              label="Choose Technology"
              optionLabel="name"
              optionValue="id"
              placeholder="Select technology..."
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
          <li><strong>ARIA Support:</strong> Full listbox implementation with proper ARIA attributes</li>
          <li><strong>Keyboard Navigation:</strong> Arrow keys for navigation, Enter/Space to select, Escape to close</li>
          <li><strong>Screen Reader:</strong> Announces options and selection changes</li>
          <li><strong>Focus Management:</strong> Proper focus handling in dropdown</li>
          <li><strong>Label Association:</strong> Proper labeling for form controls</li>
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
              <li>Use clear, descriptive option labels</li>
              <li>Provide helpful placeholder text</li>
              <li>Enable search for long option lists</li>
              <li>Group related options when appropriate</li>
              <li>Use consistent option ordering</li>
              <li>Handle loading and error states</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-red-700 mb-2">✗ Don't</h4>
            <ul class="space-y-1 text-sm">
              <li>Use select for binary choices (use radio/checkbox)</li>
              <li>Include too many options without search</li>
              <li>Use vague or duplicate option labels</li>
              <li>Forget to handle empty states</li>
              <li>Make required fields unclear</li>
              <li>Override standard keyboard behaviors</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { USelect } from '@/index'

// Basic options
const basicOptions = ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js']

// Countries for searchable example
const countries = [
  'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Australia', 'Austria', 'Bangladesh', 'Belgium', 
  'Brazil', 'Bulgaria', 'Canada', 'Chile', 'China', 'Colombia', 'Denmark', 'Egypt', 'Finland', 
  'France', 'Germany', 'Greece', 'India', 'Indonesia', 'Italy', 'Japan', 'Mexico', 'Netherlands', 
  'Norway', 'Pakistan', 'Poland', 'Portugal', 'Russia', 'South Africa', 'Spain', 'Sweden', 
  'Switzerland', 'Turkey', 'Ukraine', 'United Kingdom', 'United States'
]

// Complex options
const complexOptions = [
  { id: 1, name: 'Vue.js', category: 'Framework' },
  { id: 2, name: 'React', category: 'Library' },
  { id: 3, name: 'Angular', category: 'Framework' },
  { id: 4, name: 'Svelte', category: 'Compiler' },
  { id: 5, name: 'Solid.js', category: 'Library' }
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
const searchableValue = ref('')
const objectValue = ref('')
</script>