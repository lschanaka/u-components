<template>
  <div class="space-y-8">
    <!-- Basic Input -->
    <ComponentExample
      title="Basic Usage"
      description="Simple input with label and placeholder"
      :code="basicCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <UInput
            v-model="basicValue"
            label="Full Name"
            placeholder="Enter your full name"
          />
          <p class="text-sm text-gray-600 mt-2">Current value: <code class="bg-gray-100 px-2 py-1 rounded">{{ basicValue || 'empty' }}</code></p>
        </div>
        <div>
          <UInput
            v-model="emailValue"
            type="email"
            label="Email Address"
            placeholder="user@example.com"
          />
          <p class="text-sm text-gray-600 mt-2">Current value: <code class="bg-gray-100 px-2 py-1 rounded">{{ emailValue || 'empty' }}</code></p>
        </div>
      </div>
    </ComponentExample>

    <!-- Interactive Demo -->
    <ComponentExample
      title="Interactive Demo"
      description="Try different input types and see real-time changes"
      :code="interactiveCode"
    >
      <div class="space-y-6">
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <UInput
                v-model="demoValue"
                :type="selectedType"
                :label="demoLabel"
                :placeholder="demoPlaceholder"
                :disabled="isDisabled"
                :readonly="isReadonly"
                :clearable="isClearable"
                :error="showError ? 'This field has an error' : ''"
                :hint="showHint ? 'This is a helpful hint' : ''"
              />
            </div>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Input Type</label>
                <select v-model="selectedType" class="w-full border border-gray-300 rounded-md px-3 py-2">
                  <option value="text">Text</option>
                  <option value="email">Email</option>
                  <option value="password">Password</option>
                  <option value="number">Number</option>
                  <option value="tel">Phone</option>
                  <option value="url">URL</option>
                  <option value="search">Search</option>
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
              <div>Value: <code class="bg-white px-2 py-1 rounded">{{ demoValue || 'empty' }}</code></div>
              <div>Type: <code class="bg-white px-2 py-1 rounded">{{ selectedType }}</code></div>
              <div>Disabled: <code class="bg-white px-2 py-1 rounded">{{ isDisabled }}</code></div>
              <div>Readonly: <code class="bg-white px-2 py-1 rounded">{{ isReadonly }}</code></div>
            </div>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Real-world Examples -->
    <ComponentExample
      title="Real-world Examples"
      description="Common use cases you'll encounter in applications"
      :code="realWorldCode"
    >
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Login Form -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Login Form</h4>
          <div class="space-y-4">
            <UInput
              v-model="loginEmail"
              type="email"
              label="Email"
              placeholder="Enter your email"
              required
            />
            <UInput
              v-model="loginPassword"
              type="password"
              label="Password"
              placeholder="Enter your password"
              required
            />
            <button class="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition-colors">
              Sign In
            </button>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Contact Form</h4>
          <div class="space-y-4">
            <UInput
              v-model="contactName"
              label="Full Name"
              placeholder="John Doe"
            />
            <UInput
              v-model="contactEmail"
              type="email"
              label="Email"
              placeholder="john@example.com"
            />
            <UInput
              v-model="contactPhone"
              type="tel"
              label="Phone Number"
              placeholder="+1 (555) 123-4567"
            />
            <UInput
              v-model="contactWebsite"
              type="url"
              label="Website (optional)"
              placeholder="https://example.com"
            />
          </div>
        </div>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UInput } from '@/index'

// Basic examples
const basicValue = ref('')
const emailValue = ref('')

// Interactive demo
const demoValue = ref('')
const selectedType = ref('text')
const demoLabel = computed(() => `${selectedType.value.charAt(0).toUpperCase() + selectedType.value.slice(1)} Input`)
const demoPlaceholder = computed(() => {
  const placeholders = {
    text: 'Enter some text',
    email: 'user@example.com',
    password: 'Enter password',
    number: '123',
    tel: '+1 (555) 123-4567',
    url: 'https://example.com',
    search: 'Search...'
  }
  return placeholders[selectedType.value] || 'Enter value'
})
const isDisabled = ref(false)
const isReadonly = ref(false)
const isClearable = ref(true)
const showError = ref(false)
const showHint = ref(false)

// Real-world examples
const loginEmail = ref('')
const loginPassword = ref('')
const contactName = ref('')
const contactEmail = ref('')
const contactPhone = ref('')
const contactWebsite = ref('')

// Code examples
const basicCode = `<UInput
  v-model="value"
  label="Full Name"
  placeholder="Enter your full name"
/>

<UInput
  v-model="email"
  type="email"
  label="Email Address"
  placeholder="user@example.com"
/>`

const interactiveCode = `<UInput
  v-model="value"
  :type="inputType"
  :label="label"
  :placeholder="placeholder"
  :disabled="disabled"
  :readonly="readonly"
  :clearable="clearable"
  :error="error"
  :hint="hint"
/>`

const realWorldCode = `<!-- Login Form -->
<UInput
  v-model="email"
  type="email"
  label="Email"
  placeholder="Enter your email"
  required
/>
<UInput
  v-model="password"
  type="password"
  label="Password"
  placeholder="Enter your password"
  required
/>

<!-- Contact Form -->
<UInput
  v-model="name"
  label="Full Name"
  placeholder="John Doe"
/>
<UInput
  v-model="email"
  type="email"
  label="Email"
  placeholder="john@example.com"
/>
<UInput
  v-model="phone"
  type="tel"
  label="Phone Number"
  placeholder="+1 (555) 123-4567"
/>`
</script>