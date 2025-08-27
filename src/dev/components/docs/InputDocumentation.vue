<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
        <!-- Component Header -->
        <header class="mb-12">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h1 class="text-4xl font-bold text-gray-900">Input</h1>
              <p class="text-lg text-gray-600 mt-2">Text input component for forms and user data entry</p>
            </div>
          </div>
          
          <!-- Quick Stats -->
          <div class="grid grid-cols-4 gap-4 mt-6">
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Props</div>
              <div class="text-2xl font-semibold text-gray-900">12</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Events</div>
              <div class="text-2xl font-semibold text-gray-900">5</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Slots</div>
              <div class="text-2xl font-semibold text-gray-900">4</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Examples</div>
              <div class="text-2xl font-semibold text-gray-900">8</div>
            </div>
          </div>
        </header>

        <!-- Installation Section -->
        <section id="installation" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              📦
            </span>
            Installation
          </h2>
          <div class="bg-gray-900 rounded-lg p-4">
            <code class="text-green-400 text-sm font-mono">
              import { UInput } from '@/components'
            </code>
          </div>
        </section>

        <!-- Basic Usage Section -->
        <section id="basic-usage" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              🚀
            </span>
            Basic Usage
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="mb-4">
              <h3 class="text-lg font-medium text-gray-900 mb-3">Default Input</h3>
              <div class="max-w-md space-y-4">
                <UInput v-model="basicValue" placeholder="Enter text here..." />
                <UInput v-model="labelValue" label="With Label" placeholder="Enter text here..." />
                <UInput v-model="helpValue" label="With Help Text" placeholder="Enter text here..." help="This is helpful information" />
              </div>
            </div>
          </div>
        </section>

        <!-- Variants Section -->
        <section id="variants" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              🎨
            </span>
            Variants
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="max-w-md space-y-6">
              <div>
                <h3 class="text-lg font-medium text-gray-900 mb-3">Outline (Default)</h3>
                <UInput v-model="outlineValue" variant="outline" placeholder="Outline variant" />
              </div>
              
              <div>
                <h3 class="text-lg font-medium text-gray-900 mb-3">Filled</h3>
                <UInput v-model="filledValue" variant="filled" placeholder="Filled variant" />
              </div>
              
              <div>
                <h3 class="text-lg font-medium text-gray-900 mb-3">Underline</h3>
                <UInput v-model="underlineValue" variant="underline" placeholder="Underline variant" />
              </div>
            </div>
          </div>
        </section>

        <!-- Sizes Section -->
        <section id="sizes" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              📏
            </span>
            Sizes
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="max-w-md space-y-4">
              <UInput v-model="xsValue" size="xs" placeholder="Extra Small" />
              <UInput v-model="smValue" size="sm" placeholder="Small" />
              <UInput v-model="mdValue" size="md" placeholder="Medium (Default)" />
              <UInput v-model="lgValue" size="lg" placeholder="Large" />
              <UInput v-model="xlValue" size="xl" placeholder="Extra Large" />
            </div>
          </div>
        </section>

        <!-- Colors Section -->
        <section id="colors" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              🌈
            </span>
            Colors
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="max-w-md space-y-4">
              <UInput v-model="primaryValue" color="primary" label="Primary" placeholder="Primary color" />
              <UInput v-model="successValue" color="success" label="Success" placeholder="Success color" />
              <UInput v-model="warningValue" color="warning" label="Warning" placeholder="Warning color" />
              <UInput v-model="errorValue" color="error" label="Error" placeholder="Error color" />
            </div>
          </div>
        </section>

        <!-- States Section -->
        <section id="states" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              ⚡
            </span>
            States
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="max-w-md space-y-4">
              <UInput v-model="normalValue" placeholder="Normal state" />
              <UInput v-model="disabledValue" disabled placeholder="Disabled state" />
              <UInput v-model="readonlyValue" readonly placeholder="Readonly state" />
              <UInput v-model="loadingValue" loading placeholder="Loading state" />
              <UInput v-model="errorState" error="This field is required" placeholder="Error state" />
            </div>
          </div>
        </section>

        <!-- Validation Section -->
        <section id="validation" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              ✅
            </span>
            Validation
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="max-w-md space-y-4">
              <UInput 
                v-model="emailValue" 
                type="email"
                label="Email Address"
                placeholder="Enter your email"
                :error="emailError"
                required
              />
              <UInput 
                v-model="passwordValue" 
                type="password"
                label="Password"
                placeholder="Enter password"
                :error="passwordError"
                required
              />
              <UInput 
                v-model="phoneValue" 
                type="tel"
                label="Phone Number"
                placeholder="Enter phone number"
                :success="phoneSuccess"
              />
            </div>
          </div>
        </section>

        <!-- Props Section -->
        <section id="props" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              ⚙️
            </span>
            Props
          </h2>
          
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Default</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">modelValue</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">string</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">''</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Input value (v-model)</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">variant</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">'outline' | 'filled' | 'underline'</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">'outline'</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Visual style variant</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">size</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">'xs' | 'sm' | 'md' | 'lg' | 'xl'</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">'md'</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Input size</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">color</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">string</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">'primary'</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Color theme</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">label</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">string</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">-</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Input label</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">placeholder</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">string</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">-</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Placeholder text</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">disabled</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">boolean</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">false</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Disable input interaction</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">readonly</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">boolean</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">false</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Make input read-only</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">error</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">string</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">-</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Error message</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Events Section -->
        <section id="events" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              📡
            </span>
            Events
          </h2>
          
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payload</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">@update:modelValue</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="blue">string</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">Fired when input value changes</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">@focus</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="blue">FocusEvent</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">Fired when input gains focus</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">@blur</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="blue">FocusEvent</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">Fired when input loses focus</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">@keydown</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="blue">KeyboardEvent</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">Fired when key is pressed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Slots Section -->
        <section id="slots" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              🧩
            </span>
            Slots
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="max-w-md space-y-6">
              <div>
                <h3 class="text-lg font-medium text-gray-900 mb-3">Prepend Slot</h3>
                <UInput v-model="prependValue" placeholder="With prepend icon">
                  <template #prepend>
                    <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                  </template>
                </UInput>
              </div>
              
              <div>
                <h3 class="text-lg font-medium text-gray-900 mb-3">Append Slot</h3>
                <UInput v-model="appendValue" placeholder="With append icon">
                  <template #append>
                    <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                  </template>
                </UInput>
              </div>
            </div>
          </div>
        </section>

        <!-- Examples Section -->
        <section id="examples" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              💡
            </span>
            Advanced Examples
          </h2>
          
          <div class="space-y-8">
            <div class="bg-white border border-gray-200 rounded-lg p-6">
              <h3 class="text-lg font-medium text-gray-900 mb-4">Search Input</h3>
              <div class="max-w-md">
                <UInput 
                  v-model="searchExample" 
                  placeholder="Search..." 
                  clearable
                >
                  <template #prepend>
                    <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                  </template>
                </UInput>
              </div>
            </div>
            
            <div class="bg-white border border-gray-200 rounded-lg p-6">
              <h3 class="text-lg font-medium text-gray-900 mb-4">Password Input</h3>
              <div class="max-w-md">
                <UInput 
                  v-model="passwordExample" 
                  :type="showPassword ? 'text' : 'password'"
                  label="Password"
                  placeholder="Enter your password"
                >
                  <template #append>
                    <button @click="showPassword = !showPassword" class="text-gray-400 hover:text-gray-600">
                      <svg v-if="showPassword" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"/>
                      </svg>
                      <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                      </svg>
                    </button>
                  </template>
                </UInput>
              </div>
            </div>
          </div>
        </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { UInput, UBadge } from '@/index'

const showPassword = ref(false)

// Example values
const basicValue = ref('')
const labelValue = ref('')
const helpValue = ref('')
const outlineValue = ref('')
const filledValue = ref('')
const underlineValue = ref('')
const xsValue = ref('')
const smValue = ref('')
const mdValue = ref('')
const lgValue = ref('')
const xlValue = ref('')
const primaryValue = ref('')
const successValue = ref('')
const warningValue = ref('')
const errorValue = ref('')
const normalValue = ref('')
const disabledValue = ref('Disabled content')
const readonlyValue = ref('Readonly content')
const loadingValue = ref('')
const errorState = ref('')
const emailValue = ref('')
const passwordValue = ref('')
const phoneValue = ref('555-0123')
const prependValue = ref('')
const appendValue = ref('')
const searchExample = ref('')
const passwordExample = ref('')

const emailError = computed(() => {
  if (!emailValue.value) return 'Email is required'
  if (!emailValue.value.includes('@')) return 'Please enter a valid email'
  return null
})

const passwordError = computed(() => {
  if (!passwordValue.value) return 'Password is required'
  if (passwordValue.value.length < 6) return 'Password must be at least 6 characters'
  return null
})

const phoneSuccess = computed(() => {
  return phoneValue.value && phoneValue.value.length >= 10 ? 'Valid phone number' : null
})
</script>