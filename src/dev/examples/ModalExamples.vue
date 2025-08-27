<template>
  <div class="space-y-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Modal Examples</h1>
      <p class="text-lg text-gray-600">
        Modal dialogs for overlaying content, confirmations, and forms.
      </p>
    </div>

    <!-- Basic Modal -->
    <ComponentExample 
      title="Basic Modal" 
      description="Simple modal with title and content"
      :code="basicCode"
    >
      <div>
        <UButton @click="basicModal = true">Open Basic Modal</UButton>
        
        <UModal v-model="basicModal" title="Confirmation">
          <p class="mb-4">Are you sure you want to delete this item? This action cannot be undone.</p>
          
          <template #footer>
            <div class="flex justify-end space-x-2">
              <UButton variant="outline" @click="basicModal = false">Cancel</UButton>
              <UButton color="error" @click="handleDelete">Delete</UButton>
            </div>
          </template>
        </UModal>
      </div>
    </ComponentExample>

    <!-- Modal Sizes -->
    <ComponentExample 
      title="Modal Sizes" 
      description="Different modal sizes for various content types"
      :code="sizesCode"
    >
      <div class="flex flex-wrap gap-3">
        <UButton size="sm" @click="smModal = true">Small Modal</UButton>
        <UButton @click="mdModal = true">Medium Modal</UButton>
        <UButton @click="lgModal = true">Large Modal</UButton>
        <UButton @click="xlModal = true">Extra Large</UButton>
        
        <UModal v-model="smModal" title="Small Modal" size="sm">
          <p>This is a small modal perfect for simple confirmations.</p>
        </UModal>
        
        <UModal v-model="mdModal" title="Medium Modal" size="md">
          <p>This is a medium modal suitable for most content types including forms and detailed information.</p>
        </UModal>
        
        <UModal v-model="lgModal" title="Large Modal" size="lg">
          <div class="space-y-4">
            <p>This is a large modal that provides more space for complex content.</p>
            <p>It can accommodate detailed forms, tables, or rich content layouts.</p>
            <p>Perfect for data entry forms or comprehensive information displays.</p>
          </div>
        </UModal>
        
        <UModal v-model="xlModal" title="Extra Large Modal" size="xl">
          <div class="space-y-4">
            <p>This extra large modal provides maximum space for complex layouts.</p>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-2">
                <h4 class="font-semibold">Left Column</h4>
                <p>Content in the left column</p>
                <p>More content here</p>
              </div>
              <div class="space-y-2">
                <h4 class="font-semibold">Right Column</h4>
                <p>Content in the right column</p>
                <p>Additional information</p>
              </div>
            </div>
          </div>
        </UModal>
      </div>
    </ComponentExample>

    <!-- Fullscreen Modal -->
    <ComponentExample 
      title="Fullscreen Modal" 
      description="Modal that takes up the entire viewport"
      :code="fullscreenCode"
    >
      <div>
        <UButton @click="fullscreenModal = true">Open Fullscreen Modal</UButton>
        
        <UModal v-model="fullscreenModal" title="Application Settings" fullscreen>
          <div class="p-6 space-y-6">
            <div>
              <h3 class="text-xl font-semibold mb-4">General Settings</h3>
              <div class="space-y-4">
                <UInput v-model="settingName" label="Application Name" />
                <UInput v-model="settingEmail" label="Contact Email" />
                <UTextarea v-model="settingDescription" label="Description" rows="4" />
              </div>
            </div>
            
            <div>
              <h3 class="text-xl font-semibold mb-4">Preferences</h3>
              <div class="space-y-4">
                <UCheckbox v-model="enableNotifications" label="Enable notifications" />
                <UCheckbox v-model="autoSave" label="Auto-save changes" />
                <UCheckbox v-model="darkMode" label="Dark mode" />
              </div>
            </div>
          </div>
          
          <template #footer>
            <div class="flex justify-end space-x-2">
              <UButton variant="outline" @click="fullscreenModal = false">Cancel</UButton>
              <UButton @click="saveSettings">Save Settings</UButton>
            </div>
          </template>
        </UModal>
      </div>
    </ComponentExample>

    <!-- Persistent Modal -->
    <ComponentExample 
      title="Persistent Modal" 
      description="Modal that cannot be closed by clicking the overlay"
      :code="persistentCode"
    >
      <div>
        <UButton @click="persistentModal = true" color="warning">Open Persistent Modal</UButton>
        
        <UModal v-model="persistentModal" title="Important Notice" persistent>
          <div class="space-y-4">
            <p><strong>This modal requires your attention!</strong></p>
            <p>You must make a choice before continuing. Clicking outside will not close this modal.</p>
            <p>Please select one of the options below:</p>
          </div>
          
          <template #footer>
            <div class="flex justify-end space-x-2">
              <UButton variant="outline" @click="handleReject">Reject</UButton>
              <UButton @click="handleAccept" color="success">Accept</UButton>
            </div>
          </template>
        </UModal>
      </div>
    </ComponentExample>

    <!-- Form Modal -->
    <ComponentExample 
      title="Form Modal" 
      description="Modal containing a form for data entry"
      :code="formCode"
    >
      <div>
        <UButton @click="formModal = true">Add New User</UButton>
        
        <UModal v-model="formModal" title="Add New User">
          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <UInput v-model="formData.firstName" label="First Name" required />
              <UInput v-model="formData.lastName" label="Last Name" required />
            </div>
            <UInput v-model="formData.email" type="email" label="Email Address" required />
            <USelect 
              v-model="formData.role" 
              label="Role" 
              :options="roleOptions"
              required 
            />
            <UTextarea v-model="formData.bio" label="Bio" placeholder="Tell us about yourself..." />
          </form>
          
          <template #footer>
            <div class="flex justify-end space-x-2">
              <UButton variant="outline" @click="formModal = false">Cancel</UButton>
              <UButton @click="handleSubmit" :disabled="!isFormValid">Add User</UButton>
            </div>
          </template>
        </UModal>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { UModal, UButton, UInput, UTextarea, USelect, UCheckbox } from '@/index'
import ComponentExample from '../components/ComponentExample.vue'

// Modal states
const basicModal = ref(false)
const smModal = ref(false)
const mdModal = ref(false)
const lgModal = ref(false)
const xlModal = ref(false)
const fullscreenModal = ref(false)
const persistentModal = ref(false)
const formModal = ref(false)

// Settings form data
const settingName = ref('My Application')
const settingEmail = ref('admin@example.com')
const settingDescription = ref('')
const enableNotifications = ref(true)
const autoSave = ref(false)
const darkMode = ref(false)

// User form data
const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  role: '',
  bio: ''
})

const roleOptions = [
  'Admin',
  'Editor',
  'Viewer',
  'Guest'
]

const isFormValid = computed(() => {
  return formData.value.firstName && 
         formData.value.lastName && 
         formData.value.email && 
         formData.value.role
})

// Methods
function handleDelete() {
  console.log('Item deleted')
  basicModal.value = false
}

function saveSettings() {
  console.log('Settings saved')
  fullscreenModal.value = false
}

function handleAccept() {
  console.log('Accepted')
  persistentModal.value = false
}

function handleReject() {
  console.log('Rejected')
  persistentModal.value = false
}

function handleSubmit() {
  if (isFormValid.value) {
    console.log('User added:', formData.value)
    formModal.value = false
    // Reset form
    formData.value = {
      firstName: '',
      lastName: '',
      email: '',
      role: '',
      bio: ''
    }
  }
}

// Code examples
const basicCode = `<UButton @click="isOpen = true">Open Modal</UButton>

<UModal v-model="isOpen" title="Confirmation">
  <p>Are you sure you want to delete this item?</p>
  
  <template #footer>
    <div class="flex justify-end space-x-2">
      <UButton variant="outline" @click="isOpen = false">Cancel</UButton>
      <UButton color="error" @click="handleDelete">Delete</UButton>
    </div>
  </template>
</UModal>`

const sizesCode = `<!-- Different modal sizes -->
<UModal v-model="smModal" title="Small Modal" size="sm">
  <p>Small modal content</p>
</UModal>

<UModal v-model="mdModal" title="Medium Modal" size="md">
  <p>Medium modal content</p>
</UModal>

<UModal v-model="lgModal" title="Large Modal" size="lg">
  <p>Large modal content</p>
</UModal>

<UModal v-model="xlModal" title="Extra Large Modal" size="xl">
  <p>Extra large modal content</p>
</UModal>`

const fullscreenCode = `<UModal v-model="fullscreenModal" title="Settings" fullscreen>
  <div class="p-6">
    <h3>Application Settings</h3>
    <p>Configure your preferences here.</p>
  </div>
</UModal>`

const persistentCode = `<UModal v-model="persistentModal" title="Important Notice" persistent>
  <p>This modal cannot be closed by clicking outside.</p>
  
  <template #footer>
    <div class="flex justify-end space-x-2">
      <UButton variant="outline" @click="handleReject">Reject</UButton>
      <UButton @click="handleAccept">Accept</UButton>
    </div>
  </template>
</UModal>`

const formCode = `<UModal v-model="formModal" title="Add New User">
  <form class="space-y-4">
    <div class="grid grid-cols-2 gap-4">
      <UInput v-model="firstName" label="First Name" />
      <UInput v-model="lastName" label="Last Name" />
    </div>
    <UInput v-model="email" type="email" label="Email" />
    <USelect v-model="role" label="Role" :options="roles" />
  </form>
  
  <template #footer>
    <div class="flex justify-end space-x-2">
      <UButton variant="outline" @click="formModal = false">Cancel</UButton>
      <UButton @click="handleSubmit">Add User</UButton>
    </div>
  </template>
</UModal>`
</script>