<template>
  <div class="vuetify-docs min-h-screen bg-gray-50">
    <!-- Navigation Sidebar -->
    <aside class="fixed left-0 top-0 w-64 h-full bg-white border-r border-gray-200 overflow-y-auto z-30">
      <div class="p-4 border-b border-gray-200">
        <h1 class="text-xl font-bold text-gray-900">Vue UI Components</h1>
        <span class="text-sm text-gray-500">v1.0.0 · Vuetify-Inspired</span>
      </div>
      
      <nav class="p-4">
        <ul class="space-y-1">
          <li v-for="section in navigationSections" :key="section.id">
            <button
              @click="activeSection = section.id"
              :class="[
                'w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors',
                activeSection === section.id 
                  ? 'bg-primary-50 text-primary-700' 
                  : 'text-gray-700 hover:bg-gray-100'
              ]"
            >
              <div class="flex items-center">
                <component :is="section.icon" class="h-4 w-4 mr-2" />
                {{ section.title }}
              </div>
            </button>
            
            <!-- Sub-navigation -->
            <ul v-if="section.items && activeSection === section.id" class="ml-6 mt-1 space-y-1">
              <li v-for="item in section.items" :key="item.id">
                <button
                  @click="scrollToComponent(item.id)"
                  class="w-full text-left px-3 py-1.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded"
                >
                  {{ item.name }}
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="ml-64 min-h-screen">
      <!-- Header -->
      <header class="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div class="px-6 py-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <h2 class="text-2xl font-bold text-gray-900">{{ currentSectionTitle }}</h2>
              <UBadge color="primary" variant="outline">
                {{ currentComponentCount }} Components
              </UBadge>
            </div>
            
            <div class="flex items-center space-x-3">
              <!-- Theme Toggle -->
              <button
                @click="toggleTheme"
                class="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
              >
                <ThemeIcon class="h-5 w-5" />
              </button>
              
              <!-- GitHub Link -->
              <a
                href="https://github.com/your-org/vue-ui-components"
                target="_blank"
                class="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
              >
                <GithubIcon class="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <!-- Content Area -->
      <div class="p-6">
        <!-- Component Documentation Template -->
        <div v-if="activeSection === 'buttons'" class="space-y-8">
          <!-- Component Header -->
          <ComponentHeader
            title="Button"
            description="Buttons allow users to take actions and make choices with a single tap."
            version="1.0.0"
            status="stable"
            :tags="['Accessible', 'Customizable', 'TypeScript']"
          />

          <!-- Usage Section -->
          <section id="button-usage" class="component-section">
            <h3 class="section-title">Usage</h3>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <!-- Basic Example -->
              <ExampleCard title="Basic Buttons" :code="buttonBasicCode">
                <div class="space-x-3">
                  <UButton>Default</UButton>
                  <UButton color="primary">Primary</UButton>
                  <UButton color="success">Success</UButton>
                  <UButton color="error">Error</UButton>
                </div>
              </ExampleCard>

              <!-- Variants -->
              <ExampleCard title="Variants" :code="buttonVariantsCode">
                <div class="space-x-3">
                  <UButton variant="filled">Filled</UButton>
                  <UButton variant="outlined">Outlined</UButton>
                  <UButton variant="text">Text</UButton>
                  <UButton variant="elevated">Elevated</UButton>
                  <UButton variant="tonal">Tonal</UButton>
                </div>
              </ExampleCard>

              <!-- Sizes -->
              <ExampleCard title="Sizes" :code="buttonSizesCode">
                <div class="flex items-center space-x-3">
                  <UButton size="xs">Extra Small</UButton>
                  <UButton size="sm">Small</UButton>
                  <UButton size="md">Medium</UButton>
                  <UButton size="lg">Large</UButton>
                  <UButton size="xl">Extra Large</UButton>
                </div>
              </ExampleCard>

              <!-- States -->
              <ExampleCard title="States" :code="buttonStatesCode">
                <div class="space-x-3">
                  <UButton loading>Loading</UButton>
                  <UButton disabled>Disabled</UButton>
                  <UButton :prepend-icon="SaveIcon">Save</UButton>
                  <UButton :append-icon="ChevronDownIcon">Options</UButton>
                </div>
              </ExampleCard>
            </div>
          </section>

          <!-- Playground Section -->
          <section id="button-playground" class="component-section">
            <h3 class="section-title">Playground</h3>
            
            <div class="bg-white rounded-lg border border-gray-200 p-6">
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <!-- Controls -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900 mb-3">Customize</h4>
                  
                  <!-- Text -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Text</label>
                    <UInput v-model="playgroundButton.text" placeholder="Button text" />
                  </div>
                  
                  <!-- Color -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Color</label>
                    <USelect v-model="playgroundButton.color" :options="colorOptions" />
                  </div>
                  
                  <!-- Variant -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Variant</label>
                    <USelect v-model="playgroundButton.variant" :options="variantOptions" />
                  </div>
                  
                  <!-- Size -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Size</label>
                    <USelect v-model="playgroundButton.size" :options="sizeOptions" />
                  </div>
                  
                  <!-- Options -->
                  <div class="space-y-2">
                    <UCheckbox v-model="playgroundButton.disabled">Disabled</UCheckbox>
                    <UCheckbox v-model="playgroundButton.loading">Loading</UCheckbox>
                    <UCheckbox v-model="playgroundButton.rounded">Rounded</UCheckbox>
                    <UCheckbox v-model="playgroundButton.block">Block</UCheckbox>
                  </div>
                </div>
                
                <!-- Preview -->
                <div class="flex items-center justify-center bg-gray-50 rounded-lg p-8">
                  <UButton
                    :color="playgroundButton.color"
                    :variant="playgroundButton.variant"
                    :size="playgroundButton.size"
                    :disabled="playgroundButton.disabled"
                    :loading="playgroundButton.loading"
                    :rounded="playgroundButton.rounded"
                    :block="playgroundButton.block"
                  >
                    {{ playgroundButton.text }}
                  </UButton>
                </div>
              </div>
              
              <!-- Generated Code -->
              <div class="mt-6 pt-6 border-t border-gray-200">
                <h4 class="font-semibold text-gray-900 mb-3">Code</h4>
                <CodeBlock :code="generatedButtonCode" language="vue" />
              </div>
            </div>
          </section>

          <!-- API Section -->
          <section id="button-api" class="component-section">
            <h3 class="section-title">API</h3>
            
            <div class="space-y-6">
              <!-- Props Table -->
              <ApiTable
                title="Props"
                :columns="[
                  { key: 'name', label: 'Name' },
                  { key: 'type', label: 'Type' },
                  { key: 'default', label: 'Default' },
                  { key: 'description', label: 'Description' }
                ]"
                :items="buttonPropsData"
              />
              
              <!-- Events Table -->
              <ApiTable
                title="Events"
                :columns="[
                  { key: 'name', label: 'Name' },
                  { key: 'payload', label: 'Payload' },
                  { key: 'description', label: 'Description' }
                ]"
                :items="buttonEventsData"
              />
              
              <!-- Slots Table -->
              <ApiTable
                title="Slots"
                :columns="[
                  { key: 'name', label: 'Name' },
                  { key: 'props', label: 'Props' },
                  { key: 'description', label: 'Description' }
                ]"
                :items="buttonSlotsData"
              />
            </div>
          </section>

          <!-- Examples Section -->
          <section id="button-examples" class="component-section">
            <h3 class="section-title">Examples</h3>
            
            <div class="space-y-6">
              <!-- Loading States Example -->
              <ExampleCard 
                title="Loading States" 
                description="Buttons can show a loading state with spinner"
                :code="loadingExampleCode"
              >
                <div class="space-x-3">
                  <UButton @click="handleSave" :loading="isSaving">
                    Save Changes
                  </UButton>
                  <UButton 
                    color="error" 
                    variant="outlined"
                    @click="handleDelete" 
                    :loading="isDeleting"
                  >
                    Delete Item
                  </UButton>
                </div>
              </ExampleCard>

              <!-- Button Group Example -->
              <ExampleCard 
                title="Button Groups" 
                description="Group related actions together"
                :code="buttonGroupCode"
              >
                <div class="inline-flex rounded-md shadow-sm" role="group">
                  <UButton variant="outlined" class="rounded-r-none">Left</UButton>
                  <UButton variant="outlined" class="rounded-none border-l-0">Center</UButton>
                  <UButton variant="outlined" class="rounded-l-none border-l-0">Right</UButton>
                </div>
              </ExampleCard>

              <!-- Icon Buttons Example -->
              <ExampleCard 
                title="Icon Buttons" 
                description="Buttons can contain just icons for compact UI"
                :code="iconButtonCode"
              >
                <div class="flex items-center space-x-3">
                  <UButton variant="text" size="sm" icon>
                    <EditIcon class="h-4 w-4" />
                  </UButton>
                  <UButton variant="outlined" size="sm" icon>
                    <DeleteIcon class="h-4 w-4" />
                  </UButton>
                  <UButton color="primary" size="sm" icon rounded>
                    <PlusIcon class="h-4 w-4" />
                  </UButton>
                </div>
              </ExampleCard>
            </div>
          </section>

          <!-- Accessibility Section -->
          <section id="button-accessibility" class="component-section">
            <h3 class="section-title">Accessibility</h3>
            
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 class="font-semibold text-blue-900 mb-2">ARIA Support</h4>
              <ul class="space-y-2 text-sm text-blue-800">
                <li class="flex items-start">
                  <CheckIcon class="h-4 w-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span>Proper <code class="px-1 py-0.5 bg-blue-100 rounded">role="button"</code> attribute</span>
                </li>
                <li class="flex items-start">
                  <CheckIcon class="h-4 w-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span>Keyboard navigation support (Tab, Enter, Space)</span>
                </li>
                <li class="flex items-start">
                  <CheckIcon class="h-4 w-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span><code class="px-1 py-0.5 bg-blue-100 rounded">aria-disabled</code> for disabled state</span>
                </li>
                <li class="flex items-start">
                  <CheckIcon class="h-4 w-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span><code class="px-1 py-0.5 bg-blue-100 rounded">aria-busy</code> for loading state</span>
                </li>
              </ul>
            </div>
          </section>

          <!-- Best Practices Section -->
          <section id="button-best-practices" class="component-section">
            <h3 class="section-title">Best Practices</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 class="font-semibold text-green-900 mb-2 flex items-center">
                  <CheckCircleIcon class="h-5 w-5 mr-2" />
                  Do's
                </h4>
                <ul class="space-y-1 text-sm text-green-800">
                  <li>• Use descriptive labels</li>
                  <li>• Provide visual feedback for actions</li>
                  <li>• Use appropriate colors for actions</li>
                  <li>• Maintain consistent sizing</li>
                  <li>• Add loading states for async actions</li>
                </ul>
              </div>
              
              <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 class="font-semibold text-red-900 mb-2 flex items-center">
                  <XCircleIcon class="h-5 w-5 mr-2" />
                  Don'ts
                </h4>
                <ul class="space-y-1 text-sm text-red-800">
                  <li>• Don't use vague labels like "Click here"</li>
                  <li>• Don't disable without explanation</li>
                  <li>• Don't use too many button styles</li>
                  <li>• Don't make buttons too small to click</li>
                  <li>• Don't forget hover/focus states</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <!-- Form Inputs Documentation -->
        <div v-if="activeSection === 'forms'" class="space-y-8">
          <ComponentHeader
            title="Form Inputs"
            description="Form components for collecting user input with validation and rich interactions."
            version="1.0.0"
            status="stable"
            :tags="['Validation Ready', 'Accessible', 'TypeScript']"
          />

          <!-- Tabs for different form components -->
          <UTabs v-model="activeFormTab" :items="formTabItems">
            <!-- Text Input Tab -->
            <template #input>
              <FormInputDocumentation />
            </template>

            <!-- Select Tab -->
            <template #select>
              <FormSelectDocumentation />
            </template>

            <!-- Autocomplete Tab -->
            <template #autocomplete>
              <AutocompleteDocumentation />
            </template>

            <!-- Combobox Tab -->
            <template #combobox>
              <ComboboxDocumentation />
            </template>

            <!-- Checkbox Tab -->
            <template #checkbox>
              <FormCheckboxDocumentation />
            </template>

            <!-- Radio Tab -->
            <template #radio>
              <FormRadioDocumentation />
            </template>
          </UTabs>
        </div>

        <!-- Expansion Panel Documentation -->
        <div v-if="activeSection === 'expansion'" class="space-y-8">
          <ExpansionPanelDocumentation />
        </div>
      </div>
    </main>

    <!-- Floating Action Button for Quick Actions -->
    <div class="fixed bottom-6 right-6 flex flex-col space-y-3">
      <!-- Scroll to Top -->
      <button
        v-show="showScrollTop"
        @click="scrollToTop"
        class="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
      >
        <ArrowUpIcon class="h-5 w-5 text-gray-600" />
      </button>
      
      <!-- Code Mode Toggle -->
      <button
        @click="toggleCodeMode"
        class="p-3 bg-primary-600 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
      >
        <CodeIcon class="h-5 w-5" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { 
  UButton, UCard, UInput, USelect, UCheckbox, URadio, USwitch,
  UTextarea, UBadge, UTabs, UAlert
} from '@/index'
import ComponentHeader from './ComponentHeader.vue'
import ExampleCard from './ExampleCard.vue'
import ApiTable from './ApiTable.vue'
import CodeBlock from './CodeBlock.vue'
import FormInputDocumentation from './FormInputDocumentation.vue'
import FormSelectDocumentation from './FormSelectDocumentation.vue'
import AutocompleteDocumentation from './AutocompleteDocumentation.vue'
import ComboboxDocumentation from './ComboboxDocumentation.vue'
import FormCheckboxDocumentation from './FormCheckboxDocumentation.vue'
import FormRadioDocumentation from './FormRadioDocumentation.vue'
import ExpansionPanelDocumentation from './ExpansionPanelDocumentation.vue'

// Navigation State
const activeSection = ref('buttons')
const activeFormTab = ref(0)
const showScrollTop = ref(false)
const codeMode = ref(false)

// Navigation Sections
const navigationSections = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    icon: RocketIcon,
    items: [
      { id: 'installation', name: 'Installation' },
      { id: 'usage', name: 'Usage' },
      { id: 'theming', name: 'Theming' }
    ]
  },
  {
    id: 'buttons',
    title: 'Buttons',
    icon: MouseIcon,
    items: [
      { id: 'button', name: 'Button' },
      { id: 'button-group', name: 'Button Group' },
      { id: 'icon-button', name: 'Icon Button' }
    ]
  },
  {
    id: 'forms',
    title: 'Form Inputs',
    icon: FormIcon,
    items: [
      { id: 'text-field', name: 'Text Field' },
      { id: 'select', name: 'Select' },
      { id: 'autocomplete', name: 'Autocomplete' },
      { id: 'combobox', name: 'Combobox' },
      { id: 'checkbox', name: 'Checkbox' },
      { id: 'radio', name: 'Radio' },
      { id: 'switch', name: 'Switch' },
      { id: 'slider', name: 'Slider' }
    ]
  },
  {
    id: 'navigation',
    title: 'Navigation',
    icon: NavigationIcon,
    items: [
      { id: 'breadcrumb', name: 'Breadcrumb' },
      { id: 'pagination', name: 'Pagination' },
      { id: 'tabs', name: 'Tabs' },
      { id: 'stepper', name: 'Stepper' }
    ]
  },
  {
    id: 'feedback',
    title: 'Feedback',
    icon: FeedbackIcon,
    items: [
      { id: 'alert', name: 'Alert' },
      { id: 'snackbar', name: 'Snackbar' },
      { id: 'dialog', name: 'Dialog' },
      { id: 'progress', name: 'Progress' }
    ]
  },
  {
    id: 'expansion',
    title: 'Expansion Panels',
    icon: ExpandIcon,
    items: [
      { id: 'expansion-panel', name: 'Expansion Panel' },
      { id: 'expansion-group', name: 'Panel Groups' },
      { id: 'expansion-nested', name: 'Nested Panels' }
    ]
  }
]

// Playground State
const playgroundButton = ref({
  text: 'Click Me',
  color: 'primary',
  variant: 'filled',
  size: 'md',
  disabled: false,
  loading: false,
  rounded: false,
  block: false
})

// Options
const colorOptions = [
  { label: 'Default', value: 'default' },
  { label: 'Primary', value: 'primary' },
  { label: 'Success', value: 'success' },
  { label: 'Warning', value: 'warning' },
  { label: 'Error', value: 'error' }
]

const variantOptions = [
  { label: 'Filled', value: 'filled' },
  { label: 'Outlined', value: 'outlined' },
  { label: 'Text', value: 'text' },
  { label: 'Elevated', value: 'elevated' },
  { label: 'Tonal', value: 'tonal' }
]

const sizeOptions = [
  { label: 'Extra Small', value: 'xs' },
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
  { label: 'Extra Large', value: 'xl' }
]

// Form Tab Items
const formTabItems = [
  { label: 'Text Input', value: 'input' },
  { label: 'Select', value: 'select' },
  { label: 'Autocomplete', value: 'autocomplete' },
  { label: 'Combobox', value: 'combobox' },
  { label: 'Checkbox', value: 'checkbox' },
  { label: 'Radio', value: 'radio' }
]

// API Data
const buttonPropsData = [
  {
    name: 'color',
    type: 'String',
    default: 'default',
    description: 'Applies specified color to the button'
  },
  {
    name: 'variant',
    type: 'String',
    default: 'filled',
    description: 'Applies a distinct style to the button'
  },
  {
    name: 'size',
    type: 'String',
    default: 'md',
    description: 'Sets the height and font size of the button'
  },
  {
    name: 'disabled',
    type: 'Boolean',
    default: 'false',
    description: 'Removes the ability to click or interact with the button'
  },
  {
    name: 'loading',
    type: 'Boolean',
    default: 'false',
    description: 'Shows loading spinner and disables interactions'
  }
]

const buttonEventsData = [
  {
    name: 'click',
    payload: 'MouseEvent',
    description: 'Emitted when button is clicked'
  },
  {
    name: 'focus',
    payload: 'FocusEvent',
    description: 'Emitted when button receives focus'
  },
  {
    name: 'blur',
    payload: 'FocusEvent',
    description: 'Emitted when button loses focus'
  }
]

const buttonSlotsData = [
  {
    name: 'default',
    props: '—',
    description: 'The default slot content'
  },
  {
    name: 'prepend',
    props: '—',
    description: 'Content to prepend before button text'
  },
  {
    name: 'append',
    props: '—',
    description: 'Content to append after button text'
  }
]

// Computed
const currentSectionTitle = computed(() => {
  const section = navigationSections.find(s => s.id === activeSection.value)
  return section?.title || 'Documentation'
})

const currentComponentCount = computed(() => {
  const section = navigationSections.find(s => s.id === activeSection.value)
  return section?.items?.length || 0
})

const generatedButtonCode = computed(() => {
  const props = []
  if (playgroundButton.value.color !== 'default') props.push(`color="${playgroundButton.value.color}"`)
  if (playgroundButton.value.variant !== 'filled') props.push(`variant="${playgroundButton.value.variant}"`)
  if (playgroundButton.value.size !== 'md') props.push(`size="${playgroundButton.value.size}"`)
  if (playgroundButton.value.disabled) props.push('disabled')
  if (playgroundButton.value.loading) props.push('loading')
  if (playgroundButton.value.rounded) props.push('rounded')
  if (playgroundButton.value.block) props.push('block')
  
  const propsString = props.length > 0 ? ' ' + props.join(' ') : ''
  
  return `<UButton${propsString}>
  ${playgroundButton.value.text}
</UButton>`
})

// Example Codes
const buttonBasicCode = `<UButton>Default</UButton>
<UButton color="primary">Primary</UButton>
<UButton color="success">Success</UButton>
<UButton color="error">Error</UButton>`

const buttonVariantsCode = `<UButton variant="filled">Filled</UButton>
<UButton variant="outlined">Outlined</UButton>
<UButton variant="text">Text</UButton>
<UButton variant="elevated">Elevated</UButton>
<UButton variant="tonal">Tonal</UButton>`

const buttonSizesCode = `<UButton size="xs">Extra Small</UButton>
<UButton size="sm">Small</UButton>
<UButton size="md">Medium</UButton>
<UButton size="lg">Large</UButton>
<UButton size="xl">Extra Large</UButton>`

const buttonStatesCode = `<UButton loading>Loading</UButton>
<UButton disabled>Disabled</UButton>
<UButton :prepend-icon="SaveIcon">Save</UButton>
<UButton :append-icon="ChevronDownIcon">Options</UButton>`

// Methods
function scrollToComponent(id: string) {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark')
}

function toggleCodeMode() {
  codeMode.value = !codeMode.value
}

// Handle scroll for showing scroll-to-top button
function handleScroll() {
  showScrollTop.value = window.scrollY > 300
}

// Lifecycle
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Icons (simplified inline components)
const RocketIcon = {
  template: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>`
}

const MouseIcon = {
  template: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2z" /></svg>`
}

const FormIcon = {
  template: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`
}

const NavigationIcon = {
  template: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>`
}

const FeedbackIcon = {
  template: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>`
}

const ExpandIcon = {
  template: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>`
}
</script>

<style scoped>
.vuetify-docs {
  font-family: 'Inter', sans-serif;
}


/* Custom scrollbar for sidebar */
aside::-webkit-scrollbar {
  width: 6px;
}

aside::-webkit-scrollbar-track {
  @apply bg-gray-100;
}

aside::-webkit-scrollbar-thumb {
  @apply bg-gray-400 rounded-full;
}

aside::-webkit-scrollbar-thumb:hover {
  @apply bg-gray-500;
}
</style>