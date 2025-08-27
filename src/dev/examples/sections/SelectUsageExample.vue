<template>
  <div class="space-y-8">
    <!-- Basic Usage -->
    <ComponentExample
      title="Basic Usage"
      description="Simple select components with different option types"
      :code="basicCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <USelect
            v-model="basicValue"
            :options="basicOptions"
            label="Choose Option"
            placeholder="Select an option..."
          />
          <p class="text-sm text-gray-600 mt-2">Selected: <code class="bg-gray-100 px-2 py-1 rounded">{{ basicValue || 'none' }}</code></p>
        </div>
        <div>
          <USelect
            v-model="objectValue"
            :options="objectOptions"
            option-label="name"
            option-value="id"
            label="Select User"
            placeholder="Choose a user..."
          />
          <p class="text-sm text-gray-600 mt-2">Selected ID: <code class="bg-gray-100 px-2 py-1 rounded">{{ objectValue || 'none' }}</code></p>
        </div>
      </div>
    </ComponentExample>

    <!-- Interactive Demo -->
    <ComponentExample
      title="Interactive Demo"
      description="Explore different select configurations and features"
      :code="interactiveCode"
    >
      <div class="space-y-6">
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <USelect
                v-model="demoValue"
                :options="demoOptions"
                :label="demoLabel"
                :placeholder="demoPlaceholder"
                :multiple="isMultiple"
                :searchable="isSearchable"
                :disabled="isDisabled"
                :clearable="isClearable"
                :error="showError ? 'Please select a valid option' : ''"
                :hint="showHint ? 'Choose from the available options' : ''"
              />
              <div v-if="isMultiple && demoValue?.length" class="mt-2 flex flex-wrap gap-2">
                <span 
                  v-for="value in demoValue" 
                  :key="value"
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                >
                  {{ value }}
                  <button 
                    @click="removeSelection(value)"
                    class="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full text-primary-400 hover:bg-primary-200 hover:text-primary-600"
                  >
                    ×
                  </button>
                </span>
              </div>
            </div>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Options Type</label>
                <select v-model="selectedOptionsType" class="w-full border border-gray-300 rounded-md px-3 py-2">
                  <option value="frameworks">Web Frameworks</option>
                  <option value="languages">Programming Languages</option>
                  <option value="databases">Databases</option>
                  <option value="tools">Development Tools</option>
                </select>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <label class="flex items-center">
                  <input type="checkbox" v-model="isMultiple" class="mr-2">
                  <span class="text-sm">Multiple</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isSearchable" class="mr-2">
                  <span class="text-sm">Searchable</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isDisabled" class="mr-2">
                  <span class="text-sm">Disabled</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isClearable" class="mr-2">
                  <span class="text-sm">Clearable</span>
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
              <div>Type: <code class="bg-white px-2 py-1 rounded">{{ selectedOptionsType }}</code></div>
              <div>Multiple: <code class="bg-white px-2 py-1 rounded">{{ isMultiple }}</code></div>
              <div>Searchable: <code class="bg-white px-2 py-1 rounded">{{ isSearchable }}</code></div>
            </div>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Real-world Examples -->
    <ComponentExample
      title="Real-world Examples"
      description="Common select patterns for forms and filters"
      :code="realWorldCode"
    >
      <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <!-- Profile Settings -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Profile Settings</h4>
          <div class="space-y-4">
            <USelect
              v-model="profileCountry"
              :options="countries"
              option-label="name"
              option-value="code"
              label="Country"
              placeholder="Select your country..."
              searchable
              clearable
            >
              <template #option="{ option }">
                <div class="flex items-center space-x-2">
                  <span class="text-lg">{{ option.flag }}</span>
                  <span>{{ option.name }}</span>
                </div>
              </template>
            </USelect>
            <USelect
              v-model="profileTimezone"
              :options="timezones"
              label="Timezone"
              placeholder="Select timezone..."
              searchable
            />
            <USelect
              v-model="profileLanguages"
              :options="languages"
              label="Languages"
              placeholder="Select languages..."
              multiple
              searchable
            />
            <div class="text-sm text-gray-600">
              <p>Country: <code class="bg-gray-100 px-2 py-1 rounded">{{ profileCountry || 'none' }}</code></p>
              <p>Languages: <code class="bg-gray-100 px-2 py-1 rounded">{{ profileLanguages?.length || 0 }} selected</code></p>
            </div>
          </div>
        </div>

        <!-- Filter Panel -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Product Filters</h4>
          <div class="space-y-4">
            <USelect
              v-model="filterCategory"
              :options="categories"
              label="Category"
              placeholder="All categories"
              clearable
            />
            <USelect
              v-model="filterBrand"
              :options="brands"
              label="Brand"
              placeholder="All brands"
              multiple
              searchable
            />
            <USelect
              v-model="filterPrice"
              :options="priceRanges"
              option-label="label"
              option-value="value"
              label="Price Range"
              placeholder="Any price"
            />
            <USelect
              v-model="filterRating"
              :options="ratings"
              option-label="label"
              option-value="value"
              label="Rating"
              placeholder="Any rating"
            />
            <div class="pt-2 border-t border-gray-200">
              <button 
                @click="clearFilters"
                class="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                Clear all filters
              </button>
            </div>
          </div>
        </div>

        <!-- Team Assignment -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Team Assignment</h4>
          <div class="space-y-4">
            <USelect
              v-model="assignedProject"
              :options="projects"
              option-label="name"
              option-value="id"
              label="Project"
              placeholder="Select project..."
              searchable
            >
              <template #option="{ option }">
                <div class="flex items-center justify-between w-full">
                  <div>
                    <div class="font-medium">{{ option.name }}</div>
                    <div class="text-sm text-gray-500">{{ option.description }}</div>
                  </div>
                  <span 
                    :class="[
                      'px-2 py-1 text-xs rounded-full',
                      option.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    ]"
                  >
                    {{ option.status }}
                  </span>
                </div>
              </template>
            </USelect>
            <USelect
              v-model="assignedMembers"
              :options="teamMembers"
              option-label="name"
              option-value="id"
              label="Team Members"
              placeholder="Assign team members..."
              multiple
              searchable
            >
              <template #option="{ option }">
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span class="text-sm font-medium text-primary-600">{{ option.name.charAt(0) }}</span>
                  </div>
                  <div>
                    <div class="font-medium">{{ option.name }}</div>
                    <div class="text-sm text-gray-500">{{ option.role }}</div>
                  </div>
                </div>
              </template>
            </USelect>
            <USelect
              v-model="assignedPriority"
              :options="priorities"
              option-label="label"
              option-value="value"
              label="Priority"
              placeholder="Set priority..."
            >
              <template #option="{ option }">
                <div class="flex items-center space-x-2">
                  <span 
                    :class="[
                      'w-3 h-3 rounded-full',
                      option.color
                    ]"
                  ></span>
                  <span>{{ option.label }}</span>
                </div>
              </template>
            </USelect>
          </div>
        </div>

        <!-- Bulk Actions -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Bulk Actions</h4>
          <div class="space-y-4">
            <USelect
              v-model="bulkAction"
              :options="bulkActions"
              option-label="label"
              option-value="value"
              label="Action"
              placeholder="Choose action..."
            >
              <template #option="{ option }">
                <div class="flex items-center space-x-2">
                  <span class="text-lg">{{ option.icon }}</span>
                  <div>
                    <div class="font-medium">{{ option.label }}</div>
                    <div class="text-sm text-gray-500">{{ option.description }}</div>
                  </div>
                </div>
              </template>
            </USelect>
            <USelect
              v-model="bulkTarget"
              :options="bulkTargets"
              label="Apply to"
              placeholder="Select items..."
              multiple
              searchable
              :disabled="!bulkAction"
            />
            <button 
              :disabled="!bulkAction || !bulkTarget?.length"
              @click="executeBulkAction"
              :class="[
                'w-full px-4 py-2 text-sm font-medium rounded-md transition-colors',
                bulkAction && bulkTarget?.length
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              ]"
            >
              Execute Action ({{ bulkTarget?.length || 0 }} items)
            </button>
          </div>
        </div>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { USelect } from '@/index'

// Basic examples
const basicValue = ref('')
const objectValue = ref('')
const basicOptions = ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js']
const objectOptions = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
]

// Interactive demo
const demoValue = ref('')
const selectedOptionsType = ref('frameworks')
const isMultiple = ref(false)
const isSearchable = ref(false)
const isDisabled = ref(false)
const isClearable = ref(true)
const showError = ref(false)
const showHint = ref(true)

const optionSets = {
  frameworks: ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js', 'Qwik', 'Alpine.js'],
  languages: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go', 'Rust', 'Swift'],
  databases: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Cassandra', 'DynamoDB'],
  tools: ['VS Code', 'WebStorm', 'Figma', 'Docker', 'Kubernetes', 'Git', 'Postman']
}

const demoOptions = computed(() => optionSets[selectedOptionsType.value] || [])
const demoLabel = computed(() => `Select ${selectedOptionsType.value.charAt(0).toUpperCase() + selectedOptionsType.value.slice(1)}`)
const demoPlaceholder = computed(() => `Choose ${selectedOptionsType.value}...`)

// Real-world examples
const profileCountry = ref('')
const profileTimezone = ref('')
const profileLanguages = ref([])

const filterCategory = ref('')
const filterBrand = ref([])
const filterPrice = ref('')
const filterRating = ref('')

const assignedProject = ref('')
const assignedMembers = ref([])
const assignedPriority = ref('')

const bulkAction = ref('')
const bulkTarget = ref([])

const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' }
]

const timezones = [
  'America/New_York',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Berlin',
  'Asia/Tokyo',
  'Australia/Sydney'
]

const languages = ['English', 'Spanish', 'French', 'German', 'Japanese', 'Chinese', 'Portuguese', 'Italian']

const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Beauty']
const brands = ['Apple', 'Samsung', 'Sony', 'Nike', 'Adidas', 'Canon', 'Dell', 'HP']

const priceRanges = [
  { label: 'Under $50', value: '0-50' },
  { label: '$50 - $100', value: '50-100' },
  { label: '$100 - $250', value: '100-250' },
  { label: '$250 - $500', value: '250-500' },
  { label: 'Over $500', value: '500+' }
]

const ratings = [
  { label: '4+ Stars', value: '4+' },
  { label: '3+ Stars', value: '3+' },
  { label: '2+ Stars', value: '2+' },
  { label: '1+ Stars', value: '1+' }
]

const projects = [
  { id: 1, name: 'E-commerce Platform', description: 'Online shopping platform', status: 'active' },
  { id: 2, name: 'Mobile App', description: 'iOS and Android app', status: 'active' },
  { id: 3, name: 'Dashboard Redesign', description: 'Admin dashboard UI/UX', status: 'completed' }
]

const teamMembers = [
  { id: 1, name: 'Alice Johnson', role: 'Frontend Developer' },
  { id: 2, name: 'Bob Smith', role: 'Backend Developer' },
  { id: 3, name: 'Carol Brown', role: 'Designer' },
  { id: 4, name: 'David Wilson', role: 'Product Manager' }
]

const priorities = [
  { label: 'High', value: 'high', color: 'bg-red-500' },
  { label: 'Medium', value: 'medium', color: 'bg-yellow-500' },
  { label: 'Low', value: 'low', color: 'bg-green-500' }
]

const bulkActions = [
  { value: 'archive', label: 'Archive', description: 'Move items to archive', icon: '📦' },
  { value: 'delete', label: 'Delete', description: 'Permanently delete items', icon: '🗑️' },
  { value: 'export', label: 'Export', description: 'Export selected items', icon: '📤' },
  { value: 'duplicate', label: 'Duplicate', description: 'Create copies', icon: '📋' }
]

const bulkTargets = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6', 'Item 7', 'Item 8']

function removeSelection(value: string) {
  if (Array.isArray(demoValue.value)) {
    const index = demoValue.value.indexOf(value)
    if (index > -1) {
      demoValue.value.splice(index, 1)
    }
  }
}

function clearFilters() {
  filterCategory.value = ''
  filterBrand.value = []
  filterPrice.value = ''
  filterRating.value = ''
}

function executeBulkAction() {
  console.log(`Executing ${bulkAction.value} on ${bulkTarget.value.length} items`)
  // Reset after action
  bulkAction.value = ''
  bulkTarget.value = []
}

// Code examples
const basicCode = `<USelect
  v-model="value"
  :options="options"
  label="Choose Option"
  placeholder="Select an option..."
/>

<USelect
  v-model="objectValue"
  :options="objectOptions"
  option-label="name"
  option-value="id"
  label="Select User"
  placeholder="Choose a user..."
/>`

const interactiveCode = `<USelect
  v-model="value"
  :options="options"
  :label="label"
  :placeholder="placeholder"
  :multiple="multiple"
  :searchable="searchable"
  :disabled="disabled"
  :clearable="clearable"
  :error="error"
  :hint="hint"
/>`

const realWorldCode = `<!-- Country Select with Custom Template -->
<USelect
  v-model="country"
  :options="countries"
  option-label="name"
  option-value="code"
  searchable
  clearable
>
  <template #option="{ option }">
    <div class="flex items-center space-x-2">
      <span class="text-lg">{{ option.flag }}</span>
      <span>{{ option.name }}</span>
    </div>
  </template>
</USelect>

<!-- Multiple Selection -->
<USelect
  v-model="languages"
  :options="availableLanguages"
  label="Languages"
  multiple
  searchable
/>

<!-- Team Member Selection -->
<USelect
  v-model="members"
  :options="teamMembers"
  option-label="name"
  option-value="id"
  multiple
  searchable
>
  <template #option="{ option }">
    <div class="flex items-center space-x-3">
      <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
        <span class="text-sm font-medium text-primary-600">{{ option.name.charAt(0) }}</span>
      </div>
      <div>
        <div class="font-medium">{{ option.name }}</div>
        <div class="text-sm text-gray-500">{{ option.role }}</div>
      </div>
    </div>
  </template>
</USelect>`
</script>