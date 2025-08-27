<template>
  <div class="space-y-8">
    <ComponentHeader
      title="Autocomplete"
      description="Autocomplete components provide suggestions as users type, enhancing data entry and user experience."
      version="1.0.0"
      status="stable"
      :tags="['Search', 'Filtering', 'Accessible', 'TypeScript']"
    />

    <!-- Usage Section -->
    <section id="usage" class="component-section">
      <h3 class="section-title">Basic Usage</h3>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Simple Autocomplete -->
        <ExampleCard 
          title="Simple Autocomplete" 
          description="Basic autocomplete with string array options"
          :code="simpleAutocompleteCode"
        >
          <UAutocomplete
            v-model="selectedCountry"
            :options="countries"
            placeholder="Search countries..."
            label="Country"
          />
          <p v-if="selectedCountry" class="mt-2 text-sm text-gray-600">
            Selected: {{ selectedCountry }}
          </p>
        </ExampleCard>

        <!-- Object Options -->
        <ExampleCard 
          title="Object Options" 
          description="Autocomplete with object options using custom filter"
          :code="objectAutocompleteCode"
        >
          <UAutocomplete
            v-model="selectedUser"
            :options="users"
            :filter-fn="filterUsers"
            option-label="name"
            option-value="id"
            placeholder="Search users..."
            label="User"
          />
          <p v-if="selectedUser" class="mt-2 text-sm text-gray-600">
            Selected: {{ getUserById(selectedUser)?.name }}
          </p>
        </ExampleCard>

        <!-- Multiple Selection -->
        <ExampleCard 
          title="Multiple Selection" 
          description="Allow selecting multiple values"
          :code="multipleAutocompleteCode"
        >
          <UAutocomplete
            v-model="selectedTags"
            :options="tags"
            multiple
            placeholder="Add tags..."
            label="Tags"
            max-selections="3"
          />
          <div v-if="selectedTags.length" class="mt-2 flex flex-wrap gap-2">
            <span 
              v-for="tag in selectedTags" 
              :key="tag"
              class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
            >
              {{ tag }}
            </span>
          </div>
        </ExampleCard>

        <!-- Custom Template -->
        <ExampleCard 
          title="Custom Templates" 
          description="Customize option display with templates"
          :code="templateAutocompleteCode"
        >
          <UAutocomplete
            v-model="selectedProduct"
            :options="products"
            :filter-fn="filterProducts"
            option-label="name"
            option-value="id"
            placeholder="Search products..."
            label="Product"
          >
            <template #option="{ option }">
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 rounded bg-gray-200 flex items-center justify-center text-xs">
                  {{ option.category.charAt(0).toUpperCase() }}
                </div>
                <div>
                  <div class="font-medium">{{ option.name }}</div>
                  <div class="text-sm text-gray-500">${{ option.price }}</div>
                </div>
              </div>
            </template>
          </UAutocomplete>
        </ExampleCard>
      </div>
    </section>

    <!-- User Records Example -->
    <section id="records" class="component-section">
      <h3 class="section-title">User Records - Best Practices</h3>
      <p class="text-gray-600 mb-6">
        Comprehensive examples for handling complex data structures, records, and objects in autocomplete components.
      </p>
      
      <div class="space-y-6">
        <!-- User Records with Avatar -->
        <ExampleCard 
          title="User Records with Avatar & Details" 
          description="Complete user record handling with avatars, roles, and departments"
          :code="userRecordsCode"
        >
          <div class="space-y-4">
            <UAutocomplete
              v-model="selectedUserRecord"
              :options="userRecords"
              :filter-fn="filterUserRecords"
              option-label="name"
              option-value="id"
              placeholder="Search users by name, email, department..."
              label="Select User"
              min-chars="0"
            >
              <template #option="{ option }">
                <div class="flex items-center space-x-3 p-2">
                  <div class="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium">
                    {{ option.name.split(' ').map(n => n[0]).join('') }}
                  </div>
                  <div class="flex-1">
                    <div class="font-medium text-gray-900">{{ option.name }}</div>
                    <div class="text-sm text-gray-500">{{ option.email }}</div>
                    <div class="text-xs text-gray-400">{{ option.department }} · {{ option.role }}</div>
                  </div>
                  <div class="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                    {{ option.status }}
                  </div>
                </div>
              </template>
            </UAutocomplete>
            
            <!-- Selected User Display -->
            <div v-if="selectedUserRecord" class="p-4 bg-gray-50 rounded-lg">
              <h4 class="font-medium text-gray-900 mb-2">Selected User:</h4>
              <div class="flex items-center space-x-3">
                <div class="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium">
                  {{ getUserRecordById(selectedUserRecord)?.name.split(' ').map(n => n[0]).join('') }}
                </div>
                <div>
                  <div class="font-medium">{{ getUserRecordById(selectedUserRecord)?.name }}</div>
                  <div class="text-sm text-gray-500">{{ getUserRecordById(selectedUserRecord)?.email }}</div>
                  <div class="text-xs text-gray-400">
                    {{ getUserRecordById(selectedUserRecord)?.department }} · 
                    {{ getUserRecordById(selectedUserRecord)?.role }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleCard>
      </div>
    </section>

    <!-- API Section -->
    <section id="api" class="component-section">
      <h3 class="section-title">API Reference</h3>
      
      <div class="space-y-6">
        <!-- Props Table -->
        <ApiTable
          title="Props"
          :columns="[
            { key: 'name', label: 'Name' },
            { key: 'type', label: 'Type' },
            { key: 'default', label: 'Default' },
            { key: 'description', label: 'Description' }
          ]"
          :items="autocompletePropsData"
        />
        
        <!-- Events Table -->
        <ApiTable
          title="Events"
          :columns="[
            { key: 'name', label: 'Name' },
            { key: 'payload', label: 'Payload' },
            { key: 'description', label: 'Description' }
          ]"
          :items="autocompleteEventsData"
        />
        
        <!-- Slots Table -->
        <ApiTable
          title="Slots"
          :columns="[
            { key: 'name', label: 'Name' },
            { key: 'props', label: 'Props' },
            { key: 'description', label: 'Description' }
          ]"
          :items="autocompleteSlotsData"
        />
      </div>
    </section>

    <!-- Best Practices -->
    <section id="best-practices" class="component-section">
      <h3 class="section-title">Best Practices</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 class="font-semibold text-green-900 mb-2 flex items-center">
            <CheckCircleIcon class="h-5 w-5 mr-2" />
            Do's
          </h4>
          <ul class="space-y-1 text-sm text-green-800">
            <li>• Use min-chars="0" to show all options on focus</li>
            <li>• Provide clear option labels and descriptions</li>
            <li>• Implement custom filter functions for complex data</li>
            <li>• Use templates for rich option display</li>
            <li>• Handle loading states for async data</li>
            <li>• Provide keyboard navigation support</li>
          </ul>
        </div>
        
        <div class="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 class="font-semibold text-red-900 mb-2 flex items-center">
            <XCircleIcon class="h-5 w-5 mr-2" />
            Don'ts
          </h4>
          <ul class="space-y-1 text-sm text-red-800">
            <li>• Don't show too many options at once</li>
            <li>• Don't forget to handle empty states</li>
            <li>• Don't use mousedown.prevent inappropriately</li>
            <li>• Don't ignore accessibility requirements</li>
            <li>• Don't make filters too restrictive</li>
            <li>• Don't position dropdowns off-screen</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UAutocomplete } from '@/index'
import ComponentHeader from './ComponentHeader.vue'
import ExampleCard from './ExampleCard.vue'
import ApiTable from './ApiTable.vue'

// State
const selectedCountry = ref('')
const selectedUser = ref('')
const selectedTags = ref([])
const selectedProduct = ref('')
const selectedUserRecord = ref('')

// Data
const countries = [
  'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 
  'Japan', 'Australia', 'Brazil', 'India', 'China'
]

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
]

const tags = [
  'JavaScript', 'Vue.js', 'React', 'Angular', 'TypeScript',
  'Node.js', 'Python', 'Java', 'C++', 'PHP'
]

const products = [
  { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299 },
  { id: 2, name: 'Desk Chair', category: 'Furniture', price: 299 },
  { id: 3, name: 'Coffee Mug', category: 'Kitchen', price: 15 }
]

const userRecords = [
  {
    id: 1,
    name: 'Alice Cooper',
    email: 'alice.cooper@company.com',
    department: 'Engineering',
    role: 'Senior Developer',
    status: 'Active'
  },
  {
    id: 2,
    name: 'Bob Wilson',
    email: 'bob.wilson@company.com',
    department: 'Design',
    role: 'UI/UX Designer',
    status: 'Active'
  },
  {
    id: 3,
    name: 'Carol Davis',
    email: 'carol.davis@company.com',
    department: 'Product',
    role: 'Product Manager',
    status: 'Away'
  }
]

// Methods
function getUserById(id: string | number) {
  return users.find(user => user.id === id)
}

function getUserRecordById(id: string | number) {
  return userRecords.find(user => user.id === id)
}

function filterUsers(option: any, query: string) {
  return option.name.toLowerCase().includes(query.toLowerCase()) ||
         option.email.toLowerCase().includes(query.toLowerCase())
}

function filterProducts(option: any, query: string) {
  return option.name.toLowerCase().includes(query.toLowerCase()) ||
         option.category.toLowerCase().includes(query.toLowerCase())
}

function filterUserRecords(option: any, query: string) {
  if (!query || query.trim() === '') {
    return true
  }
  
  const searchTerm = query.toLowerCase()
  return option.name.toLowerCase().includes(searchTerm) ||
         option.email.toLowerCase().includes(searchTerm) ||
         option.department.toLowerCase().includes(searchTerm) ||
         option.role.toLowerCase().includes(searchTerm)
}

// API Data
const autocompletePropsData = [
  {
    name: 'modelValue',
    type: 'string | number | Array',
    default: 'undefined',
    description: 'The selected value(s)'
  },
  {
    name: 'options',
    type: 'Array',
    default: '[]',
    description: 'Array of available options'
  },
  {
    name: 'filterFn',
    type: 'Function',
    default: 'undefined',
    description: 'Custom filter function for options'
  },
  {
    name: 'optionLabel',
    type: 'string',
    default: 'undefined',
    description: 'Property name to use as option label'
  },
  {
    name: 'optionValue',
    type: 'string',
    default: 'undefined',
    description: 'Property name to use as option value'
  },
  {
    name: 'multiple',
    type: 'boolean',
    default: 'false',
    description: 'Allow multiple selections'
  },
  {
    name: 'minChars',
    type: 'number',
    default: '1',
    description: 'Minimum characters to trigger search'
  },
  {
    name: 'placeholder',
    type: 'string',
    default: 'undefined',
    description: 'Input placeholder text'
  },
  {
    name: 'disabled',
    type: 'boolean',
    default: 'false',
    description: 'Disable the component'
  }
]

const autocompleteEventsData = [
  {
    name: 'update:modelValue',
    payload: 'any',
    description: 'Emitted when selection changes'
  },
  {
    name: 'search',
    payload: 'string',
    description: 'Emitted when user types in search'
  },
  {
    name: 'focus',
    payload: 'FocusEvent',
    description: 'Emitted when input gains focus'
  },
  {
    name: 'blur',
    payload: 'FocusEvent',
    description: 'Emitted when input loses focus'
  }
]

const autocompleteSlotsData = [
  {
    name: 'option',
    props: '{ option, index }',
    description: 'Customize option display'
  },
  {
    name: 'no-data',
    props: '—',
    description: 'Content when no options match'
  },
  {
    name: 'loading',
    props: '—',
    description: 'Content during loading state'
  },
  {
    name: 'prepend',
    props: '—',
    description: 'Content before input'
  },
  {
    name: 'append',
    props: '—',
    description: 'Content after input'
  }
]

// Example Codes
const simpleAutocompleteCode = `<UAutocomplete
  v-model="selectedCountry"
  :options="countries"
  placeholder="Search countries..."
  label="Country"
/>`

const objectAutocompleteCode = `<UAutocomplete
  v-model="selectedUser"
  :options="users"
  :filter-fn="filterUsers"
  option-label="name"
  option-value="id"
  placeholder="Search users..."
  label="User"
/>`

const multipleAutocompleteCode = `<UAutocomplete
  v-model="selectedTags"
  :options="tags"
  multiple
  placeholder="Add tags..."
  label="Tags"
  max-selections="3"
/>`

const templateAutocompleteCode = `<UAutocomplete
  v-model="selectedProduct"
  :options="products"
  :filter-fn="filterProducts"
  option-label="name"
  option-value="id"
  placeholder="Search products..."
  label="Product"
>
  <template #option="{ option }">
    <div class="flex items-center space-x-3">
      <div class="w-8 h-8 rounded bg-gray-200">
        {{ option.category.charAt(0).toUpperCase() }}
      </div>
      <div>
        <div class="font-medium">{{ option.name }}</div>
        <div class="text-sm text-gray-500">\${{ option.price }}</div>
      </div>
    </div>
  </template>
</UAutocomplete>`

const userRecordsCode = `<UAutocomplete
  v-model="selectedUserRecord"
  :options="userRecords"
  :filter-fn="filterUserRecords"
  option-label="name"
  option-value="id"
  placeholder="Search users by name, email, department..."
  label="Select User"
  min-chars="0"
>
  <template #option="{ option }">
    <div class="flex items-center space-x-3 p-2">
      <div class="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium">
        {{ option.name.split(' ').map(n => n[0]).join('') }}
      </div>
      <div class="flex-1">
        <div class="font-medium text-gray-900">{{ option.name }}</div>
        <div class="text-sm text-gray-500">{{ option.email }}</div>
        <div class="text-xs text-gray-400">{{ option.department }} · {{ option.role }}</div>
      </div>
      <div class="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
        {{ option.status }}
      </div>
    </div>
  </template>
</UAutocomplete>`

// Icons
const CheckCircleIcon = {
  template: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>`
}

const XCircleIcon = {
  template: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>`
}
</script>