<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-2">
            U Vue UI Components
          </h1>
          <p class="text-xl text-gray-600 mb-4">
            Comprehensive Form Components with Vuetify-inspired Design
          </p>
          <div class="flex justify-center gap-2">
            <UChip color="primary" variant="filled" size="sm">Vue 3</UChip>
            <UChip color="success" variant="filled" size="sm">TypeScript</UChip>
            <UChip color="warning" variant="filled" size="sm">Tailwind CSS</UChip>
            <UChip color="error" variant="filled" size="sm">Form Validation</UChip>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Navigation Tabs -->
      <div class="mb-8">
        <nav class="flex space-x-1 bg-gray-100 rounded-lg p-1">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            :class="getTabClasses(tab.id)"
            @click="activeTab = tab.id"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>

      <!-- User Profile Form -->
      <div v-if="activeTab === 'profile'" class="space-y-8">
        <UAlert 
          type="primary" 
          variant="tonal" 
          title="User Profile Form"
          text="Complete form showcasing all input components with validation"
        />
        
        <form @submit.prevent="handleSubmit" class="space-y-8">
          <!-- Personal Information -->
          <UCard elevated>
            <template #header>
              <h3 class="text-lg font-semibold flex items-center">
                <svg class="h-5 w-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Personal Information
              </h3>
            </template>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UInput
                v-model="form.firstName"
                label="First Name"
                placeholder="Enter your first name"
                :error="errors.firstName"
                required
              />
              
              <UInput
                v-model="form.lastName"
                label="Last Name"
                placeholder="Enter your last name"
                :error="errors.lastName"
                required
              />
              
              <UInput
                v-model="form.email"
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                icon="@"
                :error="errors.email"
                clearable
                required
              />
              
              <UInput
                v-model="form.phone"
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 123-4567"
                :error="errors.phone"
              />
              
              <div class="md:col-span-2">
                <UTextarea
                  v-model="form.bio"
                  label="Biography"
                  placeholder="Tell us about yourself..."
                  :auto-resize="true"
                  :show-counter="true"
                  :max-length="500"
                  hint="Optional: Share a brief description about yourself"
                />
              </div>
            </div>
          </UCard>

          <!-- Preferences -->
          <UCard elevated>
            <template #header>
              <h3 class="text-lg font-semibold flex items-center">
                <svg class="h-5 w-5 mr-2 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Preferences & Settings
              </h3>
            </template>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <USelect
                v-model="form.country"
                label="Country"
                :options="countries"
                placeholder="Select your country"
                searchable
                :error="errors.country"
                required
              />
              
              <USelect
                v-model="form.languages"
                label="Languages"
                :options="languages"
                placeholder="Select languages you speak"
                multiple
                searchable
                :max-chips="2"
                hint="Select all languages you're comfortable with"
              />
              
              <USelect
                v-model="form.jobTitle"
                label="Job Title"
                :options="jobTitles"
                placeholder="Select your job title"
                searchable
                clearable
              />
              
              <div class="space-y-4">
                <USwitch
                  v-model="form.notifications.email"
                  label="Email Notifications"
                  color="primary"
                />
                <USwitch
                  v-model="form.notifications.sms"
                  label="SMS Notifications"
                  color="success"
                />
                <USwitch
                  v-model="form.notifications.newsletter"
                  label="Newsletter Subscription"
                  color="warning"
                />
              </div>
            </div>
          </UCard>

          <!-- Experience & Skills -->
          <UCard elevated>
            <template #header>
              <h3 class="text-lg font-semibold flex items-center">
                <svg class="h-5 w-5 mr-2 text-warning-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Experience & Skills
              </h3>
            </template>
            
            <div class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <USlider
                  v-model="form.experience"
                  label="Years of Experience"
                  :min="0"
                  :max="50"
                  :step="1"
                  color="primary"
                  :show-value="true"
                  :show-labels="true"
                />
                
                <USlider
                  v-model="form.salaryRange"
                  label="Expected Salary Range (K$)"
                  :min="30"
                  :max="200"
                  :step="5"
                  range
                  color="success"
                  :show-value="true"
                  :show-labels="true"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-3">
                  Primary Skills
                </label>
                <div class="flex flex-wrap gap-2">
                  <UChip
                    v-for="skill in availableSkills"
                    :key="skill"
                    :label="skill"
                    :clickable="true"
                    :selected="form.skills.includes(skill)"
                    @click="toggleSkill(skill)"
                  />
                </div>
              </div>
            </div>
          </UCard>

          <!-- File Uploads -->
          <UCard elevated>
            <template #header>
              <h3 class="text-lg font-semibold flex items-center">
                <svg class="h-5 w-5 mr-2 text-error-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Documents & Files
              </h3>
            </template>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UFileInput
                v-model="form.resume"
                label="Resume/CV"
                accept=".pdf,.doc,.docx"
                :max-size="5 * 1024 * 1024"
                hint="Upload your resume in PDF or DOC format (max 5MB)"
              />
              
              <UFileInput
                v-model="form.portfolio"
                label="Portfolio Files"
                accept="image/*,.pdf"
                multiple
                :max-files="5"
                :max-size="10 * 1024 * 1024"
                hint="Upload portfolio files (max 5 files, 10MB each)"
              />
            </div>
          </UCard>

          <!-- Agreement -->
          <UCard elevated>
            <div class="space-y-4">
              <div class="flex items-start">
                <UCheckbox
                  v-model="form.agreement.terms"
                  :error="errors.terms"
                  class="mt-1"
                />
                <div class="ml-3">
                  <label class="text-sm font-medium text-gray-700">
                    I agree to the 
                    <a href="#" class="text-primary-600 hover:text-primary-500">Terms of Service</a>
                    and 
                    <a href="#" class="text-primary-600 hover:text-primary-500">Privacy Policy</a>
                  </label>
                </div>
              </div>
              
              <div class="flex items-start">
                <UCheckbox v-model="form.agreement.marketing" />
                <div class="ml-3">
                  <label class="text-sm font-medium text-gray-700">
                    I would like to receive marketing communications
                  </label>
                  <p class="text-sm text-gray-500">
                    Optional: Stay updated with our latest news and offers
                  </p>
                </div>
              </div>
            </div>
          </UCard>

          <!-- Actions -->
          <div class="flex flex-col sm:flex-row gap-4 justify-between">
            <div class="flex gap-3">
              <UButton 
                type="submit" 
                :loading="isSubmitting"
                size="lg"
              >
                Save Profile
              </UButton>
              <UButton 
                variant="outline" 
                size="lg"
                @click="handlePreview"
              >
                Preview
              </UButton>
            </div>
            
            <UButton 
              variant="ghost" 
              color="error"
              size="lg"
              @click="handleReset"
            >
              Reset Form
            </UButton>
          </div>
        </form>
      </div>

      <!-- Component Showcase -->
      <div v-if="activeTab === 'components'">
        <!-- Include the existing AppExpanded content here -->
        <div class="text-center mb-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-4">
            Component Showcase
          </h2>
          <p class="text-gray-600">
            Interactive examples of all available components
          </p>
        </div>
        <!-- Component examples would go here -->
      </div>

      <!-- Form Data Preview -->
      <div v-if="activeTab === 'preview'">
        <UCard elevated>
          <template #header>
            <h3 class="text-lg font-semibold">Form Data Preview</h3>
          </template>
          
          <pre class="bg-gray-50 p-4 rounded-md text-sm overflow-x-auto">{{ JSON.stringify(form, null, 2) }}</pre>
        </UCard>
      </div>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <UCard class="max-w-md w-full">
        <div class="text-center py-4">
          <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-success-100 mb-4">
            <svg class="h-6 w-6 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">
            Profile Saved Successfully!
          </h3>
          <p class="text-sm text-gray-500 mb-4">
            Your profile has been updated with all the new information.
          </p>
          <UButton @click="showSuccessModal = false">
            Close
          </UButton>
        </div>
      </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { cn } from '@/utils/cn'

// Import all components
import UAlert from '@/components/UAlert.vue'
import UButton from '@/components/UButton.vue'
import UCard from '@/components/UCard.vue'
import UChip from '@/components/UChip.vue'
import UInput from '@/components/UInput.vue'
import UTextarea from '@/components/UTextarea.vue'
import USelect from '@/components/USelect.vue'
import USwitch from '@/components/USwitch.vue'
import USlider from '@/components/USlider.vue'
import UFileInput from '@/components/UFileInput.vue'
import UCheckbox from '@/components/UCheckbox.vue'

// Reactive data
const activeTab = ref('profile')
const isSubmitting = ref(false)
const showSuccessModal = ref(false)

const tabs = [
  { id: 'profile', name: 'Complete Form' },
  { id: 'components', name: 'Components' },
  { id: 'preview', name: 'Data Preview' }
]

// Form data
const form = reactive({
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 123-4567',
  bio: 'Experienced full-stack developer with a passion for creating elegant solutions to complex problems.',
  country: 'United States',
  languages: ['English', 'Spanish'],
  jobTitle: 'Senior Full Stack Developer',
  notifications: {
    email: true,
    sms: false,
    newsletter: true
  },
  experience: 8,
  salaryRange: [80, 120] as [number, number],
  skills: ['Vue.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
  resume: null as File | null,
  portfolio: [] as File[],
  agreement: {
    terms: false,
    marketing: true
  }
})

// Validation errors
const errors = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  country: '',
  terms: ''
})

// Options data
const countries = [
  'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 
  'Spain', 'Italy', 'Netherlands', 'Australia', 'Japan', 'Other'
]

const languages = [
  'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese',
  'Dutch', 'Russian', 'Chinese', 'Japanese', 'Korean', 'Arabic'
]

const jobTitles = [
  'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
  'Senior Frontend Developer', 'Senior Backend Developer', 'Senior Full Stack Developer',
  'Lead Developer', 'Engineering Manager', 'CTO', 'Product Manager',
  'UI/UX Designer', 'DevOps Engineer', 'Data Scientist', 'Other'
]

const availableSkills = [
  'Vue.js', 'React', 'Angular', 'TypeScript', 'JavaScript', 'Node.js',
  'Python', 'Java', 'C#', 'PHP', 'Ruby', 'Go', 'Rust',
  'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'AWS', 'Docker', 'Kubernetes'
]

// Computed properties
const getTabClasses = computed(() => (tabId: string) => {
  return cn(
    'flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors duration-200',
    {
      'bg-white text-primary-700 shadow-sm': activeTab.value === tabId,
      'text-gray-500 hover:text-gray-700 hover:bg-gray-50': activeTab.value !== tabId
    }
  )
})

// Methods
function toggleSkill(skill: string) {
  const index = form.skills.indexOf(skill)
  if (index > -1) {
    form.skills.splice(index, 1)
  } else {
    form.skills.push(skill)
  }
}

function validateForm() {
  // Reset errors
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })

  let isValid = true

  if (!form.firstName.trim()) {
    errors.firstName = 'First name is required'
    isValid = false
  }

  if (!form.lastName.trim()) {
    errors.lastName = 'Last name is required'
    isValid = false
  }

  if (!form.email.trim()) {
    errors.email = 'Email is required'
    isValid = false
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    errors.email = 'Email is invalid'
    isValid = false
  }

  if (!form.country) {
    errors.country = 'Country is required'
    isValid = false
  }

  if (!form.agreement.terms) {
    errors.terms = 'You must agree to the terms of service'
    isValid = false
  }

  return isValid
}

async function handleSubmit() {
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  isSubmitting.value = false
  showSuccessModal.value = true
}

function handlePreview() {
  activeTab.value = 'preview'
}

function handleReset() {
  if (confirm('Are you sure you want to reset the form? All data will be lost.')) {
    Object.assign(form, {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      bio: '',
      country: '',
      languages: [],
      jobTitle: '',
      notifications: {
        email: false,
        sms: false,
        newsletter: false
      },
      experience: 0,
      salaryRange: [50, 100] as [number, number],
      skills: [],
      resume: null,
      portfolio: [],
      agreement: {
        terms: false,
        marketing: false
      }
    })
    
    // Reset errors
    Object.keys(errors).forEach(key => {
      errors[key as keyof typeof errors] = ''
    })
  }
}
</script>