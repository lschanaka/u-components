<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          U Vue UI Components
        </h1>
        <p class="text-xl text-gray-600 mb-6">
          Modern Vue 3 UI components with Tailwind CSS and Vuetify-inspired design
        </p>
        <div class="flex justify-center gap-4">
          <UChip color="primary" pill>Vue 3</UChip>
          <UChip color="success" pill>TypeScript</UChip>
          <UChip color="warning" pill>Tailwind CSS</UChip>
        </div>
      </div>

      <!-- Navigation -->
      <div class="mb-8">
        <UCard>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="section in sections"
              :key="section.id"
              :variant="activeSection === section.id ? 'solid' : 'ghost'"
              size="sm"
              @click="scrollToSection(section.id)"
            >
              {{ section.name }}
            </UButton>
          </div>
        </UCard>
      </div>

      <!-- Alerts Section -->
      <section id="alerts" class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Alerts</h2>
        <UCard>
          <div class="space-y-4">
            <UAlert type="primary" title="Info Alert" text="This is an informational alert message." closable />
            <UAlert type="success" title="Success!" text="Your action was completed successfully." variant="filled" />
            <UAlert type="warning" text="Please review your settings before proceeding." variant="outlined" />
            <UAlert type="error" prominent title="Error occurred" text="Something went wrong. Please try again." />
          </div>
        </UCard>
      </section>

      <!-- Form Controls Section -->
      <section id="forms" class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Form Controls</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Checkboxes -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">Checkboxes</h3>
            </template>
            <div class="space-y-4">
              <UCheckbox v-model="checkbox1" label="Default checkbox" />
              <UCheckbox v-model="checkbox2" color="success" label="Success color" />
              <UCheckbox v-model="checkbox3" :indeterminate="true" label="Indeterminate state" />
              <UCheckbox disabled label="Disabled checkbox" />
            </div>
          </UCard>

          <!-- Radio Buttons -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">Radio Buttons</h3>
            </template>
            <div class="space-y-4">
              <URadio v-model="radioValue" value="option1" name="demo" label="Option 1" />
              <URadio v-model="radioValue" value="option2" name="demo" label="Option 2" color="success" />
              <URadio v-model="radioValue" value="option3" name="demo" label="Option 3" color="warning" />
            </div>
          </UCard>

          <!-- Switches -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">Switches</h3>
            </template>
            <div class="space-y-4">
              <USwitch v-model="switch1" label="Default switch" />
              <USwitch v-model="switch2" color="success" size="lg" label="Large success switch" />
              <USwitch v-model="switch3" disabled label="Disabled switch" />
            </div>
          </UCard>

          <!-- Textarea -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">Textarea</h3>
            </template>
            <div class="space-y-4">
              <UTextarea
                v-model="textareaValue"
                placeholder="Enter your message..."
                hint="This textarea auto-resizes as you type"
                :auto-resize="true"
                :show-counter="true"
                :max-length="200"
              />
            </div>
          </UCard>
        </div>
      </section>

      <!-- Chips Section -->
      <section id="chips" class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Chips</h2>
        <UCard>
          <div class="space-y-6">
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Basic Chips</h3>
              <div class="flex flex-wrap gap-2">
                <UChip label="Default" />
                <UChip label="Primary" color="primary" />
                <UChip label="Success" color="success" />
                <UChip label="Warning" color="warning" />
                <UChip label="Error" color="error" />
              </div>
            </div>
            
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Interactive Chips</h3>
              <div class="flex flex-wrap gap-2">
                <UChip label="Clickable" clickable @click="onChipClick" />
                <UChip label="Closable" closable @close="onChipClose" />
                <UChip label="Selected" :selected="true" />
                <UChip label="Pill Style" pill closable />
              </div>
            </div>

            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Chip Variants</h3>
              <div class="flex flex-wrap gap-2">
                <UChip label="Filled" variant="filled" color="primary" />
                <UChip label="Outlined" variant="outlined" color="primary" />
                <UChip label="Text" variant="text" color="primary" />
              </div>
            </div>
          </div>
        </UCard>
      </section>

      <!-- Progress Section -->
      <section id="progress" class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Progress Indicators</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Linear Progress -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">Linear Progress</h3>
            </template>
            <div class="space-y-6">
              <UProgress :value="progressValue" :show-label="true" label="Loading..." :show-value="true" />
              <UProgress :value="75" color="success" size="lg" />
              <UProgress :indeterminate="true" color="warning" />
            </div>
          </UCard>

          <!-- Circular Progress -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">Circular Progress</h3>
            </template>
            <div class="space-y-6">
              <div class="flex items-center gap-4">
                <UProgress variant="circular" :value="progressValue" :show-value="true" />
                <UProgress variant="circular" :value="75" color="success" size="lg" />
                <UProgress variant="circular" :indeterminate="true" color="error" />
              </div>
            </div>
          </UCard>
        </div>
      </section>

      <!-- Spinners Section -->
      <section id="spinners" class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Loading Spinners</h2>
        <UCard>
          <div class="space-y-6">
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Spinner Variants</h3>
              <div class="flex items-center gap-6">
                <USpinner variant="spinner" label="Spinner" />
                <USpinner variant="dots" color="success" label="Dots" />
                <USpinner variant="pulse" color="warning" label="Pulse" />
                <USpinner variant="bars" color="error" label="Bars" />
                <USpinner variant="ring" color="gray" label="Ring" />
              </div>
            </div>
            
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Different Sizes</h3>
              <div class="flex items-center gap-4">
                <USpinner size="xs" />
                <USpinner size="sm" />
                <USpinner size="md" />
                <USpinner size="lg" />
                <USpinner size="xl" />
              </div>
            </div>
          </div>
        </UCard>
      </section>

      <!-- Dividers Section -->
      <section id="dividers" class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Dividers</h2>
        <UCard>
          <div class="space-y-8">
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-4">Basic Dividers</h3>
              <UDivider />
            </div>
            
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-4">Dividers with Text</h3>
              <UDivider label="OR" />
              <br />
              <UDivider label="Continue Reading" text-align="left" />
              <br />
              <UDivider label="The End" text-align="right" />
            </div>
            
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-4">Styled Dividers</h3>
              <UDivider variant="dashed" color="primary" thickness="medium" />
              <br />
              <UDivider variant="dotted" color="success" />
            </div>
          </div>
        </UCard>
      </section>

      <!-- Interactive Demo -->
      <section id="interactive" class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Interactive Demo</h2>
        <UCard>
          <div class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Progress Value</label>
                <input
                  v-model.number="progressValue"
                  type="range"
                  min="0"
                  max="100"
                  class="w-full"
                />
                <span class="text-sm text-gray-500">{{ progressValue }}%</span>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Theme Toggle</label>
                <USwitch v-model="darkMode" label="Dark Mode" />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Notifications</label>
                <USwitch v-model="notifications" color="success" label="Enable Notifications" />
              </div>
            </div>
            
            <UDivider label="Actions" />
            
            <div class="flex gap-3">
              <UButton @click="showSuccessAlert">Show Success Alert</UButton>
              <UButton variant="outline" color="warning" @click="showWarningAlert">Show Warning</UButton>
              <UButton variant="ghost" color="error" @click="showErrorAlert">Show Error</UButton>
            </div>
            
            <!-- Dynamic Alerts -->
            <div v-if="alerts.length > 0" class="space-y-2">
              <UAlert
                v-for="alert in alerts"
                :key="alert.id"
                :type="alert.type"
                :title="alert.title"
                :text="alert.text"
                closable
                @close="removeAlert(alert.id)"
              />
            </div>
          </div>
        </UCard>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import UButton from '@/components/UButton.vue'
import UCard from '@/components/UCard.vue'
import UAlert from '@/components/UAlert.vue'
import UChip from '@/components/UChip.vue'
import UCheckbox from '@/components/UCheckbox.vue'
import URadio from '@/components/URadio.vue'
import USwitch from '@/components/USwitch.vue'
import UTextarea from '@/components/UTextarea.vue'
import UProgress from '@/components/UProgress.vue'
import USpinner from '@/components/USpinner.vue'
import UDivider from '@/components/UDivider.vue'

// Reactive data
const activeSection = ref('alerts')
const progressValue = ref(65)
const darkMode = ref(false)
const notifications = ref(true)

// Form controls
const checkbox1 = ref(true)
const checkbox2 = ref(false)
const checkbox3 = ref(false)
const radioValue = ref('option1')
const switch1 = ref(false)
const switch2 = ref(true)
const switch3 = ref(false)
const textareaValue = ref('This is a sample text in the textarea component with auto-resize functionality.')

// Navigation sections
const sections = [
  { id: 'alerts', name: 'Alerts' },
  { id: 'forms', name: 'Forms' },
  { id: 'chips', name: 'Chips' },
  { id: 'progress', name: 'Progress' },
  { id: 'spinners', name: 'Spinners' },
  { id: 'dividers', name: 'Dividers' },
  { id: 'interactive', name: 'Interactive' }
]

// Alerts system
const alerts = ref<Array<{ id: number; type: string; title: string; text: string }>>([])
let alertId = 0

function scrollToSection(sectionId: string) {
  activeSection.value = sectionId
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

function onChipClick() {
  console.log('Chip clicked!')
}

function onChipClose() {
  console.log('Chip closed!')
}

function showSuccessAlert() {
  alerts.value.push({
    id: ++alertId,
    type: 'success',
    title: 'Success!',
    text: 'Your action was completed successfully.'
  })
}

function showWarningAlert() {
  alerts.value.push({
    id: ++alertId,
    type: 'warning',
    title: 'Warning',
    text: 'Please review your settings before proceeding.'
  })
}

function showErrorAlert() {
  alerts.value.push({
    id: ++alertId,
    type: 'error',
    title: 'Error',
    text: 'Something went wrong. Please try again.'
  })
}

function removeAlert(id: number) {
  const index = alerts.value.findIndex(alert => alert.id === id)
  if (index > -1) {
    alerts.value.splice(index, 1)
  }
}
</script>