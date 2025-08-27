<template>
  <div class="space-y-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Autocomplete Examples</h1>
      <p class="text-lg text-gray-600">
        Smart autocomplete component with search functionality and customizable options.
      </p>
    </div>

    <!-- Basic Autocomplete -->
    <ComponentExample 
      title="Basic Autocomplete" 
      description="Simple autocomplete with string options"
      :code="basicCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="basicValue"
          label="Programming Language" 
          placeholder="Search languages..."
          :options="programmingLanguages"
        />
        <p v-if="basicValue" class="text-sm text-gray-600 mt-2">
          Selected: {{ basicValue }}
        </p>
      </div>
    </ComponentExample>

    <!-- Object Options -->
    <ComponentExample 
      title="Object Options" 
      description="Autocomplete with object-based options"
      :code="objectOptionsCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="objectValue"
          label="Country" 
          placeholder="Search countries..."
          :options="countries"
          option-label="name"
          option-value="code"
        />
        <p v-if="objectValue" class="text-sm text-gray-600 mt-2">
          Selected: {{ objectValue }} ({{ countries.find(c => c.code === objectValue)?.name }})
        </p>
      </div>
    </ComponentExample>

    <!-- Multiple Selection -->
    <ComponentExample 
      title="Multiple Selection" 
      description="Allow multiple values to be selected"
      :code="multipleCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="multipleValues"
          label="Skills" 
          placeholder="Add skills..."
          :options="skills"
          multiple
        />
        <div v-if="multipleValues.length" class="flex flex-wrap gap-1 mt-2">
          <span 
            v-for="skill in multipleValues" 
            :key="skill"
            class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
          >
            {{ skill }}
          </span>
        </div>
      </div>
    </ComponentExample>

    <!-- Custom Filtering -->
    <ComponentExample 
      title="Custom Filtering" 
      description="Autocomplete with custom filter function"
      :code="customFilterCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="customFilterValue"
          label="User Search" 
          placeholder="Search by name or email..."
          :options="users"
          :filter-function="customFilterFunction"
          option-label="displayName"
          option-value="id"
        />
        <p v-if="customFilterValue" class="text-sm text-gray-600 mt-2">
          Selected User ID: {{ customFilterValue }}
        </p>
      </div>
    </ComponentExample>

    <!-- Async Search -->
    <ComponentExample 
      title="Async Search" 
      description="Autocomplete with asynchronous data loading"
      :code="asyncCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="asyncValue"
          label="GitHub Repository" 
          placeholder="Search repositories..."
          :options="githubRepos"
          :loading="isLoading"
          @search="handleGitHubSearch"
          option-label="name"
          option-value="full_name"
        />
        <p v-if="asyncValue" class="text-sm text-gray-600 mt-2">
          Selected: {{ asyncValue }}
        </p>
      </div>
    </ComponentExample>

    <!-- Sizes -->
    <ComponentExample 
      title="Different Sizes" 
      description="Autocomplete in various sizes"
      :code="sizesCode"
    >
      <div class="space-y-4 max-w-md">
        <UAutocomplete 
          v-model="sizeXs"
          size="xs"
          label="Extra Small" 
          placeholder="xs size..."
          :options="sampleOptions"
        />
        <UAutocomplete 
          v-model="sizeSm"
          size="sm"
          label="Small" 
          placeholder="sm size..."
          :options="sampleOptions"
        />
        <UAutocomplete 
          v-model="sizeMd"
          size="md"
          label="Medium" 
          placeholder="md size..."
          :options="sampleOptions"
        />
        <UAutocomplete 
          v-model="sizeLg"
          size="lg"
          label="Large" 
          placeholder="lg size..."
          :options="sampleOptions"
        />
        <UAutocomplete 
          v-model="sizeXl"
          size="xl"
          label="Extra Large" 
          placeholder="xl size..."
          :options="sampleOptions"
        >
      <template #append>
        <span class="text-sm text-gray-500 mr-2">Size: xl</span>

      </template>
      </UAutocomplete>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UAutocomplete } from '@/index'
import ComponentExample from '../components/ComponentExample.vue'

// Reactive values
const basicValue = ref('')
const objectValue = ref('')
const multipleValues = ref([])
const customFilterValue = ref('')
const asyncValue = ref('')
const sizeXs = ref('')
const sizeSm = ref('')
const sizeMd = ref('')
const sizeLg = ref('')
const sizeXl = ref('')
const isLoading = ref(false)
const githubRepos = ref([])

// Sample data
const programmingLanguages = [
  'JavaScript',
  'TypeScript',
  'Python',
  'Java',
  'C++',
  'C#',
  'Go',
  'Rust',
  'PHP',
  'Ruby',
  'Swift',
  'Kotlin',
  'Dart',
  'Scala',
  'R',
  'MATLAB'
]

const countries = [
  { name: 'United States', code: 'US' },
  { name: 'United Kingdom', code: 'UK' },
  { name: 'Canada', code: 'CA' },
  { name: 'Australia', code: 'AU' },
  { name: 'Germany', code: 'DE' },
  { name: 'France', code: 'FR' },
  { name: 'Italy', code: 'IT' },
  { name: 'Spain', code: 'ES' },
  { name: 'Japan', code: 'JP' },
  { name: 'China', code: 'CN' },
  { name: 'India', code: 'IN' },
  { name: 'Brazil', code: 'BR' }
]

const skills = [
  'Vue.js',
  'React',
  'Angular',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'Docker',
  'Kubernetes',
  'AWS',
  'Git',
  'TypeScript',
  'GraphQL',
  'REST APIs',
  'Webpack',
  'Vite'
]

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', displayName: 'John Doe (john@example.com)' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', displayName: 'Jane Smith (jane@example.com)' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', displayName: 'Bob Johnson (bob@example.com)' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', displayName: 'Alice Brown (alice@example.com)' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', displayName: 'Charlie Wilson (charlie@example.com)' }
]

const sampleOptions = ['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5']

// Methods
function customFilterFunction(query: string, option: any): boolean {
  // Handle cases where query might be undefined, null, or not a string
  if (!query || typeof query !== 'string') {
    return true // Show all options when no query
  }
  
  const searchTerm = query.toLowerCase()
  return (
    option.name?.toLowerCase().includes(searchTerm) ||
    option.email?.toLowerCase().includes(searchTerm)
  )
}

async function handleGitHubSearch(query: string) {
  // Handle cases where query might be undefined, null, or not a string
  if (!query || typeof query !== 'string' || query.length < 2) {
    githubRepos.value = []
    return
  }

  isLoading.value = true
  
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Mock GitHub API response
    const mockRepos = [
      { name: `${query}-project`, full_name: `user/${query}-project` },
      { name: `awesome-${query}`, full_name: `dev/awesome-${query}` },
      { name: `${query}-toolkit`, full_name: `org/${query}-toolkit` },
      { name: `my-${query}-app`, full_name: `github/my-${query}-app` }
    ]
    
    githubRepos.value = mockRepos
  } catch (error) {
    console.error('Search failed:', error)
    githubRepos.value = []
  } finally {
    isLoading.value = false
  }
}

// Code examples
const basicCode = `<UAutocomplete 
  v-model="value"
  label="Programming Language" 
  placeholder="Search languages..."
  :options="programmingLanguages"
/>`

const objectOptionsCode = `<UAutocomplete 
  v-model="value"
  label="Country" 
  placeholder="Search countries..."
  :options="countries"
  option-label="name"
  option-value="code"
/>`

const multipleCode = `<UAutocomplete 
  v-model="values"
  label="Skills" 
  placeholder="Add skills..."
  :options="skills"
  multiple
/>`

const customFilterCode = `<UAutocomplete 
  v-model="value"
  label="User Search" 
  placeholder="Search by name or email..."
  :options="users"
  :filter-function="customFilterFunction"
  option-label="displayName"
  option-value="id"
/>

<script>
function customFilterFunction(query, option) {
  if (!query || typeof query !== 'string') {
    return true // Show all options when no query
  }
  
  const searchTerm = query.toLowerCase()
  return (
    option.name?.toLowerCase().includes(searchTerm) ||
    option.email?.toLowerCase().includes(searchTerm)
  )
}
<\/script>`

const asyncCode = `<UAutocomplete 
  v-model="value"
  label="GitHub Repository" 
  placeholder="Search repositories..."
  :options="githubRepos"
  :loading="isLoading"
  @search="handleGitHubSearch"
  option-label="name"
  option-value="full_name"
/>

<script>
async function handleGitHubSearch(query) {
  if (!query || query.length < 2) return
  
  isLoading.value = true
  try {
    const response = await fetch(\`/api/github/search?q=\${query}\`)
    githubRepos.value = await response.json()
  } finally {
    isLoading.value = false
  }
}
<\/script>`

const sizesCode = `<div class="space-y-4">
  <UAutocomplete v-model="value" size="xs" label="Extra Small" />
  <UAutocomplete v-model="value" size="sm" label="Small" />
  <UAutocomplete v-model="value" size="md" label="Medium" />
  <UAutocomplete v-model="value" size="lg" label="Large" />
  <UAutocomplete v-model="value" size="xl" label="Extra Large" />
</div>`
</script>