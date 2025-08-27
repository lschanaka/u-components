<template>
  <div class="space-y-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Input Examples</h1>
      <p class="text-lg text-gray-600">
        Various input field examples demonstrating labels, validation, sizes, and advanced features.
      </p>
    </div>

    <!-- Basic Input -->
    <ComponentExample 
      title="Basic Input" 
      description="Simple input with label and placeholder"
      :code="basicCode"
    >
      <div class="max-w-md">
        <UInput 
          v-model="basicValue"
          label="Full Name" 
          placeholder="Enter your full name" 
        />
      </div>
    </ComponentExample>

    <!-- Input Types -->
    <ComponentExample 
      title="Input Types" 
      description="Different input types for various data formats"
      :code="typesCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
        <UInput v-model="emailValue" type="email" label="Email" placeholder="user@example.com" />
        <UInput v-model="passwordValue" type="password" label="Password" placeholder="Enter password" />
        <UInput v-model="numberValue" type="number" label="Age" placeholder="25" />
        <UInput v-model="telValue" type="tel" label="Phone" placeholder="+1 (555) 123-4567" />
      </div>
    </ComponentExample>

    <!-- Input Sizes -->
    <ComponentExample 
      title="Input Sizes" 
      description="Available size variants"
      :code="sizesCode"
    >
      <div class="space-y-4 max-w-md">
        <UInput v-model="xsValue" size="xs" label="Extra Small" placeholder="xs input" />
        <UInput v-model="smValue" size="sm" label="Small" placeholder="sm input" />
        <UInput v-model="mdValue" size="md" label="Medium" placeholder="md input" variant="soft" />
        <UInput v-model="lgValue" size="lg" label="Large" placeholder="lg input" />
        <UInput v-model="xlValue" size="xl" label="Extra Large" placeholder="xl input" />
      </div>
    </ComponentExample>

    <!-- Validation States -->
    <ComponentExample 
      title="Validation States" 
      description="Success, warning, and error states with messages"
      :code="validationCode"
    >
      <div class="space-y-4 max-w-md">
        <UInput 
          v-model="successValue"
          label="Valid Email" 
          variant="success"
          hint="This email format is correct"
        />
        <UInput 
          v-model="warningValue"
          label="Username" 
          variant="warning"
          hint="This username might be taken"
        />
        <UInput 
          v-model="errorValue"
          label="Required Field" 
          variant="error"
          error="This field is required"
        />
      </div>
    </ComponentExample>

    <!-- Advanced Features -->
    <ComponentExample 
      title="Advanced Features" 
      description="Clearable, disabled, readonly, and with helper text"
      :code="advancedCode"
    >
      <div class="space-y-4 max-w-md">
        <UInput 
          v-model="clearableValue"
          label="Clearable Input" 
          placeholder="Type something..."
          clearable
        />
        <UInput 
          v-model="disabledValue"
          label="Disabled Input" 
          placeholder="Cannot edit"
          disabled
        />
        <UInput 
          v-model="readonlyValue"
          label="Readonly Input" 
          readonly
          hint="This field cannot be modified"
        />
      </div>
    </ComponentExample>

    <!-- Input Colors -->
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

    <!-- Input Variants -->
    <ComponentExample 
      title="Input Variants" 
      description="Different visual styles for inputs"
      :code="variantsCode"
    >
      <div class="space-y-4 max-w-md">
        <UInput v-model="outlineVariant" variant="outline" label="Outline" placeholder="Outline variant" />
        <UInput v-model="filledVariant" variant="filled" label="Filled" placeholder="Filled variant" />
        <UInput v-model="softVariant" variant="soft" color="primary" label="Soft" placeholder="Soft variant" />
        <UInput v-model="ghostVariant" variant="ghost" label="Ghost" placeholder="Ghost variant" />
        <UInput v-model="solidVariant" variant="solid" color="primary" label="Solid" placeholder="Solid variant" />
        <UInput v-model="textVariant" variant="text" label="Text" placeholder="Text variant" />
      </div>
    </ComponentExample>

    <!-- Input with Icons -->
    <ComponentExample 
      title="Input with Icons" 
      description="Leading and trailing icons"
      :code="iconsCode"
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

<script setup lang="ts">
import { ref } from 'vue'
import { UInput } from '@/index'
import ComponentExample from '../components/ComponentExample.vue'

// Reactive values
const basicValue = ref('')
const emailValue = ref('')
const passwordValue = ref('')
const numberValue = ref('')
const telValue = ref('')
const xsValue = ref('')
const smValue = ref('')
const mdValue = ref('')
const lgValue = ref('')
const xlValue = ref('')
const successValue = ref('user@example.com')
const warningValue = ref('john_doe')
const errorValue = ref('')
const clearableValue = ref('')
const disabledValue = ref('Cannot edit this')
const readonlyValue = ref('Read only content')
const primaryColor = ref('')
const successColor = ref('')
const warningColor = ref('')
const errorColor = ref('')
const grayColor = ref('')
const outlineVariant = ref('')
const filledVariant = ref('')
const softVariant = ref('')
const ghostVariant = ref('')
const solidVariant = ref('')
const textVariant = ref('')
const searchValue = ref('')
const amountValue = ref('')

// Code examples
const basicCode = `<UInput 
  v-model="value"
  label="Full Name" 
  placeholder="Enter your full name" 
/>`

const typesCode = `<div class="grid grid-cols-2 gap-4">
  <UInput v-model="email" type="email" label="Email" />
  <UInput v-model="password" type="password" label="Password" />
  <UInput v-model="age" type="number" label="Age" />
  <UInput v-model="phone" type="tel" label="Phone" />
</div>`

const sizesCode = `<div class="space-y-4">
  <UInput v-model="value" size="xs" label="Extra Small" />
  <UInput v-model="value" size="sm" label="Small" />
  <UInput v-model="value" size="md" label="Medium" />
  <UInput v-model="value" size="lg" label="Large" />
  <UInput v-model="value" size="xl" label="Extra Large" />
</div>`

const validationCode = `<div class="space-y-4">
  <UInput 
    v-model="email"
    label="Valid Email" 
    variant="success"
    hint="This email format is correct"
  />
  <UInput 
    v-model="username"
    label="Username" 
    variant="warning"
    hint="This username might be taken"
  />
  <UInput 
    v-model="required"
    label="Required Field" 
    variant="error"
    error="This field is required"
  />
</div>`

const colorsCode = `<div class="space-y-4">
  <UInput v-model="value" color="primary" label="Primary" />
  <UInput v-model="value" color="success" label="Success" />
  <UInput v-model="value" color="warning" label="Warning" />
  <UInput v-model="value" color="error" label="Error" />
  <UInput v-model="value" color="gray" label="Gray" />
</div>`

const variantsCode = `<div class="space-y-4">
  <UInput v-model="value" variant="outline" label="Outline" />
  <UInput v-model="value" variant="filled" label="Filled" />
  <UInput v-model="value" variant="soft" color="primary" label="Soft" />
  <UInput v-model="value" variant="ghost" label="Ghost" />
  <UInput v-model="value" variant="solid" color="primary" label="Solid" />
  <UInput v-model="value" variant="text" label="Text" />
</div>`

const advancedCode = `<div class="space-y-4">
  <UInput v-model="value" label="Clearable" clearable />
  <UInput v-model="value" label="Disabled" disabled />
  <UInput v-model="value" label="Readonly" readonly />
</div>`

const iconsCode = `<div class="space-y-4">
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