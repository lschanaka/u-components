<template>
  <div class="space-y-8">
    <!-- Basic Usage -->
    <ComponentExample
      title="Basic Usage"
      description="Essential button variants and interactions"
      :code="basicCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="space-y-3">
          <h5 class="text-sm font-medium text-gray-700">Primary Actions</h5>
          <div class="space-y-2">
            <UButton @click="handleClick('primary')">Primary Button</UButton>
            <UButton variant="outline" @click="handleClick('outline')">Outline Button</UButton>
            <UButton variant="ghost" @click="handleClick('ghost')">Ghost Button</UButton>
          </div>
        </div>
        <div class="space-y-3">
          <h5 class="text-sm font-medium text-gray-700">Secondary Actions</h5>
          <div class="space-y-2">
            <UButton variant="soft" @click="handleClick('soft')">Soft Button</UButton>
            <UButton variant="text" @click="handleClick('text')">Text Button</UButton>
            <UButton disabled @click="handleClick('disabled')">Disabled</UButton>
          </div>
        </div>
        <div class="space-y-3">
          <h5 class="text-sm font-medium text-gray-700">With Loading</h5>
          <div class="space-y-2">
            <UButton :loading="isLoading" @click="toggleLoading">{{ isLoading ? 'Loading...' : 'Click to Load' }}</UButton>
            <UButton variant="outline" :loading="isLoading2" @click="toggleLoading2">Save Changes</UButton>
          </div>
        </div>
      </div>
      <div v-if="lastClickedButton" class="mt-4 p-3 bg-blue-50 rounded-lg">
        <p class="text-sm text-blue-700">Last clicked: <code class="font-mono">{{ lastClickedButton }}</code></p>
      </div>
    </ComponentExample>

    <!-- Interactive Demo -->
    <ComponentExample
      title="Interactive Demo"
      description="Explore different button configurations"
      :code="interactiveCode"
    >
      <div class="space-y-6">
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="flex items-center justify-center p-8 border-2 border-dashed border-gray-200 rounded-lg">
              <UButton
                :variant="selectedVariant"
                :color="selectedColor"
                :size="selectedSize"
                :disabled="isDisabled"
                :loading="isButtonLoading"
                :pill="isPill"
                :block="isBlock"
                :icon="isIcon"
                @click="handleDemoClick"
              >
                <template v-if="!isIcon">
                  {{ buttonText }}
                </template>
                <template v-if="isIcon">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                  </svg>
                </template>
              </UButton>
            </div>
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Variant</label>
                  <select v-model="selectedVariant" class="w-full border border-gray-300 rounded-md px-3 py-2">
                    <option value="solid">Solid</option>
                    <option value="outline">Outline</option>
                    <option value="ghost">Ghost</option>
                    <option value="soft">Soft</option>
                    <option value="text">Text</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Color</label>
                  <select v-model="selectedColor" class="w-full border border-gray-300 rounded-md px-3 py-2">
                    <option value="primary">Primary</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                    <option value="error">Error</option>
                    <option value="gray">Gray</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Size</label>
                  <select v-model="selectedSize" class="w-full border border-gray-300 rounded-md px-3 py-2">
                    <option value="xs">XS</option>
                    <option value="sm">SM</option>
                    <option value="md">MD</option>
                    <option value="lg">LG</option>
                    <option value="xl">XL</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Text</label>
                  <input v-model="buttonText" class="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="Button text">
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <label class="flex items-center">
                  <input type="checkbox" v-model="isDisabled" class="mr-2">
                  <span class="text-sm">Disabled</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isButtonLoading" class="mr-2">
                  <span class="text-sm">Loading</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isPill" class="mr-2">
                  <span class="text-sm">Pill</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isBlock" class="mr-2">
                  <span class="text-sm">Block</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isIcon" class="mr-2">
                  <span class="text-sm">Icon Only</span>
                </label>
              </div>
            </div>
          </div>
          <div class="mt-4 p-4 bg-gray-50 rounded-lg">
            <p class="text-sm font-medium text-gray-700 mb-2">Current Configuration:</p>
            <div class="grid grid-cols-3 gap-4 text-sm">
              <div>Variant: <code class="bg-white px-2 py-1 rounded">{{ selectedVariant }}</code></div>
              <div>Color: <code class="bg-white px-2 py-1 rounded">{{ selectedColor }}</code></div>
              <div>Size: <code class="bg-white px-2 py-1 rounded">{{ selectedSize }}</code></div>
            </div>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Real-world Examples -->
    <ComponentExample
      title="Real-world Examples"
      description="Common button patterns and use cases"
      :code="realWorldCode"
    >
      <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <!-- Action Toolbar -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Action Toolbar</h4>
          <div class="space-y-4">
            <div class="flex flex-wrap gap-2">
              <UButton size="sm" @click="handleAction('create')">
                <template #leading>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                  </svg>
                </template>
                Create
              </UButton>
              <UButton variant="outline" size="sm" @click="handleAction('edit')">
                <template #leading>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                  </svg>
                </template>
                Edit
              </UButton>
              <UButton variant="outline" color="error" size="sm" @click="handleAction('delete')">
                <template #leading>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                </template>
                Delete
              </UButton>
              <UButton variant="ghost" size="sm" @click="handleAction('more')">
                <template #leading>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/>
                  </svg>
                </template>
                More
              </UButton>
            </div>
            <p class="text-sm text-gray-600">Last action: <code class="bg-gray-100 px-2 py-1 rounded">{{ lastAction || 'none' }}</code></p>
          </div>
        </div>

        <!-- Form Actions -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Form Actions</h4>
          <div class="space-y-4">
            <div class="grid grid-cols-1 gap-3">
              <UButton 
                :loading="isSaving" 
                @click="handleSave"
                color="success"
              >
                <template v-if="!isSaving" #leading>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                </template>
                {{ isSaving ? 'Saving...' : 'Save Changes' }}
              </UButton>
              <div class="flex gap-2">
                <UButton variant="outline" @click="handleCancel" class="flex-1">Cancel</UButton>
                <UButton variant="ghost" @click="handleReset" class="flex-1">Reset</UButton>
              </div>
            </div>
            <div class="text-sm text-gray-600">
              <p v-if="formStatus">Status: <span class="font-medium">{{ formStatus }}</span></p>
            </div>
          </div>
        </div>

        <!-- CTA Section -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Call-to-Action</h4>
          <div class="space-y-4">
            <div class="text-center space-y-3">
              <UButton size="lg" pill @click="handleCTA('primary')">
                Get Started Free
                <template #trailing>
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                  </svg>
                </template>
              </UButton>
              <div>
                <UButton variant="text" @click="handleCTA('secondary')">
                  Learn More
                </UButton>
              </div>
            </div>
            <p class="text-sm text-gray-600 text-center">CTA clicks: <code class="bg-gray-100 px-2 py-1 rounded">{{ ctaClicks }}</code></p>
          </div>
        </div>

        <!-- Icon Buttons -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Icon Buttons</h4>
          <div class="space-y-4">
            <div class="flex items-center gap-2">
              <UButton icon size="sm" variant="outline" @click="handleIcon('search')" title="Search">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </UButton>
              <UButton icon size="sm" variant="outline" @click="handleIcon('favorite')" title="Favorite">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </UButton>
              <UButton icon size="sm" variant="outline" @click="handleIcon('share')" title="Share">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"/>
                </svg>
              </UButton>
              <UButton icon size="sm" variant="outline" color="error" @click="handleIcon('delete')" title="Delete">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </UButton>
            </div>
            <p class="text-sm text-gray-600">Last icon action: <code class="bg-gray-100 px-2 py-1 rounded">{{ lastIconAction || 'none' }}</code></p>
          </div>
        </div>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UButton } from '@/index'

// Basic examples
const lastClickedButton = ref('')
const isLoading = ref(false)
const isLoading2 = ref(false)

// Interactive demo
const selectedVariant = ref('solid')
const selectedColor = ref('primary')
const selectedSize = ref('md')
const buttonText = ref('Demo Button')
const isDisabled = ref(false)
const isButtonLoading = ref(false)
const isPill = ref(false)
const isBlock = ref(false)
const isIcon = ref(false)

// Real-world examples
const lastAction = ref('')
const isSaving = ref(false)
const formStatus = ref('')
const ctaClicks = ref(0)
const lastIconAction = ref('')

function handleClick(buttonType: string) {
  lastClickedButton.value = buttonType
}

function toggleLoading() {
  isLoading.value = !isLoading.value
  setTimeout(() => {
    isLoading.value = false
  }, 2000)
}

function toggleLoading2() {
  isLoading2.value = !isLoading2.value
  setTimeout(() => {
    isLoading2.value = false
  }, 3000)
}

function handleDemoClick() {
  if (!isDisabled.value && !isButtonLoading.value) {
    console.log('Demo button clicked!')
  }
}

function handleAction(action: string) {
  lastAction.value = action
}

function handleSave() {
  isSaving.value = true
  formStatus.value = 'Saving...'
  
  setTimeout(() => {
    isSaving.value = false
    formStatus.value = 'Saved successfully!'
    
    setTimeout(() => {
      formStatus.value = ''
    }, 2000)
  }, 2000)
}

function handleCancel() {
  formStatus.value = 'Cancelled'
  setTimeout(() => {
    formStatus.value = ''
  }, 1500)
}

function handleReset() {
  formStatus.value = 'Reset to defaults'
  setTimeout(() => {
    formStatus.value = ''
  }, 1500)
}

function handleCTA(type: string) {
  ctaClicks.value++
  console.log(`CTA clicked: ${type}`)
}

function handleIcon(action: string) {
  lastIconAction.value = action
}

// Code examples
const basicCode = `<UButton @click="handleClick">Primary Button</UButton>
<UButton variant="outline">Outline Button</UButton>
<UButton variant="ghost">Ghost Button</UButton>
<UButton variant="soft">Soft Button</UButton>
<UButton variant="text">Text Button</UButton>
<UButton disabled>Disabled</UButton>
<UButton :loading="isLoading">Loading Button</UButton>`

const interactiveCode = `<UButton
  :variant="variant"
  :color="color"
  :size="size"
  :disabled="disabled"
  :loading="loading"
  :pill="pill"
  :block="block"
  :icon="icon"
  @click="handleClick"
>
  Button Text
</UButton>`

const realWorldCode = `<!-- Action Toolbar -->
<UButton size="sm">
  <template #leading>
    <PlusIcon class="w-4 h-4" />
  </template>
  Create
</UButton>

<!-- Form Actions -->
<UButton 
  :loading="isSaving" 
  color="success"
  @click="handleSave"
>
  <template v-if="!isSaving" #leading>
    <CheckIcon class="w-4 h-4" />
  </template>
  {{ isSaving ? 'Saving...' : 'Save Changes' }}
</UButton>

<!-- CTA Button -->
<UButton size="lg" pill>
  Get Started Free
  <template #trailing>
    <ArrowRightIcon class="w-5 h-5" />
  </template>
</UButton>

<!-- Icon Button -->
<UButton icon variant="outline" title="Search">
  <SearchIcon class="w-4 h-4" />
</UButton>`
</script>