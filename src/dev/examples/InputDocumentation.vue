<template>
  <ComponentDocumentationLayout
    component-name="UInput"
    component-description="A flexible and customizable input component with validation, variants, and accessibility features"
    status="stable"
    version="1.0.0"
    :props="inputProps"
    :events="inputEvents"
    :slots="inputSlots"
    :accessibility-features="accessibilityFeatures"
    :best-practices="bestPractices"
  >
    <template #usage>
      <ComponentExample
        title="Basic Usage"
        description="Simple input with label and placeholder"
        :code="basicUsageCode"
      >
        <div class="max-w-md">
          <UInput
            v-model="basicValue"
            label="Full Name"
            placeholder="Enter your full name"
          />
        </div>
      </ComponentExample>
    </template>

    <template #sizes>
      <ComponentExample
        title="Input Sizes"
        description="Available size variants: xs, sm, md, lg, xl"
        :code="sizesCode"
      >
        <div class="space-y-4 max-w-md">
          <UInput v-model="xsValue" size="xs" label="Extra Small" placeholder="xs input" />
          <UInput v-model="smValue" size="sm" label="Small" placeholder="sm input" />
          <UInput v-model="mdValue" size="md" label="Medium (default)" placeholder="md input" />
          <UInput v-model="lgValue" size="lg" label="Large" placeholder="lg input" />
          <UInput v-model="xlValue" size="xl" label="Extra Large" placeholder="xl input" />
        </div>
      </ComponentExample>
    </template>

    <template #variants>
      <ComponentExample
        title="Input Variants"
        description="Different visual styles: outline, filled, soft, ghost, solid, text"
        :code="variantsCode"
      >
        <div class="space-y-4 max-w-md">
          <UInput v-model="outlineVariant" variant="outline" label="Outline (default)" placeholder="Outline variant" />
          <UInput v-model="filledVariant" variant="filled" label="Filled" placeholder="Filled variant" />
          <UInput v-model="softVariant" variant="soft" color="primary" label="Soft" placeholder="Soft variant" />
          <UInput v-model="ghostVariant" variant="ghost" label="Ghost" placeholder="Ghost variant" />
          <UInput v-model="solidVariant" variant="solid" color="primary" label="Solid" placeholder="Solid variant" />
          <UInput v-model="textVariant" variant="text" label="Text" placeholder="Text variant" />
        </div>
      </ComponentExample>
    </template>

    <template #colors>
      <ComponentExample
        title="Input Colors"
        description="Different color themes for focus states"
        :code="colorsCode"
      >
        <div class="space-y-4 max-w-md">
          <UInput v-model="primaryColor" color="primary" label="Primary" placeholder="Primary focus color" />
          <UInput v-model="successColor" color="success" label="Success" placeholder="Success focus color" />
          <UInput v-model="warningColor" color="warning" label="Warning" placeholder="Warning focus color" />
          <UInput v-model="errorColor" color="error" label="Error" placeholder="Error focus color" />
          <UInput v-model="grayColor" color="gray" label="Gray" placeholder="Gray focus color" />
        </div>
      </ComponentExample>
    </template>

    <template #states>
      <ComponentExample
        title="Input States"
        description="Different states: disabled, readonly, clearable"
        :code="statesCode"
      >
        <div class="space-y-4 max-w-md">
          <UInput v-model="normalState" label="Normal State" placeholder="Normal input" />
          <UInput v-model="disabledState" label="Disabled State" placeholder="Cannot edit" disabled />
          <UInput v-model="readonlyState" label="Readonly State" readonly />
          <UInput v-model="clearableState" label="Clearable State" placeholder="Type something..." clearable />
        </div>
      </ComponentExample>
    </template>

    <template #validation>
      <ComponentExample
        title="Validation States"
        description="Success, error states with validation icons and messages"
        :code="validationCode"
      >
        <div class="space-y-4 max-w-md">
          <UInput 
            v-model="validValue"
            label="Valid Email"
            valid
            hint="This email format is correct"
          />
          <UInput 
            v-model="errorValue"
            label="Required Field"
            error="This field is required"
          />
          <UInput 
            v-model="hintValue"
            label="Password"
            type="password"
            hint="Must be at least 8 characters"
          />
        </div>
      </ComponentExample>
    </template>

    <template #examples>
      <div class="space-y-8">
        <ComponentExample
          title="Input Types"
          description="Different HTML input types"
          :code="typesCode"
        >
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
            <UInput v-model="emailType" type="email" label="Email" placeholder="user@example.com" />
            <UInput v-model="passwordType" type="password" label="Password" placeholder="Enter password" />
            <UInput v-model="numberType" type="number" label="Age" placeholder="25" />
            <UInput v-model="telType" type="tel" label="Phone" placeholder="+1 (555) 123-4567" />
            <UInput v-model="urlType" type="url" label="Website" placeholder="https://example.com" />
            <UInput v-model="dateType" type="date" label="Birth Date" />
          </div>
        </ComponentExample>

        <ComponentExample
          title="Advanced Features"
          description="Icons, custom styling, and advanced validation"
          :code="advancedCode"
        >
          <div class="space-y-4 max-w-md">
            <UInput 
              v-model="searchValue"
              label="Search"
              placeholder="Search products..."
            >
              <template #prepend>
                <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </template>
            </UInput>
            
            <UInput 
              v-model="amountValue"
              label="Amount"
              placeholder="0.00"
              leadingText="$"
              trailingText="USD"
            />
          </div>
        </ComponentExample>
      </div>
    </template>
  </ComponentDocumentationLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentDocumentationLayout from '../components/ComponentDocumentationLayout.vue'
import ComponentExample from '../components/ComponentExample.vue'
import { UInput } from '@/index'

// Basic values
const basicValue = ref('')

// Size values
const xsValue = ref('')
const smValue = ref('')
const mdValue = ref('')
const lgValue = ref('')
const xlValue = ref('')

// Variant values
const outlineVariant = ref('')
const filledVariant = ref('')
const softVariant = ref('')
const ghostVariant = ref('')
const solidVariant = ref('')
const textVariant = ref('')

// Color values
const primaryColor = ref('')
const successColor = ref('')
const warningColor = ref('')
const errorColor = ref('')
const grayColor = ref('')

// State values
const normalState = ref('')
const disabledState = ref('Cannot edit this')
const readonlyState = ref('Read only content')
const clearableState = ref('')

// Validation values
const validValue = ref('user@example.com')
const errorValue = ref('')
const hintValue = ref('')

// Type values
const emailType = ref('')
const passwordType = ref('')
const numberType = ref('')
const telType = ref('')
const urlType = ref('')
const dateType = ref('')

// Advanced values
const searchValue = ref('')
const amountValue = ref('')

// Component documentation data
const inputProps = [
  {
    name: 'modelValue',
    type: 'string | number',
    default: '""',
    description: 'The input value (v-model)'
  },
  {
    name: 'label',
    type: 'string',
    description: 'Input label text'
  },
  {
    name: 'placeholder',
    type: 'string',
    description: 'Placeholder text'
  },
  {
    name: 'type',
    type: 'string',
    default: 'text',
    description: 'HTML input type (text, email, password, etc.)'
  },
  {
    name: 'size',
    type: 'xs | sm | md | lg | xl',
    default: 'md',
    description: 'Input size'
  },
  {
    name: 'color',
    type: 'primary | success | warning | error | gray',
    default: 'primary',
    description: 'Focus color theme'
  },
  {
    name: 'variant',
    type: 'outline | filled | soft | ghost | solid | text',
    default: 'outline',
    description: 'Visual style variant'
  },
  {
    name: 'disabled',
    type: 'boolean',
    default: 'false',
    description: 'Disable the input'
  },
  {
    name: 'readonly',
    type: 'boolean',
    default: 'false',
    description: 'Make the input read-only'
  },
  {
    name: 'clearable',
    type: 'boolean',
    default: 'false',
    description: 'Show clear button when input has value'
  },
  {
    name: 'error',
    type: 'string',
    description: 'Error message to display'
  },
  {
    name: 'hint',
    type: 'string',
    description: 'Helper text to display'
  },
  {
    name: 'valid',
    type: 'boolean',
    default: 'false',
    description: 'Show validation success state'
  },
  {
    name: 'showValidationIcon',
    type: 'boolean',
    default: 'true',
    description: 'Show validation icons for error/success states'
  }
]

const inputEvents = [
  {
    name: 'update:modelValue',
    payload: 'string | number',
    description: 'Emitted when the input value changes'
  },
  {
    name: 'focus',
    payload: 'FocusEvent',
    description: 'Emitted when the input receives focus'
  },
  {
    name: 'blur',
    payload: 'FocusEvent',
    description: 'Emitted when the input loses focus'
  }
]

const inputSlots = [
  {
    name: 'leading',
    props: [],
    description: 'Content to show before the input (left side)'
  },
  {
    name: 'trailing',
    props: [],
    description: 'Content to show after the input (right side)'
  }
]

const accessibilityFeatures = [
  'Proper ARIA labels and descriptions',
  'Keyboard navigation support',
  'Screen reader compatibility',
  'Focus management',
  'Error state announcements',
  'Required field indication'
]

const bestPractices = {
  dos: [
    'Use descriptive labels for all inputs',
    'Provide helpful placeholder text',
    'Show clear error messages',
    'Use appropriate input types (email, tel, etc.)',
    'Implement proper validation feedback',
    'Consider using hint text for complex requirements'
  ],
  donts: [
    'Use placeholder text as labels',
    'Make error messages too technical',
    'Disable validation feedback',
    'Use generic error messages',
    'Forget to handle loading states',
    'Override focus styles without consideration'
  ]
}

// Code examples
const basicUsageCode = `<UInput
  v-model="value"
  label="Full Name"
  placeholder="Enter your full name"
/>`

const sizesCode = `<div class="space-y-4">
  <UInput v-model="value" size="xs" label="Extra Small" />
  <UInput v-model="value" size="sm" label="Small" />
  <UInput v-model="value" size="md" label="Medium" />
  <UInput v-model="value" size="lg" label="Large" />
  <UInput v-model="value" size="xl" label="Extra Large" />
</div>`

const variantsCode = `<div class="space-y-4">
  <UInput v-model="value" variant="outline" label="Outline" />
  <UInput v-model="value" variant="filled" label="Filled" />
  <UInput v-model="value" variant="soft" color="primary" label="Soft" />
  <UInput v-model="value" variant="ghost" label="Ghost" />
  <UInput v-model="value" variant="solid" color="primary" label="Solid" />
  <UInput v-model="value" variant="text" label="Text" />
</div>`

const colorsCode = `<div class="space-y-4">
  <UInput v-model="value" color="primary" label="Primary" />
  <UInput v-model="value" color="success" label="Success" />
  <UInput v-model="value" color="warning" label="Warning" />
  <UInput v-model="value" color="error" label="Error" />
  <UInput v-model="value" color="gray" label="Gray" />
</div>`

const statesCode = `<div class="space-y-4">
  <UInput v-model="value" label="Normal" />
  <UInput v-model="value" label="Disabled" disabled />
  <UInput v-model="value" label="Readonly" readonly />
  <UInput v-model="value" label="Clearable" clearable />
</div>`

const validationCode = `<div class="space-y-4">
  <UInput 
    v-model="email"
    label="Valid Email"
    valid
    hint="This email format is correct"
  />
  <UInput 
    v-model="required"
    label="Required Field"
    error="This field is required"
  />
  <UInput 
    v-model="password"
    label="Password"
    type="password"
    hint="Must be at least 8 characters"
  />
</div>`

const typesCode = `<div class="grid grid-cols-2 gap-4">
  <UInput v-model="email" type="email" label="Email" />
  <UInput v-model="password" type="password" label="Password" />
  <UInput v-model="number" type="number" label="Age" />
  <UInput v-model="phone" type="tel" label="Phone" />
  <UInput v-model="url" type="url" label="Website" />
  <UInput v-model="date" type="date" label="Birth Date" />
</div>`

const advancedCode = `<div class="space-y-4">
  <UInput v-model="search" label="Search">
    <template #prepend>
      <SearchIcon class="w-5 h-5" />
    </template>
  </UInput>
  
  <UInput
    v-model="amount"
    label="Amount"
    leadingText="$"
    trailingText="USD"
  />
</div>`
</script>