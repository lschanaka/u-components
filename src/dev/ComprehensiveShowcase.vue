<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-gray-900">Vue UI Components Showcase</h1>
            <div class="ml-4 flex items-center space-x-2">
              <UBadge color="primary">v2.0.0</UBadge>
              <UBadge color="success">30+ Components</UBadge>
              <UBadge color="warning">Advanced</UBadge>
            </div>
          </div>
          
          <div class="flex items-center space-x-4">
            <URating v-model="headerRating" :max-rating="5" size="sm" show-value />
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Main Tabs -->
      <UTabs 
        v-model="activeSection"
        :tabs="sectionTabs"
        variant="pills"
        size="lg"
        color="primary"
        class="mb-8"
      >
        <!-- Advanced Form Components -->
        <template #panel-0>
          <div class="space-y-8">
            <UAlert 
              type="primary" 
              variant="tonal"
              title="Advanced Form Components"
              text="Comprehensive form components with search, filtering, and advanced interactions"
            />
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <!-- Autocomplete Examples -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Autocomplete Components</h3>
                </template>
                
                <div class="space-y-6">
                  <!-- Basic Autocomplete -->
                  <div>
                    <h4 class="font-medium mb-3">Basic Autocomplete</h4>
                    <UAutocomplete
                      v-model="autocompleteValue"
                      :options="countries"
                      label="Country"
                      placeholder="Search countries..."
                      option-label="name"
                      option-value="code"
                      searchable
                      clearable
                    />
                    <p v-if="autocompleteValue" class="text-sm text-gray-600 mt-1">
                      Selected: {{ autocompleteValue }}
                    </p>
                  </div>

                  <!-- Multiple Autocomplete -->
                  <div>
                    <h4 class="font-medium mb-3">Multiple Selection</h4>
                    <UAutocomplete
                      v-model="multipleAutocomplete"
                      :options="skills"
                      label="Skills"
                      placeholder="Select your skills..."
                      multiple
                      searchable
                      clearable
                    />
                    <p v-if="multipleAutocomplete.length > 0" class="text-sm text-gray-600 mt-1">
                      Selected: {{ multipleAutocomplete.join(', ') }}
                    </p>
                  </div>

                  <!-- With Custom Options -->
                  <div>
                    <h4 class="font-medium mb-3">Rich Options</h4>
                    <UAutocomplete
                      v-model="richAutocomplete"
                      :options="users"
                      label="Assign User"
                      placeholder="Search users..."
                      option-label="name"
                      option-value="id"
                      option-description="email"
                      searchable
                      clearable
                    />
                  </div>
                </div>
              </UCard>

              <!-- Combobox Examples -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Combobox Components</h3>
                </template>
                
                <div class="space-y-6">
                  <!-- Basic Combobox -->
                  <div>
                    <h4 class="font-medium mb-3">Basic Combobox</h4>
                    <UCombobox
                      v-model="comboboxValue"
                      :options="frameworks"
                      label="Framework"
                      placeholder="Choose or create framework..."
                      creatable
                      @create="handleCreateFramework"
                    />
                  </div>

                  <!-- Multiple Combobox with Tags -->
                  <div>
                    <h4 class="font-medium mb-3">Multiple with Tags</h4>
                    <UCombobox
                      v-model="multipleTags"
                      :options="availableTags"
                      label="Tags"
                      placeholder="Select or create tags..."
                      multiple
                      creatable
                      @create="handleCreateTag"
                    />
                  </div>

                  <!-- Custom Create Function -->
                  <div>
                    <h4 class="font-medium mb-3">Custom Create</h4>
                    <UCombobox
                      v-model="categoryValue"
                      :options="categories"
                      label="Category"
                      placeholder="Select or create category..."
                      creatable
                      create-text="Create category"
                      :create-function="createCategoryFunction"
                      option-label="name"
                      option-value="id"
                      @create="handleCreateCategory"
                    />
                  </div>
                </div>
              </UCard>

              <!-- Rating Components -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Rating Components</h3>
                </template>
                
                <div class="space-y-6">
                  <!-- Basic Rating -->
                  <div>
                    <h4 class="font-medium mb-3">Basic Rating</h4>
                    <URating 
                      v-model="basicRating" 
                      label="Rate this product"
                      show-text
                      show-value
                    />
                  </div>

                  <!-- Different Sizes -->
                  <div>
                    <h4 class="font-medium mb-3">Different Sizes</h4>
                    <div class="space-y-3">
                      <div class="flex items-center space-x-4">
                        <span class="w-16 text-sm">Extra Small:</span>
                        <URating v-model="ratingXs" size="xs" />
                      </div>
                      <div class="flex items-center space-x-4">
                        <span class="w-16 text-sm">Small:</span>
                        <URating v-model="ratingSm" size="sm" />
                      </div>
                      <div class="flex items-center space-x-4">
                        <span class="w-16 text-sm">Medium:</span>
                        <URating v-model="ratingMd" size="md" />
                      </div>
                      <div class="flex items-center space-x-4">
                        <span class="w-16 text-sm">Large:</span>
                        <URating v-model="ratingLg" size="lg" />
                      </div>
                      <div class="flex items-center space-x-4">
                        <span class="w-16 text-sm">Extra Large:</span>
                        <URating v-model="ratingXl" size="xl" />
                      </div>
                    </div>
                  </div>

                  <!-- Different Colors -->
                  <div>
                    <h4 class="font-medium mb-3">Different Colors</h4>
                    <div class="space-y-3">
                      <div class="flex items-center space-x-4">
                        <span class="w-16 text-sm">Primary:</span>
                        <URating v-model="ratingPrimary" color="primary" />
                      </div>
                      <div class="flex items-center space-x-4">
                        <span class="w-16 text-sm">Success:</span>
                        <URating v-model="ratingSuccess" color="success" />
                      </div>
                      <div class="flex items-center space-x-4">
                        <span class="w-16 text-sm">Warning:</span>
                        <URating v-model="ratingWarning" color="warning" />
                      </div>
                      <div class="flex items-center space-x-4">
                        <span class="w-16 text-sm">Error:</span>
                        <URating v-model="ratingError" color="error" />
                      </div>
                    </div>
                  </div>

                  <!-- Custom Max Rating -->
                  <div>
                    <h4 class="font-medium mb-3">Custom Max Rating</h4>
                    <URating 
                      v-model="rating10"
                      :max-rating="10"
                      label="Rate out of 10"
                      show-value
                      color="primary"
                    />
                  </div>

                  <!-- Readonly and Disabled -->
                  <div>
                    <h4 class="font-medium mb-3">States</h4>
                    <div class="space-y-3">
                      <div>
                        <span class="text-sm text-gray-600 block mb-1">Readonly:</span>
                        <URating :modelValue="4.5" readonly show-value />
                      </div>
                      <div>
                        <span class="text-sm text-gray-600 block mb-1">Disabled:</span>
                        <URating :modelValue="3" disabled show-value />
                      </div>
                    </div>
                  </div>
                </div>
              </UCard>

              <!-- Color Picker -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Color Picker</h3>
                </template>
                
                <div class="space-y-6">
                  <!-- Basic Color Picker -->
                  <div>
                    <h4 class="font-medium mb-3">Basic Color Picker</h4>
                    <UColorPicker
                      v-model="selectedColor"
                      label="Choose Color"
                      placeholder="Select a color"
                    />
                    <div v-if="selectedColor" class="mt-2 flex items-center space-x-2">
                      <div class="w-6 h-6 rounded border border-gray-300" :style="{ backgroundColor: selectedColor }"></div>
                      <span class="text-sm font-mono">{{ selectedColor }}</span>
                    </div>
                  </div>

                  <!-- With Alpha -->
                  <div>
                    <h4 class="font-medium mb-3">With Alpha Channel</h4>
                    <UColorPicker
                      v-model="colorWithAlpha"
                      label="Color with Transparency"
                      show-alpha
                      format="rgb"
                    />
                  </div>

                  <!-- Preset Colors Only -->
                  <div>
                    <h4 class="font-medium mb-3">Preset Colors Only</h4>
                    <UColorPicker
                      v-model="presetColor"
                      label="Brand Colors"
                      :show-palette="false"
                      :preset-colors="brandColors"
                    />
                  </div>

                  <!-- Different Formats -->
                  <div>
                    <h4 class="font-medium mb-3">Format Toggle</h4>
                    <UColorPicker
                      v-model="formatColor"
                      label="Toggle Format"
                      format-toggle
                    />
                  </div>
                </div>
              </UCard>
            </div>
          </div>
        </template>

        <!-- Form Showcase -->
        <template #panel-1>
          <div class="space-y-8">
            <UAlert 
              type="success" 
              variant="tonal"
              title="Complete Form Example"
              text="A comprehensive form showcasing all advanced components working together"
            />
            
            <form @submit.prevent="handleFormSubmit" class="space-y-8">
              <!-- Personal Information Section -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Personal Information</h3>
                </template>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <UInput 
                    v-model="formData.firstName"
                    label="First Name"
                    placeholder="Enter first name"
                    required
                  />
                  <UInput 
                    v-model="formData.lastName"
                    label="Last Name"
                    placeholder="Enter last name"
                    required
                  />
                  <UInput 
                    v-model="formData.email"
                    label="Email"
                    type="email"
                    placeholder="Enter email"
                    required
                  />
                  <UAutocomplete
                    v-model="formData.country"
                    :options="countries"
                    label="Country"
                    placeholder="Select country"
                    option-label="name"
                    option-value="code"
                    required
                  />
                </div>
              </UCard>

              <!-- Professional Information -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Professional Information</h3>
                </template>
                
                <div class="space-y-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <UInput 
                      v-model="formData.jobTitle"
                      label="Job Title"
                      placeholder="Enter job title"
                    />
                    <UInput 
                      v-model="formData.company"
                      label="Company"
                      placeholder="Enter company name"
                    />
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <UCombobox
                      v-model="formData.primarySkill"
                      :options="skills"
                      label="Primary Skill"
                      placeholder="Select or add primary skill"
                      creatable
                    />
                    <UAutocomplete
                      v-model="formData.skills"
                      :options="skills"
                      label="Additional Skills"
                      placeholder="Select your skills"
                      multiple
                      searchable
                    />
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <USlider
                      v-model="formData.experience"
                      label="Years of Experience"
                      :min="0"
                      :max="30"
                      show-value
                    />
                    <div>
                      <URating 
                        v-model="formData.skillLevel"
                        label="Skill Level"
                        show-text
                        :rating-texts="['Beginner', 'Novice', 'Intermediate', 'Advanced', 'Expert']"
                      />
                    </div>
                  </div>
                </div>
              </UCard>

              <!-- Preferences -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Preferences</h3>
                </template>
                
                <div class="space-y-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <UColorPicker
                      v-model="formData.favoriteColor"
                      label="Favorite Color"
                      placeholder="Pick your favorite color"
                    />
                    <USelect
                      v-model="formData.timezone"
                      :options="timezones"
                      label="Timezone"
                      placeholder="Select timezone"
                      searchable
                    />
                  </div>
                  
                  <UTextarea
                    v-model="formData.bio"
                    label="Bio"
                    placeholder="Tell us about yourself..."
                    :rows="4"
                    :max-length="500"
                    show-counter
                  />
                  
                  <div class="space-y-3">
                    <h4 class="font-medium">Notifications</h4>
                    <UCheckbox 
                      v-model="formData.emailNotifications"
                      label="Email notifications"
                    />
                    <UCheckbox 
                      v-model="formData.smsNotifications"
                      label="SMS notifications"
                    />
                    <UCheckbox 
                      v-model="formData.marketingEmails"
                      label="Marketing emails"
                    />
                  </div>
                  
                  <UCombobox
                    v-model="formData.tags"
                    :options="availableTags"
                    label="Tags"
                    placeholder="Add tags for categorization"
                    multiple
                    creatable
                    create-text="Add tag"
                  />
                </div>
              </UCard>

              <!-- Form Actions -->
              <div class="flex justify-end space-x-4">
                <UButton variant="outline" @click="resetForm">
                  Reset Form
                </UButton>
                <UButton type="submit" color="primary" :loading="submitting">
                  Save Profile
                </UButton>
              </div>
            </form>
          </div>
        </template>

        <!-- Component Gallery -->
        <template #panel-2>
          <div class="space-y-8">
            <UAlert 
              type="warning" 
              variant="tonal"
              title="Component Gallery"
              text="Visual showcase of all components in various configurations"
            />
            
            <!-- Interactive Components Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <!-- Ratings Showcase -->
              <UCard>
                <template #header>
                  <h4 class="font-semibold">Rating Variations</h4>
                </template>
                <div class="space-y-4">
                  <div class="text-center">
                    <h5 class="text-sm font-medium mb-2">Product Rating</h5>
                    <URating v-model="galleryRating1" size="lg" show-value />
                  </div>
                  <UDivider />
                  <div class="text-center">
                    <h5 class="text-sm font-medium mb-2">Service Quality</h5>
                    <URating v-model="galleryRating2" color="success" show-text />
                  </div>
                  <UDivider />
                  <div class="text-center">
                    <h5 class="text-sm font-medium mb-2">Overall Experience</h5>
                    <URating 
                      v-model="galleryRating3" 
                      :max-rating="10" 
                      color="primary" 
                      size="sm"
                      show-value
                    />
                  </div>
                </div>
              </UCard>

              <!-- Color Swatches -->
              <UCard>
                <template #header>
                  <h4 class="font-semibold">Color Selection</h4>
                </template>
                <div class="space-y-4">
                  <div>
                    <h5 class="text-sm font-medium mb-2">Theme Color</h5>
                    <UColorPicker
                      v-model="themeColor"
                      :preset-colors="themeColors"
                      :show-palette="false"
                      size="sm"
                    />
                  </div>
                  <div>
                    <h5 class="text-sm font-medium mb-2">Accent Color</h5>
                    <UColorPicker
                      v-model="accentColor"
                      size="sm"
                      show-alpha
                    />
                  </div>
                  <div class="pt-2">
                    <h5 class="text-sm font-medium mb-3">Color Preview</h5>
                    <div class="grid grid-cols-2 gap-2">
                      <div 
                        class="h-16 rounded border border-gray-200 flex items-center justify-center text-white text-xs font-medium"
                        :style="{ backgroundColor: themeColor }"
                      >
                        Theme
                      </div>
                      <div 
                        class="h-16 rounded border border-gray-200 flex items-center justify-center text-white text-xs font-medium"
                        :style="{ backgroundColor: accentColor }"
                      >
                        Accent
                      </div>
                    </div>
                  </div>
                </div>
              </UCard>

              <!-- Search Components -->
              <UCard>
                <template #header>
                  <h4 class="font-semibold">Search & Select</h4>
                </template>
                <div class="space-y-4">
                  <UAutocomplete
                    v-model="gallerySearch"
                    :options="searchOptions"
                    placeholder="Search anything..."
                    size="sm"
                    searchable
                    clearable
                  />
                  <UCombobox
                    v-model="galleryTags"
                    :options="galleryTagOptions"
                    placeholder="Add tags..."
                    multiple
                    creatable
                    size="sm"
                  />
                </div>
              </UCard>

              <!-- Progress & Status -->
              <UCard>
                <template #header>
                  <h4 class="font-semibold">Progress & Status</h4>
                </template>
                <div class="space-y-4">
                  <div>
                    <div class="flex justify-between text-sm mb-1">
                      <span>Completion</span>
                      <span>{{ progressValue }}%</span>
                    </div>
                    <UProgress :value="progressValue" color="primary" />
                  </div>
                  <div>
                    <USlider 
                      v-model="progressValue"
                      :min="0"
                      :max="100"
                      show-value
                      color="primary"
                    />
                  </div>
                  <div class="flex justify-center">
                    <USpinner 
                      v-if="progressValue < 100"
                      :size="progressValue < 50 ? 'sm' : 'md'"
                      :color="progressValue < 33 ? 'error' : progressValue < 66 ? 'warning' : 'success'"
                    />
                    <div v-else class="text-green-600 text-center">
                      <CheckCircleIcon class="h-8 w-8 mx-auto mb-1" />
                      <span class="text-sm font-medium">Complete!</span>
                    </div>
                  </div>
                </div>
              </UCard>

              <!-- Interactive Elements -->
              <UCard>
                <template #header>
                  <h4 class="font-semibold">Interactive Elements</h4>
                </template>
                <div class="space-y-4">
                  <div class="flex items-center space-x-2">
                    <USwitch v-model="switchValue" />
                    <span class="text-sm">{{ switchValue ? 'Enabled' : 'Disabled' }}</span>
                  </div>
                  <div class="space-y-2">
                    <UCheckbox v-model="checkboxes.option1" label="Option 1" />
                    <UCheckbox v-model="checkboxes.option2" label="Option 2" />
                    <UCheckbox v-model="checkboxes.option3" label="Option 3" />
                  </div>
                  <URadio 
                    v-model="radioValue"
                    :options="[
                      { label: 'Small', value: 'sm' },
                      { label: 'Medium', value: 'md' },
                      { label: 'Large', value: 'lg' }
                    ]"
                  />
                </div>
              </UCard>

              <!-- Status & Feedback -->
              <UCard>
                <template #header>
                  <h4 class="font-semibold">Status & Feedback</h4>
                </template>
                <div class="space-y-4">
                  <div class="flex flex-wrap gap-2">
                    <UBadge color="primary">Primary</UBadge>
                    <UBadge color="success">Success</UBadge>
                    <UBadge color="warning">Warning</UBadge>
                    <UBadge color="error">Error</UBadge>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <UChip color="primary" variant="tonal" size="sm">Tonal</UChip>
                    <UChip color="success" variant="outline" size="sm">Outline</UChip>
                    <UChip color="warning" variant="filled" size="sm" closable>Closable</UChip>
                  </div>
                  <div class="flex justify-center space-x-2">
                    <UAvatar name="A" size="xs" />
                    <UAvatar name="B" size="sm" color="success" />
                    <UAvatar name="C" size="md" color="warning" />
                    <UAvatar name="D" size="lg" color="error" />
                  </div>
                </div>
              </UCard>
            </div>
          </div>
        </template>
      </UTabs>
    </div>

    <!-- Success Modal -->
    <UModal 
      v-model="successModal"
      title="Profile Saved Successfully!"
      size="md"
    >
      <div class="text-center py-4">
        <CheckCircleIcon class="h-16 w-16 text-green-500 mx-auto mb-4" />
        <p class="text-gray-600 mb-4">Your profile has been saved with all the selected preferences.</p>
        <UButton color="primary" @click="successModal = false">
          Continue
        </UButton>
      </div>
    </UModal>

    <!-- Loading Overlay -->
    <div
      v-if="submitting"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg p-6 flex items-center space-x-3">
        <USpinner size="md" />
        <span class="text-gray-700">Saving profile...</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  UAlert, UAutocomplete, UAvatar, UBadge, UButton, UCard, UCheckbox, UChip,
  UColorPicker, UCombobox, UDivider, UInput, UModal, UProgress, URadio,
  URating, USelect, USlider, USpinner, USwitch, UTabs, UTextarea
} from '@/index'

// State
const activeSection = ref(0)
const headerRating = ref(4.5)
const submitting = ref(false)
const successModal = ref(false)

const sectionTabs = [
  { label: 'Advanced Components', value: 0, badge: 'New' },
  { label: 'Complete Form', value: 1, icon: 'form' },
  { label: 'Component Gallery', value: 2, icon: 'gallery' }
]

// Advanced Components Data
const autocompleteValue = ref('')
const multipleAutocomplete = ref<string[]>([])
const richAutocomplete = ref('')
const comboboxValue = ref('')
const multipleTags = ref<string[]>(['vue', 'typescript'])
const categoryValue = ref('')

// Rating Values
const basicRating = ref(4)
const ratingXs = ref(3)
const ratingSm = ref(4)
const ratingMd = ref(5)
const ratingLg = ref(2)
const ratingXl = ref(4.5)
const ratingPrimary = ref(3)
const ratingSuccess = ref(4)
const ratingWarning = ref(5)
const ratingError = ref(2)
const rating10 = ref(7)

// Color Picker Values
const selectedColor = ref('#3b82f6')
const colorWithAlpha = ref('rgba(59, 130, 246, 0.8)')
const presetColor = ref('#10b981')
const formatColor = ref('#f59e0b')

// Form Data
const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  country: '',
  jobTitle: '',
  company: '',
  primarySkill: '',
  skills: [] as string[],
  experience: 5,
  skillLevel: 3,
  favoriteColor: '#6366f1',
  timezone: '',
  bio: '',
  emailNotifications: true,
  smsNotifications: false,
  marketingEmails: false,
  tags: [] as string[]
})

// Gallery Values
const galleryRating1 = ref(4.5)
const galleryRating2 = ref(5)
const galleryRating3 = ref(8)
const themeColor = ref('#3b82f6')
const accentColor = ref('#10b981')
const gallerySearch = ref('')
const galleryTags = ref<string[]>(['featured'])
const progressValue = ref(67)
const switchValue = ref(true)
const checkboxes = ref({
  option1: true,
  option2: false,
  option3: true
})
const radioValue = ref('md')

// Options Data
const countries = [
  { name: 'United States', code: 'US' },
  { name: 'Canada', code: 'CA' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'Germany', code: 'DE' },
  { name: 'France', code: 'FR' },
  { name: 'Japan', code: 'JP' },
  { name: 'Australia', code: 'AU' },
  { name: 'Brazil', code: 'BR' },
  { name: 'India', code: 'IN' },
  { name: 'China', code: 'CN' }
]

const skills = [
  'JavaScript', 'TypeScript', 'Vue.js', 'React', 'Angular', 'Node.js',
  'Python', 'Java', 'C++', 'PHP', 'Ruby', 'Go', 'Rust', 'Swift',
  'Flutter', 'React Native', 'Docker', 'Kubernetes', 'AWS', 'Azure'
]

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com' }
]

const frameworks = [
  'Vue.js', 'React', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js', 'Astro'
]

const availableTags = [
  'frontend', 'backend', 'fullstack', 'mobile', 'desktop', 'web',
  'api', 'database', 'devops', 'testing', 'security', 'performance'
]

const categories = [
  { id: 1, name: 'Development' },
  { id: 2, name: 'Design' },
  { id: 3, name: 'Marketing' },
  { id: 4, name: 'Sales' }
]

const timezones = [
  'UTC-12:00', 'UTC-11:00', 'UTC-10:00', 'UTC-09:00', 'UTC-08:00',
  'UTC-07:00', 'UTC-06:00', 'UTC-05:00', 'UTC-04:00', 'UTC-03:00',
  'UTC-02:00', 'UTC-01:00', 'UTC+00:00', 'UTC+01:00', 'UTC+02:00',
  'UTC+03:00', 'UTC+04:00', 'UTC+05:00', 'UTC+06:00', 'UTC+07:00',
  'UTC+08:00', 'UTC+09:00', 'UTC+10:00', 'UTC+11:00', 'UTC+12:00'
]

const brandColors = [
  '#1f2937', '#374151', '#6b7280', '#9ca3af',
  '#3b82f6', '#1d4ed8', '#1e40af', '#1e3a8a',
  '#10b981', '#059669', '#047857', '#065f46',
  '#f59e0b', '#d97706', '#b45309', '#92400e'
]

const themeColors = [
  '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7',
  '#ec4899', '#f43f5e', '#ef4444', '#f97316',
  '#f59e0b', '#eab308', '#84cc16', '#22c55e',
  '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9'
]

const searchOptions = [
  'Components', 'Templates', 'Themes', 'Icons', 'Documentation',
  'Examples', 'Tutorials', 'Plugins', 'Tools', 'Resources'
]

const galleryTagOptions = [
  'featured', 'popular', 'new', 'trending', 'recommended'
]

// Methods
function handleCreateFramework(value: string) {
  frameworks.push(value)
}

function handleCreateTag(value: string) {
  if (!availableTags.includes(value)) {
    availableTags.push(value)
  }
}

function handleCreateCategory(value: string) {
  const newId = Math.max(...categories.map(c => c.id)) + 1
  categories.push({ id: newId, name: value })
}

function createCategoryFunction(value: string) {
  return {
    id: Math.max(...categories.map(c => c.id)) + 1,
    name: value
  }
}

function handleFormSubmit() {
  submitting.value = true
  
  // Simulate API call
  setTimeout(() => {
    submitting.value = false
    successModal.value = true
  }, 2000)
}

function resetForm() {
  formData.value = {
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    jobTitle: '',
    company: '',
    primarySkill: '',
    skills: [],
    experience: 5,
    skillLevel: 3,
    favoriteColor: '#6366f1',
    timezone: '',
    bio: '',
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: false,
    tags: []
  }
}

// Icons
const CheckCircleIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
    </svg>
  `
}
</script>