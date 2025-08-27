<template>
  <div class="space-y-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Combobox Examples</h1>
      <p class="text-lg text-gray-600">
        Interactive combobox component with keyboard navigation and custom options.
      </p>
    </div>

    <!-- Basic Combobox -->
    <ComponentExample 
      title="Basic Combobox" 
      description="Simple combobox with string options"
      :code="basicCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="basicValue"
          label="Framework" 
          placeholder="Select framework..."
          :options="frameworks"
        />
        <p v-if="basicValue" class="text-sm text-gray-600 mt-2">
          Selected: {{ basicValue }}
        </p>
      </div>
    </ComponentExample>

    <!-- Object Options -->
    <ComponentExample 
      title="Object Options" 
      description="Combobox with object-based options"
      :code="objectOptionsCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="objectValue"
          label="Technology" 
          placeholder="Select technology..."
          :options="technologies"
          option-label="name"
          option-value="id"
        />
        <p v-if="objectValue" class="text-sm text-gray-600 mt-2">
          Selected ID: {{ objectValue }} ({{ technologies.find(t => t.id === objectValue)?.name }})
        </p>
      </div>
    </ComponentExample>

    <!-- Custom Rendering -->
    <ComponentExample 
      title="Custom Option Rendering" 
      description="Combobox with custom option templates"
      :code="customRenderingCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="customValue"
          label="Team Member" 
          placeholder="Select team member..."
          :options="teamMembers"
          option-label="name"
          option-value="id"
        >
          <template #option="{ option }">
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                {{ option.name.charAt(0) }}
              </div>
              <div>
                <div class="font-medium">{{ option.name }}</div>
                <div class="text-xs text-gray-500">{{ option.role }}</div>
              </div>
            </div>
          </template>
        </UAutocomplete>
        <p v-if="customValue" class="text-sm text-gray-600 mt-2">
          Selected: {{ teamMembers.find(m => m.id === customValue)?.name }}
        </p>
      </div>
    </ComponentExample>

    <!-- Disabled State -->
    <ComponentExample 
      title="Disabled State" 
      description="Combobox in disabled state"
      :code="disabledCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="disabledValue"
          label="Disabled Combobox" 
          placeholder="This is disabled..."
          :options="frameworks"
          disabled
        />
      </div>
    </ComponentExample>

    <!-- With Error -->
    <ComponentExample 
      title="Error State" 
      description="Combobox with validation error and error icon"
      :code="errorCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="errorValue"
          label="Required Field" 
          placeholder="Select an option..."
          :options="frameworks"
          required
          :error="!errorValue ? 'This field is required' : ''"
        />
      </div>
    </ComponentExample>

    <!-- Success State -->
    <ComponentExample 
      title="Success State" 
      description="Combobox with validation success and check icon"
      :code="successCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="successValue"
          label="Validated Field" 
          placeholder="Select an option..."
          :options="frameworks"
          :valid="!!successValue"
        />
        <p v-if="successValue" class="text-sm text-success-600 mt-2">
          ✓ Valid selection
        </p>
      </div>
    </ComponentExample>

    <!-- Custom Validation -->
    <ComponentExample 
      title="Custom Validation" 
      description="Combobox with custom validation logic"
      :code="customValidationCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="customValidationValue"
          label="Framework Preference" 
          placeholder="Select your preferred framework..."
          :options="frameworks"
          :error="customValidationError"
          :valid="customValidationValid"
          helper-text="React or Vue.js are recommended choices"
        />
      </div>
    </ComponentExample>

    <!-- Clearable -->
    <ComponentExample 
      title="Clearable" 
      description="Combobox with clear button"
      :code="clearableCode"
    >
      <div class="max-w-md">
        <UAutocomplete 
          v-model="clearableValue"
          label="Clearable Combobox" 
          placeholder="Select option..."
          :options="frameworks"
          clearable
        />
      </div>
    </ComponentExample>

    <!-- Sizes -->
    <ComponentExample 
      title="Different Sizes" 
      description="Combobox in various sizes"
      :code="sizesCode"
    >
      <div class="space-y-4 max-w-md">
        <UAutocomplete 
          v-model="sizeXs"
          size="xs"
          label="Extra Small" 
          placeholder="xs size..."
          :options="frameworks"
        />
        <UAutocomplete 
          v-model="sizeSm"
          size="sm"
          label="Small" 
          placeholder="sm size..."
          :options="frameworks"
        />
        <UAutocomplete 
          v-model="sizeMd"
          size="md"
          label="Medium" 
          placeholder="md size..."
          :options="frameworks"
        />
        <UAutocomplete 
          v-model="sizeLg"
          size="lg"
          label="Large" 
          placeholder="lg size..."
          :options="frameworks"
        />
        <UAutocomplete 
          v-model="sizeXl"
          size="xl"
          label="Extra Large" 
          placeholder="xl size..."
          :options="frameworks"
        />
      </div>
    </ComponentExample>

    <!-- Input Validation Examples -->
    <div class="mt-16">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Input Validation Examples</h2>
      
      <!-- Input with Error -->
      <ComponentExample 
        title="Input Error State" 
        description="Input field with validation error icon"
        :code="inputErrorCode"
      >
        <div class="max-w-md">
          <UInput 
            v-model="inputErrorValue"
            label="Email Address" 
            type="email"
            placeholder="Enter your email..."
            :error="!inputErrorValue || !isValidEmail(inputErrorValue) ? 'Please enter a valid email address' : ''"
          />
        </div>
      </ComponentExample>

      <!-- Input with Success -->
      <ComponentExample 
        title="Input Success State" 
        description="Input field with validation success icon"
        :code="inputSuccessCode"
      >
        <div class="max-w-md">
          <UInput 
            v-model="inputSuccessValue"
            label="Username" 
            placeholder="Enter username..."
            :valid="inputSuccessValue.length >= 3"
            :error="inputSuccessValue.length > 0 && inputSuccessValue.length < 3 ? 'Username must be at least 3 characters' : ''"
          />
        </div>
      </ComponentExample>
    </div>

    <!-- Select Validation Examples -->
    <div class="mt-16">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Select Validation Examples</h2>
      
      <!-- Select with Error -->
      <ComponentExample 
        title="Select Error State" 
        description="Select dropdown with validation error icon"
        :code="selectErrorCode"
      >
        <div class="max-w-md">
          <USelect 
            v-model="selectErrorValue"
            label="Priority Level" 
            placeholder="Select priority..."
            :options="priorityOptions"
            :error="!selectErrorValue ? 'Priority level is required' : ''"
          />
        </div>
      </ComponentExample>

      <!-- Select with Success -->
      <ComponentExample 
        title="Select Success State" 
        description="Select dropdown with validation success icon"
        :code="selectSuccessCode"
      >
        <div class="max-w-md">
          <USelect 
            v-model="selectSuccessValue"
            label="Category" 
            placeholder="Select category..."
            :options="categoryOptions"
            :valid="!!selectSuccessValue"
          />
        </div>
      </ComponentExample>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { UAutocomplete, UInput, USelect } from '@/index'
import ComponentExample from '../components/ComponentExample.vue'

// Reactive values
const basicValue = ref('')
const objectValue = ref('')
const customValue = ref('')
const disabledValue = ref('Vue.js')
const errorValue = ref('')
const successValue = ref('')
const customValidationValue = ref('')
const clearableValue = ref('')
const sizeXs = ref('')
const sizeSm = ref('')
const sizeMd = ref('')
const sizeLg = ref('')
const sizeXl = ref('')
const inputErrorValue = ref('')
const inputSuccessValue = ref('')
const selectErrorValue = ref('')
const selectSuccessValue = ref('')

// Sample data
const frameworks = [
  'Vue.js',
  'React',
  'Angular',
  'Svelte',
  'Ember.js',
  'Alpine.js',
  'SolidJS',
  'Lit',
  'Stencil',
  'Preact'
]

const technologies = [
  { id: 1, name: 'Vue.js' },
  { id: 2, name: 'React' },
  { id: 3, name: 'Angular' },
  { id: 4, name: 'Svelte' },
  { id: 5, name: 'Node.js' },
  { id: 6, name: 'Express' },
  { id: 7, name: 'FastAPI' },
  { id: 8, name: 'Django' }
]

const teamMembers = [
  { id: 1, name: 'Alice Johnson', role: 'Frontend Developer' },
  { id: 2, name: 'Bob Smith', role: 'Backend Developer' },
  { id: 3, name: 'Carol Brown', role: 'UI/UX Designer' },
  { id: 4, name: 'David Wilson', role: 'DevOps Engineer' },
  { id: 5, name: 'Eve Davis', role: 'Product Manager' }
]

const priorityOptions = [
  { label: 'Low', value: 'low' },
  { label: 'Medium', value: 'medium' },
  { label: 'High', value: 'high' },
  { label: 'Critical', value: 'critical' }
]

const categoryOptions = [
  { label: 'Development', value: 'dev' },
  { label: 'Design', value: 'design' },
  { label: 'Marketing', value: 'marketing' },
  { label: 'Support', value: 'support' }
]

// Computed validation
const customValidationError = computed(() => {
  if (!customValidationValue.value) return ''
  if (!['React', 'Vue.js'].includes(customValidationValue.value)) {
    return 'Please select React or Vue.js for optimal support'
  }
  return ''
})

const customValidationValid = computed(() => {
  return customValidationValue.value && ['React', 'Vue.js'].includes(customValidationValue.value)
})

// Validation functions
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Code examples
const basicCode = `<UAutocomplete 
  v-model="value"
  label="Framework" 
  placeholder="Select framework..."
  :options="frameworks"
/>`

const objectOptionsCode = `<UAutocomplete 
  v-model="value"
  label="Technology" 
  placeholder="Select technology..."
  :options="technologies"
  option-label="name"
  option-value="id"
/>`

const customRenderingCode = `<UAutocomplete 
  v-model="value"
  label="Team Member" 
  placeholder="Select team member..."
  :options="teamMembers"
  option-label="name"
  option-value="id"
>
  <template #option="{ option }">
    <div class="flex items-center space-x-3">
      <div class="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
        {{ option.name.charAt(0) }}
      </div>
      <div>
        <div class="font-medium">{{ option.name }}</div>
        <div class="text-xs text-gray-500">{{ option.role }}</div>
      </div>
    </div>
  </template>
</UAutocomplete>`

const disabledCode = `<UAutocomplete 
  v-model="value"
  label="Disabled Combobox" 
  placeholder="This is disabled..."
  :options="frameworks"
  disabled
/>`

const errorCode = `<UAutocomplete 
  v-model="value"
  label="Required Field" 
  placeholder="Select an option..."
  :options="frameworks"
  required
  :error="!value ? 'This field is required' : ''"
/>`

const successCode = `<UAutocomplete 
  v-model="value"
  label="Validated Field" 
  placeholder="Select an option..."
  :options="frameworks"
  :valid="!!value"
/>`

const customValidationCode = `<UAutocomplete 
  v-model="value"
  label="Framework Preference" 
  placeholder="Select your preferred framework..."
  :options="frameworks"
  :error="customValidationError"
  :valid="customValidationValid"
  helper-text="React or Vue.js are recommended choices"
/>

<script>
const customValidationError = computed(() => {
  if (!value.value) return ''
  if (!['React', 'Vue.js'].includes(value.value)) {
    return 'Please select React or Vue.js for optimal support'
  }
  return ''
})

const customValidationValid = computed(() => {
  return value.value && ['React', 'Vue.js'].includes(value.value)
})
<\\/script>`

const clearableCode = `<UAutocomplete 
  v-model="value"
  label="Clearable Combobox" 
  placeholder="Select option..."
  :options="frameworks"
  clearable
/>`

const sizesCode = `<div class="space-y-4">
  <UAutocomplete v-model="value" size="xs" label="Extra Small" />
  <UAutocomplete v-model="value" size="sm" label="Small" />
  <UAutocomplete v-model="value" size="md" label="Medium" />
  <UAutocomplete v-model="value" size="lg" label="Large" />
  <UAutocomplete v-model="value" size="xl" label="Extra Large" />
</div>`

const inputErrorCode = `<UInput 
  v-model="value"
  label="Email Address" 
  type="email"
  placeholder="Enter your email..."
  :error="!value || !isValidEmail(value) ? 'Please enter a valid email address' : ''"
/>`

const inputSuccessCode = `<UInput 
  v-model="value"
  label="Username" 
  placeholder="Enter username..."
  :valid="value.length >= 3"
  :error="value.length > 0 && value.length < 3 ? 'Username must be at least 3 characters' : ''"
/>`

const selectErrorCode = `<USelect 
  v-model="value"
  label="Priority Level" 
  placeholder="Select priority..."
  :options="priorityOptions"
  :error="!value ? 'Priority level is required' : ''"
/>`

const selectSuccessCode = `<USelect 
  v-model="value"
  label="Category" 
  placeholder="Select category..."
  :options="categoryOptions"
  :valid="!!value"
/>`
</script>