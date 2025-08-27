<template>
  <div class="space-y-8">
    <ComponentHeader
      title="Combobox"
      description="Combobox components combine autocomplete with the ability to create new options on the fly."
      version="1.0.0"
      status="stable"
      :tags="['Flexible', 'Create Options', 'Accessible', 'TypeScript']"
    />

    <!-- Usage Section -->
    <section id="combobox-usage" class="component-section">
      <h3 class="section-title">Basic Usage</h3>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Basic Combobox -->
        <ExampleCard 
          title="Basic Combobox" 
          description="Allow users to select from existing options or create new ones"
          :code="basicComboboxCode"
        >
          <UCombobox
            v-model="selectedFramework"
            :options="frameworks"
            placeholder="Choose or create framework..."
            label="Framework"
            creatable
          />
          <p v-if="selectedFramework" class="mt-2 text-sm text-gray-600">
            Selected: {{ selectedFramework }}
          </p>
        </ExampleCard>

        <!-- Object Options -->
        <ExampleCard 
          title="Object Options with Creation" 
          description="Combobox with object options and custom creation"
          :code="objectComboboxCode"
        >
          <UCombobox
            v-model="selectedCategory"
            :options="categories"
            :filter-fn="filterCategories"
            option-label="name"
            option-value="id"
            placeholder="Select or create category..."
            label="Category"
            creatable
            :create-option="createCategory"
          />
          <p v-if="selectedCategory" class="mt-2 text-sm text-gray-600">
            Selected: {{ getCategoryById(selectedCategory)?.name || selectedCategory }}
          </p>
        </ExampleCard>

        <!-- Multiple Selection -->
        <ExampleCard 
          title="Multiple Selection" 
          description="Allow multiple selections with creation"
          :code="multipleComboboxCode"
        >
          <UCombobox
            v-model="selectedSkills"
            :options="skills"
            multiple
            creatable
            placeholder="Add skills..."
            label="Skills"
          />
          <div v-if="selectedSkills.length" class="mt-2 flex flex-wrap gap-2">
            <span 
              v-for="skill in selectedSkills" 
              :key="skill"
              class="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full"
            >
              {{ skill }}
            </span>
          </div>
        </ExampleCard>

        <!-- Custom Creation Template -->
        <ExampleCard 
          title="Custom Creation Template" 
          description="Customize how new options are displayed"
          :code="templateComboboxCode"
        >
          <UCombobox
            v-model="selectedTechnology"
            :options="technologies"
            :filter-fn="filterTechnologies"
            option-label="name"
            option-value="id"
            placeholder="Select or add technology..."
            label="Technology"
            creatable
            :create-option="createTechnology"
          >
            <template #option="{ option, isCreatable }">
              <div class="flex items-center space-x-3">
                <div v-if="isCreatable" class="w-6 h-6 rounded bg-green-100 flex items-center justify-center">
                  <PlusIcon class="w-4 h-4 text-green-600" />
                </div>
                <div v-else class="w-6 h-6 rounded bg-blue-100 flex items-center justify-center text-xs">
                  {{ option.category?.charAt(0).toUpperCase() }}
                </div>
                <div>
                  <div class="font-medium">
                    {{ isCreatable ? `Create "${option.name}"` : option.name }}
                  </div>
                  <div v-if="!isCreatable && option.description" class="text-sm text-gray-500">
                    {{ option.description }}
                  </div>
                </div>
              </div>
            </template>
          </UCombobox>
        </ExampleCard>
      </div>
    </section>

    <!-- Advanced Examples -->
    <section id="combobox-advanced" class="component-section">
      <h3 class="section-title">Advanced Examples</h3>
      
      <div class="space-y-6">
        <!-- Email Recipients -->
        <ExampleCard 
          title="Email Recipients" 
          description="Create email recipients on the fly with validation"
          :code="emailComboboxCode"
        >
          <div class="space-y-4">
            <UCombobox
              v-model="emailRecipients"
              :options="contacts"
              :filter-fn="filterContacts"
              option-label="email"
              option-value="email"
              placeholder="Add email recipients..."
              label="To"
              multiple
              creatable
              :create-option="createEmailContact"
              :validate-creation="validateEmail"
            >
              <template #option="{ option, isCreatable }">
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center text-white text-xs font-medium">
                    {{ isCreatable ? '@' : option.name?.charAt(0).toUpperCase() || option.email?.charAt(0).toUpperCase() }}
                  </div>
                  <div>
                    <div class="font-medium">
                      {{ isCreatable ? `Add "${option.email}"` : (option.name || option.email) }}
                    </div>
                    <div class="text-sm text-gray-500">
                      {{ option.email }}
                    </div>
                  </div>
                </div>
              </template>
            </UCombobox>
            
            <!-- Selected Recipients Display -->
            <div v-if="emailRecipients.length" class="p-4 bg-gray-50 rounded-lg">
              <h4 class="font-medium text-gray-900 mb-2">Recipients ({{ emailRecipients.length }}):</h4>
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="email in emailRecipients" 
                  :key="email"
                  class="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                >
                  <span class="w-4 h-4 rounded-full bg-blue-200 flex items-center justify-center text-xs mr-2">
                    {{ getContactByEmail(email)?.name?.charAt(0).toUpperCase() || email.charAt(0).toUpperCase() }}
                  </span>
                  {{ getContactByEmail(email)?.name || email }}
                </span>
              </div>
            </div>
          </div>
        </ExampleCard>
      </div>
    </section>

    <!-- API Section -->
    <section id="combobox-api" class="component-section">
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
          :items="comboboxPropsData"
        />
        
        <!-- Events Table -->
        <ApiTable
          title="Events"
          :columns="[
            { key: 'name', label: 'Name' },
            { key: 'payload', label: 'Payload' },
            { key: 'description', label: 'Description' }
          ]"
          :items="comboboxEventsData"
        />
      </div>
    </section>

    <!-- Best Practices -->
    <section id="combobox-best-practices" class="component-section">
      <h3 class="section-title">Best Practices</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 class="font-semibold text-green-900 mb-2 flex items-center">
            <CheckCircleIcon class="h-5 w-5 mr-2" />
            Do's
          </h4>
          <ul class="space-y-1 text-sm text-green-800">
            <li>• Provide clear visual distinction for new options</li>
            <li>• Validate created options before adding</li>
            <li>• Use appropriate create-option functions</li>
            <li>• Handle duplicate prevention gracefully</li>
            <li>• Provide helpful creation hints</li>
            <li>• Support keyboard shortcuts for creation</li>
          </ul>
        </div>
        
        <div class="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 class="font-semibold text-red-900 mb-2 flex items-center">
            <XCircleIcon class="h-5 w-5 mr-2" />
            Don'ts
          </h4>
          <ul class="space-y-1 text-sm text-red-800">
            <li>• Don't allow invalid option creation</li>
            <li>• Don't create options without user confirmation</li>
            <li>• Don't ignore creation validation errors</li>
            <li>• Don't make the creation UI confusing</li>
            <li>• Don't allow duplicate options</li>
            <li>• Don't forget to update the options list</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UCombobox } from '@/index'
import ComponentHeader from './ComponentHeader.vue'
import ExampleCard from './ExampleCard.vue'
import ApiTable from './ApiTable.vue'

// State
const selectedFramework = ref('')
const selectedCategory = ref('')
const selectedSkills = ref([])
const selectedTechnology = ref('')
const emailRecipients = ref([])

// Data
const frameworks = ['Vue.js', 'React', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js']

const categories = [
  { id: 1, name: 'Frontend', description: 'User interface technologies' },
  { id: 2, name: 'Backend', description: 'Server-side technologies' },
  { id: 3, name: 'Database', description: 'Data storage solutions' }
]

const skills = ['JavaScript', 'TypeScript', 'Vue.js', 'React', 'Node.js', 'Python', 'Docker', 'AWS']

const technologies = [
  { id: 1, name: 'Vue.js', category: 'Frontend', description: 'Progressive JavaScript framework' },
  { id: 2, name: 'Node.js', category: 'Backend', description: 'JavaScript runtime for servers' },
  { id: 3, name: 'PostgreSQL', category: 'Database', description: 'Advanced open source database' }
]

const contacts = [
  { email: 'john.doe@example.com', name: 'John Doe' },
  { email: 'jane.smith@example.com', name: 'Jane Smith' },
  { email: 'bob.wilson@example.com', name: 'Bob Wilson' }
]

// Methods
function getCategoryById(id: string | number) {
  return categories.find(cat => cat.id === id)
}

function getContactByEmail(email: string) {
  return contacts.find(contact => contact.email === email)
}

function filterCategories(option: any, query: string) {
  return option.name.toLowerCase().includes(query.toLowerCase())
}

function filterTechnologies(option: any, query: string) {
  return option.name.toLowerCase().includes(query.toLowerCase()) ||
         option.category.toLowerCase().includes(query.toLowerCase())
}

function filterContacts(option: any, query: string) {
  return option.name.toLowerCase().includes(query.toLowerCase()) ||
         option.email.toLowerCase().includes(query.toLowerCase())
}

function createCategory(query: string) {
  const newId = Math.max(...categories.map(c => c.id)) + 1
  const newCategory = { id: newId, name: query, description: 'Custom category' }
  categories.push(newCategory)
  return newCategory.id
}

function createTechnology(query: string) {
  const newId = Math.max(...technologies.map(t => t.id)) + 1
  const newTech = { id: newId, name: query, category: 'Custom', description: 'User created' }
  technologies.push(newTech)
  return newTech.id
}

function createEmailContact(query: string) {
  if (validateEmail(query)) {
    const newContact = { email: query, name: query }
    contacts.push(newContact)
    return query
  }
  return null
}

function validateEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// API Data
const comboboxPropsData = [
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
    name: 'creatable',
    type: 'boolean',
    default: 'false',
    description: 'Allow creating new options'
  },
  {
    name: 'createOption',
    type: 'Function',
    default: 'undefined',
    description: 'Function to handle option creation'
  },
  {
    name: 'validateCreation',
    type: 'Function',
    default: 'undefined',
    description: 'Function to validate new option creation'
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
    name: 'placeholder',
    type: 'string',
    default: 'undefined',
    description: 'Input placeholder text'
  }
]

const comboboxEventsData = [
  {
    name: 'update:modelValue',
    payload: 'any',
    description: 'Emitted when selection changes'
  },
  {
    name: 'create',
    payload: 'string',
    description: 'Emitted when new option is created'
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

// Example Codes
const basicComboboxCode = `<UCombobox
  v-model="selectedFramework"
  :options="frameworks"
  placeholder="Choose or create framework..."
  label="Framework"
  creatable
/>`

const objectComboboxCode = `<UCombobox
  v-model="selectedCategory"
  :options="categories"
  :filter-fn="filterCategories"
  option-label="name"
  option-value="id"
  placeholder="Select or create category..."
  label="Category"
  creatable
  :create-option="createCategory"
/>`

const multipleComboboxCode = `<UCombobox
  v-model="selectedSkills"
  :options="skills"
  multiple
  creatable
  placeholder="Add skills..."
  label="Skills"
/>`

const templateComboboxCode = `<UCombobox
  v-model="selectedTechnology"
  :options="technologies"
  :filter-fn="filterTechnologies"
  option-label="name"
  option-value="id"
  placeholder="Select or add technology..."
  label="Technology"
  creatable
  :create-option="createTechnology"
>
  <template #option="{ option, isCreatable }">
    <div class="flex items-center space-x-3">
      <div v-if="isCreatable" class="w-6 h-6 rounded bg-green-100 flex items-center justify-center">
        <PlusIcon class="w-4 h-4 text-green-600" />
      </div>
      <div v-else class="w-6 h-6 rounded bg-blue-100 flex items-center justify-center text-xs">
        {{ option.category?.charAt(0).toUpperCase() }}
      </div>
      <div>
        <div class="font-medium">
          {{ isCreatable ? \`Create "\${option.name}"\` : option.name }}
        </div>
        <div v-if="!isCreatable && option.description" class="text-sm text-gray-500">
          {{ option.description }}
        </div>
      </div>
    </div>
  </template>
</UCombobox>`

const emailComboboxCode = `<UCombobox
  v-model="emailRecipients"
  :options="contacts"
  :filter-fn="filterContacts"
  option-label="email"
  option-value="email"
  placeholder="Add email recipients..."
  label="To"
  multiple
  creatable
  :create-option="createEmailContact"
  :validate-creation="validateEmail"
>
  <template #option="{ option, isCreatable }">
    <div class="flex items-center space-x-3">
      <div class="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center text-white text-xs font-medium">
        {{ isCreatable ? '@' : option.name?.charAt(0).toUpperCase() || option.email?.charAt(0).toUpperCase() }}
      </div>
      <div>
        <div class="font-medium">
          {{ isCreatable ? \`Add "\${option.email}"\` : (option.name || option.email) }}
        </div>
        <div class="text-sm text-gray-500">
          {{ option.email }}
        </div>
      </div>
    </div>
  </template>
</UCombobox>`

// Icons
const CheckCircleIcon = {
  template: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>`
}

const XCircleIcon = {
  template: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>`
}

const PlusIcon = {
  template: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>`
}
</script>