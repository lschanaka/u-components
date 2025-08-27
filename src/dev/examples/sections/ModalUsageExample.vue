<template>
  <div class="space-y-8">
    <!-- Basic Usage -->
    <ComponentExample
      title="Basic Usage"
      description="Simple modal dialogs with different configurations"
      :code="basicCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <UButton @click="basicModal = true">Basic Modal</UButton>
        <UButton @click="scrollableModal = true" variant="outline">Scrollable Content</UButton>
        <UButton @click="persistentModal = true" variant="ghost">Persistent Modal</UButton>
      </div>
      
      <!-- Basic Modal -->
      <UModal v-model="basicModal">
        <template #header>
          <h3 class="text-lg font-semibold">Basic Modal</h3>
        </template>
        <p class="text-gray-600">This is a basic modal dialog with header and footer sections.</p>
        <template #footer>
          <div class="flex space-x-2">
            <UButton @click="basicModal = false" variant="outline">Cancel</UButton>
            <UButton @click="basicModal = false">Confirm</UButton>
          </div>
        </template>
      </UModal>
      
      <!-- Scrollable Modal -->
      <UModal v-model="scrollableModal" scrollable>
        <template #header>
          <h3 class="text-lg font-semibold">Scrollable Modal</h3>
        </template>
        <div class="space-y-4">
          <p v-for="i in 20" :key="i" class="text-gray-600">
            This is paragraph {{ i }} with some content to demonstrate scrollable behavior in the modal.
          </p>
        </div>
        <template #footer>
          <UButton @click="scrollableModal = false" variant="outline">Close</UButton>
        </template>
      </UModal>
      
      <!-- Persistent Modal -->
      <UModal v-model="persistentModal" persistent>
        <template #header>
          <h3 class="text-lg font-semibold">Persistent Modal</h3>
        </template>
        <p class="text-gray-600">This modal cannot be closed by clicking outside or pressing Escape.</p>
        <template #footer>
          <UButton @click="persistentModal = false">Close Modal</UButton>
        </template>
      </UModal>
    </ComponentExample>

    <!-- Interactive Demo -->
    <ComponentExample
      title="Interactive Demo"
      description="Explore different modal configurations"
      :code="interactiveCode"
    >
      <div class="space-y-6">
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <UButton @click="demoModal = true" :size="selectedSize" :variant="buttonVariant">
                Open {{ selectedSize.toUpperCase() }} Modal
              </UButton>
              
              <UModal 
                v-model="demoModal" 
                :size="selectedModalSize"
                :persistent="isPersistent"
                :scrollable="isScrollable"
              >
                <template #header>
                  <div class="flex items-center justify-between">
                    <h3 class="text-lg font-semibold">{{ modalTitle }}</h3>
                    <UBadge v-if="showBadge" :color="badgeColor" size="sm">{{ badgeText }}</UBadge>
                  </div>
                </template>
                
                <div class="space-y-4">
                  <p class="text-gray-600">{{ modalContent }}</p>
                  
                  <div v-if="showForm" class="space-y-3">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input v-model="formData.name" class="w-full border border-gray-300 rounded px-3 py-2">
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input v-model="formData.email" type="email" class="w-full border border-gray-300 rounded px-3 py-2">
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
                      <textarea v-model="formData.message" rows="3" class="w-full border border-gray-300 rounded px-3 py-2"></textarea>
                    </div>
                  </div>
                  
                  <div v-if="isScrollable && showLongContent" class="space-y-2">
                    <p v-for="i in 15" :key="i" class="text-sm text-gray-600">
                      Additional content paragraph {{ i }} to demonstrate scrollable behavior.
                    </p>
                  </div>
                </div>
                
                <template #footer>
                  <div class="flex items-center justify-between">
                    <span v-if="showFooterInfo" class="text-sm text-gray-500">{{ new Date().toLocaleDateString() }}</span>
                    <div class="flex space-x-2">
                      <UButton @click="demoModal = false" variant="outline">Cancel</UButton>
                      <UButton @click="handleModalAction" :color="selectedColor">{{ actionText }}</UButton>
                    </div>
                  </div>
                </template>
              </UModal>
            </div>
            
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Modal Size</label>
                  <select v-model="selectedModalSize" class="w-full border border-gray-300 rounded px-3 py-2">
                    <option value="sm">Small</option>
                    <option value="md">Medium</option>
                    <option value="lg">Large</option>
                    <option value="xl">Extra Large</option>
                    <option value="full">Full Screen</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Button Size</label>
                  <select v-model="selectedSize" class="w-full border border-gray-300 rounded px-3 py-2">
                    <option value="sm">Small</option>
                    <option value="md">Medium</option>
                    <option value="lg">Large</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Action Color</label>
                  <select v-model="selectedColor" class="w-full border border-gray-300 rounded px-3 py-2">
                    <option value="primary">Primary</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                    <option value="error">Error</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Action Text</label>
                  <input v-model="actionText" class="w-full border border-gray-300 rounded px-3 py-2">
                </div>
              </div>
              
              <div class="grid grid-cols-2 gap-4">
                <label class="flex items-center">
                  <input type="checkbox" v-model="isPersistent" class="mr-2">
                  <span class="text-sm">Persistent</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isScrollable" class="mr-2">
                  <span class="text-sm">Scrollable</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showForm" class="mr-2">
                  <span class="text-sm">Show Form</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showBadge" class="mr-2">
                  <span class="text-sm">Show Badge</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showFooterInfo" class="mr-2">
                  <span class="text-sm">Footer Info</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showLongContent" class="mr-2">
                  <span class="text-sm">Long Content</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Real-world Examples -->
    <ComponentExample
      title="Real-world Examples"
      description="Common modal patterns and use cases"
      :code="realWorldCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <UButton @click="confirmModal = true" variant="outline" color="error">Delete Item</UButton>
        <UButton @click="settingsModal = true" variant="outline">Settings</UButton>
        <UButton @click="imageModal = true" variant="outline">View Image</UButton>
        <UButton @click="loginModal = true" variant="outline">Sign In</UButton>
      </div>

      <!-- Confirmation Modal -->
      <UModal v-model="confirmModal" size="sm">
        <template #header>
          <div class="flex items-center">
            <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
              <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900">Confirm Deletion</h3>
          </div>
        </template>
        
        <div class="space-y-3">
          <p class="text-gray-600">Are you sure you want to delete this item? This action cannot be undone.</p>
          <div class="bg-red-50 border border-red-200 rounded p-3">
            <p class="text-sm text-red-800 font-medium">This will permanently remove:</p>
            <ul class="text-sm text-red-700 mt-1 ml-4 list-disc">
              <li>All associated data</li>
              <li>Related configurations</li>
              <li>Connected integrations</li>
            </ul>
          </div>
        </div>
        
        <template #footer>
          <div class="flex space-x-2">
            <UButton @click="confirmModal = false" variant="outline">Cancel</UButton>
            <UButton @click="handleDelete" color="error">Delete</UButton>
          </div>
        </template>
      </UModal>

      <!-- Settings Modal -->
      <UModal v-model="settingsModal" size="lg" scrollable>
        <template #header>
          <h3 class="text-lg font-semibold">Application Settings</h3>
        </template>
        
        <div class="space-y-6">
          <div>
            <h4 class="text-md font-semibold text-gray-900 mb-3">General</h4>
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <div>
                  <label class="text-sm font-medium text-gray-700">Notifications</label>
                  <p class="text-xs text-gray-500">Receive email notifications</p>
                </div>
                <input type="checkbox" v-model="settings.notifications" class="rounded">
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <label class="text-sm font-medium text-gray-700">Dark Mode</label>
                  <p class="text-xs text-gray-500">Switch to dark theme</p>
                </div>
                <input type="checkbox" v-model="settings.darkMode" class="rounded">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Language</label>
                <select v-model="settings.language" class="w-full border border-gray-300 rounded px-3 py-2">
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
            </div>
          </div>
          
          <div>
            <h4 class="text-md font-semibold text-gray-900 mb-3">Privacy</h4>
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <div>
                  <label class="text-sm font-medium text-gray-700">Analytics</label>
                  <p class="text-xs text-gray-500">Help improve our service</p>
                </div>
                <input type="checkbox" v-model="settings.analytics" class="rounded">
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <label class="text-sm font-medium text-gray-700">Marketing Emails</label>
                  <p class="text-xs text-gray-500">Receive product updates</p>
                </div>
                <input type="checkbox" v-model="settings.marketing" class="rounded">
              </div>
            </div>
          </div>
        </div>
        
        <template #footer>
          <div class="flex space-x-2">
            <UButton @click="settingsModal = false" variant="outline">Cancel</UButton>
            <UButton @click="saveSettings" color="success">Save Settings</UButton>
          </div>
        </template>
      </UModal>

      <!-- Image Modal -->
      <UModal v-model="imageModal" size="xl">
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold">Image Gallery</h3>
            <UBadge size="sm" color="gray">1 of 3</UBadge>
          </div>
        </template>
        
        <div class="space-y-4">
          <div class="w-full h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
            <span class="text-white text-lg font-medium">Sample Image</span>
          </div>
          <div class="text-center">
            <h4 class="text-md font-semibold text-gray-900">Mountain Landscape</h4>
            <p class="text-sm text-gray-600">Beautiful mountain view captured at sunset</p>
          </div>
        </div>
        
        <template #footer>
          <div class="flex items-center justify-between">
            <div class="flex space-x-2">
              <button class="p-2 text-gray-400 hover:text-gray-600 rounded">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                </svg>
              </button>
              <button class="p-2 text-gray-400 hover:text-gray-600 rounded">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
            <div class="flex space-x-2">
              <UButton @click="downloadImage" variant="outline" size="sm">Download</UButton>
              <UButton @click="imageModal = false" variant="outline">Close</UButton>
            </div>
          </div>
        </template>
      </UModal>

      <!-- Login Modal -->
      <UModal v-model="loginModal" size="md">
        <template #header>
          <div class="text-center">
            <h3 class="text-lg font-semibold">Welcome Back</h3>
            <p class="text-sm text-gray-600 mt-1">Sign in to your account</p>
          </div>
        </template>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              v-model="loginData.email" 
              type="email" 
              placeholder="Enter your email"
              class="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              v-model="loginData.password" 
              type="password" 
              placeholder="Enter your password"
              class="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
          </div>
          <div class="flex items-center justify-between">
            <label class="flex items-center">
              <input type="checkbox" v-model="loginData.remember" class="mr-2">
              <span class="text-sm text-gray-600">Remember me</span>
            </label>
            <button class="text-sm text-primary-600 hover:text-primary-700">
              Forgot password?
            </button>
          </div>
        </div>
        
        <template #footer>
          <div class="space-y-3">
            <UButton @click="handleLogin" class="w-full" :loading="isLoggingIn">
              {{ isLoggingIn ? 'Signing in...' : 'Sign In' }}
            </UButton>
            <div class="text-center">
              <span class="text-sm text-gray-600">Don't have an account? </span>
              <button class="text-sm text-primary-600 hover:text-primary-700 font-medium">
                Sign up
              </button>
            </div>
          </div>
        </template>
      </UModal>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UModal, UButton, UBadge } from '@/index'

// Basic modals
const basicModal = ref(false)
const scrollableModal = ref(false)
const persistentModal = ref(false)

// Interactive demo
const demoModal = ref(false)
const selectedModalSize = ref('md')
const selectedSize = ref('md')
const selectedColor = ref('primary')
const buttonVariant = ref('solid')
const modalTitle = ref('Demo Modal')
const modalContent = ref('This is a demo modal with configurable options. You can customize the appearance using the controls on the right.')
const actionText = ref('Confirm')
const isPersistent = ref(false)
const isScrollable = ref(false)
const showForm = ref(false)
const showBadge = ref(false)
const showFooterInfo = ref(true)
const showLongContent = ref(false)
const badgeColor = ref('primary')
const badgeText = ref('New')

const formData = ref({
  name: '',
  email: '',
  message: ''
})

// Real-world examples
const confirmModal = ref(false)
const settingsModal = ref(false)
const imageModal = ref(false)
const loginModal = ref(false)

const settings = ref({
  notifications: true,
  darkMode: false,
  language: 'en',
  analytics: true,
  marketing: false
})

const loginData = ref({
  email: '',
  password: '',
  remember: false
})

const isLoggingIn = ref(false)

// Methods
function handleModalAction() {
  console.log('Modal action clicked')
  demoModal.value = false
}

function handleDelete() {
  console.log('Item deleted')
  confirmModal.value = false
  // Simulate delete action
}

function saveSettings() {
  console.log('Settings saved:', settings.value)
  settingsModal.value = false
  // Simulate save action
}

function downloadImage() {
  console.log('Image downloaded')
  // Simulate download
}

function handleLogin() {
  if (!loginData.value.email || !loginData.value.password) {
    return
  }
  
  isLoggingIn.value = true
  
  // Simulate login
  setTimeout(() => {
    isLoggingIn.value = false
    loginModal.value = false
    loginData.value = { email: '', password: '', remember: false }
    console.log('Login successful')
  }, 2000)
}

// Code examples
const basicCode = `<UModal v-model="isOpen">
  <template #header>
    <h3 class="text-lg font-semibold">Modal Title</h3>
  </template>
  
  <p>Modal content goes here...</p>
  
  <template #footer>
    <div class="flex space-x-2">
      <UButton @click="isOpen = false" variant="outline">Cancel</UButton>
      <UButton @click="confirm">Confirm</UButton>
    </div>
  </template>
</UModal>

<UModal v-model="scrollableModal" scrollable>
  <!-- Long content that scrolls -->
</UModal>

<UModal v-model="persistentModal" persistent>
  <!-- Cannot be closed by clicking outside -->
</UModal>`

const interactiveCode = `<UModal 
  v-model="isOpen"
  :size="size"
  :persistent="persistent"
  :scrollable="scrollable"
>
  <template #header>
    <h3>{{ title }}</h3>
  </template>
  
  <div>{{ content }}</div>
  
  <template #footer>
    <UButton @click="handleAction">{{ actionText }}</UButton>
  </template>
</UModal>`

const realWorldCode = `<!-- Confirmation Dialog -->
<UModal v-model="confirmDelete" size="sm">
  <template #header>
    <div class="flex items-center">
      <WarningIcon class="w-6 h-6 text-red-600 mr-3" />
      <h3>Confirm Deletion</h3>
    </div>
  </template>
  
  <p>Are you sure? This action cannot be undone.</p>
  
  <template #footer>
    <div class="flex space-x-2">
      <UButton @click="confirmDelete = false" variant="outline">Cancel</UButton>
      <UButton @click="deleteItem" color="error">Delete</UButton>
    </div>
  </template>
</UModal>

<!-- Settings Modal -->
<UModal v-model="showSettings" size="lg" scrollable>
  <template #header>
    <h3>Application Settings</h3>
  </template>
  
  <div class="space-y-6">
    <!-- Settings form -->
  </div>
  
  <template #footer>
    <UButton @click="saveSettings" color="success">Save Settings</UButton>
  </template>
</UModal>

<!-- Login Modal -->
<UModal v-model="showLogin" size="md">
  <template #header>
    <div class="text-center">
      <h3>Welcome Back</h3>
    </div>
  </template>
  
  <form @submit.prevent="login" class="space-y-4">
    <input v-model="email" type="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Password" />
  </form>
  
  <template #footer>
    <UButton @click="login" class="w-full" :loading="isLoading">
      Sign In
    </UButton>
  </template>
</UModal>`
</script>