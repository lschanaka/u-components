<template>
  <div class="space-y-8">
    <!-- Basic Usage -->
    <ComponentExample
      title="Basic Usage"
      description="Simple autocomplete with predefined options"
      :code="basicCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <UAutocomplete
            v-model="frameworkValue"
            :options="frameworks"
            label="Choose Framework"
            placeholder="Search frameworks..."
          />
          <p class="text-sm text-gray-600 mt-2">Selected: <code class="bg-gray-100 px-2 py-1 rounded">{{ frameworkValue || 'none' }}</code></p>
        </div>
        <div>
          <UAutocomplete
            v-model="countryValue"
            :options="countries"
            label="Select Country"
            placeholder="Search countries..."
            allow-create
          />
          <p class="text-sm text-gray-600 mt-2">Selected: <code class="bg-gray-100 px-2 py-1 rounded">{{ countryValue || 'none' }}</code></p>
        </div>
      </div>
    </ComponentExample>

    <!-- Interactive Demo -->
    <ComponentExample
      title="Interactive Demo"
      description="Explore different autocomplete configurations"
      :code="interactiveCode"
    >
      <div class="space-y-6">
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <UAutocomplete
                v-model="demoValue"
                :options="demoOptions"
                :label="demoLabel"
                :placeholder="demoPlaceholder"
                :disabled="isDisabled"
                :readonly="isReadonly"
                :clearable="isClearable"
                :allow-create="allowCreate"
                :multiple="isMultiple"
                :error="showError ? 'Please select a valid option' : ''"
                :hint="showHint ? 'Start typing to see suggestions' : ''"
              />
            </div>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Options Type</label>
                <select v-model="selectedOptionsType" class="w-full border border-gray-300 rounded-md px-3 py-2">
                  <option value="programming">Programming Languages</option>
                  <option value="colors">Colors</option>
                  <option value="cities">Cities</option>
                  <option value="animals">Animals</option>
                </select>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <label class="flex items-center">
                  <input type="checkbox" v-model="isDisabled" class="mr-2">
                  <span class="text-sm">Disabled</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isReadonly" class="mr-2">
                  <span class="text-sm">Readonly</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isClearable" class="mr-2">
                  <span class="text-sm">Clearable</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="allowCreate" class="mr-2">
                  <span class="text-sm">Allow Create</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isMultiple" class="mr-2">
                  <span class="text-sm">Multiple</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showError" class="mr-2">
                  <span class="text-sm">Show Error</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showHint" class="mr-2">
                  <span class="text-sm">Show Hint</span>
                </label>
              </div>
            </div>
          </div>
          <div class="mt-4 p-4 bg-gray-50 rounded-lg">
            <p class="text-sm font-medium text-gray-700 mb-2">Current State:</p>
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>Value: <code class="bg-white px-2 py-1 rounded">{{ JSON.stringify(demoValue) || 'null' }}</code></div>
              <div>Options: <code class="bg-white px-2 py-1 rounded">{{ selectedOptionsType }}</code></div>
              <div>Multiple: <code class="bg-white px-2 py-1 rounded">{{ isMultiple }}</code></div>
              <div>Allow Create: <code class="bg-white px-2 py-1 rounded">{{ allowCreate }}</code></div>
            </div>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Real-world Examples -->
    <ComponentExample
      title="Real-world Examples"
      description="Common patterns for search and selection interfaces"
      :code="realWorldCode"
    >
      <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <!-- User Search -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">User Search</h4>
          <div class="space-y-4">
            <UAutocomplete
              v-model="selectedUser"
              :options="users"
              option-label="name"
              option-value="id"
              label="Assign to User"
              placeholder="Search users..."
              clearable
            >
              <template #option="{ option }">
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span class="text-sm font-medium text-primary-600">{{ option.name.charAt(0) }}</span>
                  </div>
                  <div>
                    <div class="font-medium">{{ option.name }}</div>
                    <div class="text-sm text-gray-500">{{ option.email }}</div>
                  </div>
                </div>
              </template>
            </UAutocomplete>
            <p class="text-sm text-gray-600">Selected: <code class="bg-gray-100 px-2 py-1 rounded">{{ selectedUser || 'none' }}</code></p>
          </div>
        </div>

        <!-- Tag Input -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Tag Management</h4>
          <div class="space-y-4">
            <UAutocomplete
              v-model="selectedTags"
              :options="availableTags"
              label="Tags"
              placeholder="Add tags..."
              multiple
              allow-create
              clearable
            />
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="tag in selectedTags" 
                :key="tag"
                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
              >
                {{ tag }}
                <button 
                  @click="removeTag(tag)"
                  class="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full text-primary-400 hover:bg-primary-200 hover:text-primary-600"
                >
                  ×
                </button>
              </span>
            </div>
          </div>
        </div>

        <!-- Location Search -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Location Search</h4>
          <div class="space-y-4">
            <UAutocomplete
              v-model="selectedLocation"
              :options="locations"
              option-label="full"
              option-value="id"
              label="Select Location"
              placeholder="Search cities, states, countries..."
              clearable
            >
              <template #option="{ option }">
                <div class="flex items-center space-x-2">
                  <span class="text-2xl">{{ option.flag }}</span>
                  <div>
                    <div class="font-medium">{{ option.city }}</div>
                    <div class="text-sm text-gray-500">{{ option.state }}, {{ option.country }}</div>
                  </div>
                </div>
              </template>
            </UAutocomplete>
            <p class="text-sm text-gray-600">Selected: <code class="bg-gray-100 px-2 py-1 rounded">{{ selectedLocation || 'none' }}</code></p>
          </div>
        </div>

        <!-- Product Search -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Product Search</h4>
          <div class="space-y-4">
            <UAutocomplete
              v-model="selectedProduct"
              :options="products"
              option-label="name"
              option-value="id"
              label="Select Product"
              placeholder="Search products..."
              clearable
            >
              <template #option="{ option }">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center">
                    <span class="text-xs text-gray-500">IMG</span>
                  </div>
                  <div>
                    <div class="font-medium">{{ option.name }}</div>
                    <div class="text-sm text-gray-500">${{ option.price }} • {{ option.category }}</div>
                  </div>
                </div>
              </template>
            </UAutocomplete>
            <p class="text-sm text-gray-600">Selected: <code class="bg-gray-100 px-2 py-1 rounded">{{ selectedProduct || 'none' }}</code></p>
          </div>
        </div>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UAutocomplete } from '@/index'

// Basic examples
const frameworkValue = ref('')
const countryValue = ref('')
const frameworks = ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js', 'Qwik', 'Alpine.js']
const countries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Italy', 'Spain', 'Australia', 'Japan', 'South Korea']

// Interactive demo
const demoValue = ref('')
const selectedOptionsType = ref('programming')
const isDisabled = ref(false)
const isReadonly = ref(false)
const isClearable = ref(true)
const allowCreate = ref(false)
const isMultiple = ref(false)
const showError = ref(false)
const showHint = ref(true)

const optionSets = {
  programming: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'Swift', 'Kotlin'],
  colors: ['Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Orange', 'Pink', 'Cyan', 'Magenta', 'Lime'],
  cities: ['New York', 'London', 'Tokyo', 'Paris', 'Sydney', 'Berlin', 'Amsterdam', 'Toronto', 'Barcelona', 'Rome'],
  animals: ['Dog', 'Cat', 'Lion', 'Tiger', 'Elephant', 'Giraffe', 'Zebra', 'Panda', 'Koala', 'Penguin']
}

const demoOptions = computed(() => optionSets[selectedOptionsType.value] || [])
const demoLabel = computed(() => `Select ${selectedOptionsType.value.charAt(0).toUpperCase() + selectedOptionsType.value.slice(1)}`)
const demoPlaceholder = computed(() => `Search ${selectedOptionsType.value}...`)

// Real-world examples
const selectedUser = ref('')
const selectedTags = ref([])
const selectedLocation = ref('')
const selectedProduct = ref('')

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com' }
]

const availableTags = ['Frontend', 'Backend', 'Vue.js', 'React', 'Node.js', 'TypeScript', 'JavaScript', 'CSS', 'HTML', 'Design', 'UX', 'UI', 'API', 'Database']

const locations = [
  { id: 1, city: 'New York', state: 'NY', country: 'USA', flag: '🇺🇸', full: 'New York, NY, USA' },
  { id: 2, city: 'London', state: 'England', country: 'UK', flag: '🇬🇧', full: 'London, England, UK' },
  { id: 3, city: 'Tokyo', state: 'Tokyo', country: 'Japan', flag: '🇯🇵', full: 'Tokyo, Tokyo, Japan' },
  { id: 4, city: 'Paris', state: 'Île-de-France', country: 'France', flag: '🇫🇷', full: 'Paris, Île-de-France, France' },
  { id: 5, city: 'Sydney', state: 'NSW', country: 'Australia', flag: '🇦🇺', full: 'Sydney, NSW, Australia' }
]

const products = [
  { id: 1, name: 'MacBook Pro', price: 1999, category: 'Laptops' },
  { id: 2, name: 'iPhone 15', price: 999, category: 'Phones' },
  { id: 3, name: 'AirPods Pro', price: 249, category: 'Audio' },
  { id: 4, name: 'iPad Air', price: 599, category: 'Tablets' },
  { id: 5, name: 'Apple Watch', price: 399, category: 'Wearables' }
]

function removeTag(tag: string) {
  const index = selectedTags.value.indexOf(tag)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  }
}

// Code examples
const basicCode = `<UAutocomplete
  v-model="value"
  :options="frameworks"
  label="Choose Framework"
  placeholder="Search frameworks..."
/>

<UAutocomplete
  v-model="country"
  :options="countries"
  label="Select Country"
  placeholder="Search countries..."
  allow-create
/>`

const interactiveCode = `<UAutocomplete
  v-model="value"
  :options="options"
  :label="label"
  :placeholder="placeholder"
  :disabled="disabled"
  :readonly="readonly"
  :clearable="clearable"
  :allow-create="allowCreate"
  :multiple="multiple"
  :error="error"
  :hint="hint"
/>`

const realWorldCode = `<!-- User Search with Custom Template -->
<UAutocomplete
  v-model="selectedUser"
  :options="users"
  option-label="name"
  option-value="id"
  label="Assign to User"
  placeholder="Search users..."
>
  <template #option="{ option }">
    <div class="flex items-center space-x-3">
      <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
        <span class="text-sm font-medium text-primary-600">{{ option.name.charAt(0) }}</span>
      </div>
      <div>
        <div class="font-medium">{{ option.name }}</div>
        <div class="text-sm text-gray-500">{{ option.email }}</div>
      </div>
    </div>
  </template>
</UAutocomplete>

<!-- Multiple Tags with Custom Creation -->
<UAutocomplete
  v-model="tags"
  :options="availableTags"
  label="Tags"
  placeholder="Add tags..."
  multiple
  allow-create
  clearable
/>`
</script>