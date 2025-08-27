<template>
  <div class="space-y-8">
    <ComponentHeader
      title="Expansion Panel"
      description="Expansion panels contain creation flows and allow lightweight editing of an element."
      version="1.0.0"
      status="stable"
      :tags="['Accordion', 'Collapsible', 'Content Organization', 'Vuetify-Inspired']"
    />

    <!-- Basic Usage -->
    <section id="expansion-usage" class="component-section">
      <h3 class="section-title">Basic Usage</h3>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Simple Expansion Panel -->
        <ExampleCard 
          title="Simple Expansion Panel" 
          description="Basic expansion panel with title and content"
          :code="basicExpansionCode"
        >
          <UExpansionPanels>
            <UExpansionPanel>
              <template #title>
                General Information
              </template>
              <template #content>
                <div class="space-y-4">
                  <UInput label="Name" placeholder="Enter your name" />
                  <UInput label="Email" type="email" placeholder="Enter your email" />
                  <UTextarea label="Bio" placeholder="Tell us about yourself" />
                </div>
              </template>
            </UExpansionPanel>
          </UExpansionPanels>
        </ExampleCard>

        <!-- Multiple Panels -->
        <ExampleCard 
          title="Multiple Panels" 
          description="Multiple expansion panels in one container"
          :code="multipleExpansionCode"
        >
          <UExpansionPanels>
            <UExpansionPanel>
              <template #title>
                <div class="flex items-center space-x-2">
                  <UserIcon class="w-5 h-5" />
                  <span>Personal Details</span>
                </div>
              </template>
              <template #content>
                <div class="space-y-3">
                  <UInput label="First Name" placeholder="John" />
                  <UInput label="Last Name" placeholder="Doe" />
                  <UInput label="Phone" placeholder="+1 (555) 123-4567" />
                </div>
              </template>
            </UExpansionPanel>

            <UExpansionPanel>
              <template #title>
                <div class="flex items-center space-x-2">
                  <LocationIcon class="w-5 h-5" />
                  <span>Address Information</span>
                </div>
              </template>
              <template #content>
                <div class="space-y-3">
                  <UInput label="Street Address" placeholder="123 Main St" />
                  <UInput label="City" placeholder="New York" />
                  <UInput label="ZIP Code" placeholder="10001" />
                </div>
              </template>
            </UExpansionPanel>

            <UExpansionPanel>
              <template #title>
                <div class="flex items-center space-x-2">
                  <CreditCardIcon class="w-5 h-5" />
                  <span>Payment Information</span>
                </div>
              </template>
              <template #content>
                <div class="space-y-3">
                  <UInput label="Card Number" placeholder="**** **** **** 1234" />
                  <div class="grid grid-cols-2 gap-3">
                    <UInput label="Expiry" placeholder="MM/YY" />
                    <UInput label="CVV" placeholder="123" />
                  </div>
                </div>
              </template>
            </UExpansionPanel>
          </UExpansionPanels>
        </ExampleCard>

        <!-- With Icons and Descriptions -->
        <ExampleCard 
          title="With Icons & Descriptions" 
          description="Enhanced panels with icons and descriptions"
          :code="enhancedExpansionCode"
        >
          <UExpansionPanels>
            <UExpansionPanel>
              <template #title>
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <SettingsIcon class="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div class="font-medium">Account Settings</div>
                    <div class="text-sm text-gray-500">Manage your account preferences</div>
                  </div>
                </div>
              </template>
              <template #content>
                <div class="space-y-4">
                  <div class="grid grid-cols-2 gap-4">
                    <UCheckbox label="Email notifications" />
                    <UCheckbox label="Push notifications" />
                    <UCheckbox label="Marketing emails" />
                    <UCheckbox label="SMS alerts" />
                  </div>
                  <USelect 
                    label="Language" 
                    :options="[
                      { label: 'English', value: 'en' },
                      { label: 'Spanish', value: 'es' },
                      { label: 'French', value: 'fr' }
                    ]" 
                  />
                </div>
              </template>
            </UExpansionPanel>

            <UExpansionPanel>
              <template #title>
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <ShieldIcon class="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div class="font-medium">Privacy & Security</div>
                    <div class="text-sm text-gray-500">Control your privacy settings</div>
                  </div>
                </div>
              </template>
              <template #content>
                <div class="space-y-4">
                  <UCheckbox label="Two-factor authentication" />
                  <UCheckbox label="Login alerts" />
                  <UCheckbox label="Profile visibility" />
                  <UButton color="error" variant="outlined" size="sm">
                    Delete Account
                  </UButton>
                </div>
              </template>
            </UExpansionPanel>
          </UExpansionPanels>
        </ExampleCard>

        <!-- Controlled Panels -->
        <ExampleCard 
          title="Controlled Panels" 
          description="Control panel state with v-model"
          :code="controlledExpansionCode"
        >
          <div class="space-y-4">
            <div class="flex space-x-2">
              <UButton 
                @click="openAllPanels" 
                size="sm" 
                variant="outlined"
              >
                Open All
              </UButton>
              <UButton 
                @click="closeAllPanels" 
                size="sm" 
                variant="outlined"
              >
                Close All
              </UButton>
            </div>

            <UExpansionPanels v-model="activePanels" multiple>
              <UExpansionPanel value="faq1">
                <template #title>
                  What is Vue.js?
                </template>
                <template #content>
                  <p class="text-gray-700">
                    Vue.js is a progressive JavaScript framework for building user interfaces. 
                    It's designed to be incrementally adoptable and focuses on the view layer only.
                  </p>
                </template>
              </UExpansionPanel>

              <UExpansionPanel value="faq2">
                <template #title>
                  How do I install Vue.js?
                </template>
                <template #content>
                  <div class="space-y-2">
                    <p class="text-gray-700">You can install Vue.js using npm:</p>
                    <div class="bg-gray-900 text-gray-100 p-3 rounded-md font-mono text-sm">
                      npm install vue@next
                    </div>
                  </div>
                </template>
              </UExpansionPanel>

              <UExpansionPanel value="faq3">
                <template #title>
                  What's the difference between Vue 2 and Vue 3?
                </template>
                <template #content>
                  <div class="space-y-2 text-gray-700">
                    <p>Vue 3 introduces several improvements:</p>
                    <ul class="list-disc ml-4 space-y-1">
                      <li>Composition API for better logic reuse</li>
                      <li>Better TypeScript support</li>
                      <li>Improved performance and smaller bundle size</li>
                      <li>Multiple root elements (fragments)</li>
                    </ul>
                  </div>
                </template>
              </UExpansionPanel>
            </UExpansionPanels>

            <div class="text-sm text-gray-600">
              Active panels: {{ activePanels.join(', ') || 'None' }}
            </div>
          </div>
        </ExampleCard>
      </div>
    </section>

    <!-- Advanced Features -->
    <section id="expansion-advanced" class="component-section">
      <h3 class="section-title">Advanced Features</h3>
      
      <div class="space-y-6">
        <!-- Custom Styling -->
        <ExampleCard 
          title="Custom Styling & Variants" 
          description="Different visual styles and customizations"
          :code="styledExpansionCode"
        >
          <div class="space-y-6">
            <!-- Outlined Style -->
            <div>
              <h4 class="text-sm font-medium text-gray-900 mb-3">Outlined Style</h4>
              <UExpansionPanels variant="outlined">
                <UExpansionPanel>
                  <template #title>
                    Outlined Panel
                  </template>
                  <template #content>
                    This panel uses the outlined variant with visible borders.
                  </template>
                </UExpansionPanel>
              </UExpansionPanels>
            </div>

            <!-- Elevated Style -->
            <div>
              <h4 class="text-sm font-medium text-gray-900 mb-3">Elevated Style</h4>
              <UExpansionPanels variant="elevated">
                <UExpansionPanel>
                  <template #title>
                    Elevated Panel
                  </template>
                  <template #content>
                    This panel uses the elevated variant with shadow effects.
                  </template>
                </UExpansionPanel>
              </UExpansionPanels>
            </div>

            <!-- Flat Style -->
            <div>
              <h4 class="text-sm font-medium text-gray-900 mb-3">Flat Style</h4>
              <UExpansionPanels variant="flat">
                <UExpansionPanel>
                  <template #title>
                    Flat Panel
                  </template>
                  <template #content>
                    This panel uses the flat variant with minimal styling.
                  </template>
                </UExpansionPanel>
              </UExpansionPanels>
            </div>
          </div>
        </ExampleCard>

        <!-- Nested Panels -->
        <ExampleCard 
          title="Nested Expansion Panels" 
          description="Expansion panels can be nested for complex hierarchies"
          :code="nestedExpansionCode"
        >
          <UExpansionPanels>
            <UExpansionPanel>
              <template #title>
                <div class="flex items-center space-x-2">
                  <FolderIcon class="w-5 h-5" />
                  <span>Documents</span>
                </div>
              </template>
              <template #content>
                <UExpansionPanels>
                  <UExpansionPanel>
                    <template #title>
                      <div class="flex items-center space-x-2">
                        <DocumentIcon class="w-4 h-4" />
                        <span>Projects</span>
                      </div>
                    </template>
                    <template #content>
                      <div class="space-y-2 text-sm text-gray-700">
                        <div class="flex items-center space-x-2">
                          <FileIcon class="w-4 h-4" />
                          <span>Project A.pdf</span>
                        </div>
                        <div class="flex items-center space-x-2">
                          <FileIcon class="w-4 h-4" />
                          <span>Project B.docx</span>
                        </div>
                      </div>
                    </template>
                  </UExpansionPanel>

                  <UExpansionPanel>
                    <template #title>
                      <div class="flex items-center space-x-2">
                        <DocumentIcon class="w-4 h-4" />
                        <span>Reports</span>
                      </div>
                    </template>
                    <template #content>
                      <div class="space-y-2 text-sm text-gray-700">
                        <div class="flex items-center space-x-2">
                          <FileIcon class="w-4 h-4" />
                          <span>Q4 Report.xlsx</span>
                        </div>
                        <div class="flex items-center space-x-2">
                          <FileIcon class="w-4 h-4" />
                          <span>Annual Summary.pdf</span>
                        </div>
                      </div>
                    </template>
                  </UExpansionPanel>
                </UExpansionPanels>
              </template>
            </UExpansionPanel>
          </UExpansionPanels>
        </ExampleCard>
      </div>
    </section>

    <!-- API Section -->
    <section id="expansion-api" class="component-section">
      <h3 class="section-title">API Reference</h3>
      
      <div class="space-y-6">
        <!-- ExpansionPanels Props -->
        <ApiTable
          title="UExpansionPanels Props"
          :columns="[
            { key: 'name', label: 'Name' },
            { key: 'type', label: 'Type' },
            { key: 'default', label: 'Default' },
            { key: 'description', label: 'Description' }
          ]"
          :items="expansionPanelsPropsData"
        />

        <!-- ExpansionPanel Props -->
        <ApiTable
          title="UExpansionPanel Props"
          :columns="[
            { key: 'name', label: 'Name' },
            { key: 'type', label: 'Type' },
            { key: 'default', label: 'Default' },
            { key: 'description', label: 'Description' }
          ]"
          :items="expansionPanelPropsData"
        />
        
        <!-- Events Table -->
        <ApiTable
          title="Events"
          :columns="[
            { key: 'name', label: 'Name' },
            { key: 'payload', label: 'Payload' },
            { key: 'description', label: 'Description' }
          ]"
          :items="expansionEventsData"
        />
        
        <!-- Slots Table -->
        <ApiTable
          title="Slots"
          :columns="[
            { key: 'name', label: 'Name' },
            { key: 'props', label: 'Props' },
            { key: 'description', label: 'Description' }
          ]"
          :items="expansionSlotsData"
        />
      </div>
    </section>

    <!-- Best Practices -->
    <section id="expansion-best-practices" class="component-section">
      <h3 class="section-title">Best Practices</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 class="font-semibold text-green-900 mb-2 flex items-center">
            <CheckCircleIcon class="h-5 w-5 mr-2" />
            Do's
          </h4>
          <ul class="space-y-1 text-sm text-green-800">
            <li>• Use clear and descriptive panel titles</li>
            <li>• Group related content logically</li>
            <li>• Provide visual cues for expandable content</li>
            <li>• Use icons to enhance understanding</li>
            <li>• Keep panel content well-organized</li>
            <li>• Consider accordion behavior for better UX</li>
            <li>• Use consistent spacing and styling</li>
          </ul>
        </div>
        
        <div class="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 class="font-semibold text-red-900 mb-2 flex items-center">
            <XCircleIcon class="h-5 w-5 mr-2" />
            Don'ts
          </h4>
          <ul class="space-y-1 text-sm text-red-800">
            <li>• Don't nest panels too deeply (max 2-3 levels)</li>
            <li>• Don't hide critical information in panels</li>
            <li>• Don't use panels for simple content</li>
            <li>• Don't make titles too long or vague</li>
            <li>• Don't overcrowd panels with too much content</li>
            <li>• Don't ignore accessibility requirements</li>
            <li>• Don't use inconsistent expand/collapse behavior</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { 
  UExpansionPanels, UExpansionPanel, UInput, UTextarea, UCheckbox, 
  USelect, UButton 
} from '@/index'
import ComponentHeader from './ComponentHeader.vue'
import ExampleCard from './ExampleCard.vue'
import ApiTable from './ApiTable.vue'

// State
const activePanels = ref(['faq1'])

// Methods
function openAllPanels() {
  activePanels.value = ['faq1', 'faq2', 'faq3']
}

function closeAllPanels() {
  activePanels.value = []
}

// API Data
const expansionPanelsPropsData = [
  {
    name: 'modelValue',
    type: 'string | Array<string>',
    default: 'undefined',
    description: 'Controls which panels are expanded'
  },
  {
    name: 'multiple',
    type: 'boolean',
    default: 'false',
    description: 'Allow multiple panels to be open simultaneously'
  },
  {
    name: 'accordion',
    type: 'boolean',
    default: 'true',
    description: 'Only one panel can be open at a time'
  },
  {
    name: 'variant',
    type: 'string',
    default: 'default',
    description: 'Visual variant: default, outlined, elevated, flat'
  },
  {
    name: 'mandatory',
    type: 'boolean',
    default: 'false',
    description: 'At least one panel must remain open'
  }
]

const expansionPanelPropsData = [
  {
    name: 'value',
    type: 'string | number',
    default: 'undefined',
    description: 'Unique identifier for the panel'
  },
  {
    name: 'disabled',
    type: 'boolean',
    default: 'false',
    description: 'Disable the panel'
  },
  {
    name: 'readonly',
    type: 'boolean',
    default: 'false',
    description: 'Make panel read-only'
  },
  {
    name: 'hideActions',
    type: 'boolean',
    default: 'false',
    description: 'Hide the expand/collapse icon'
  }
]

const expansionEventsData = [
  {
    name: 'update:modelValue',
    payload: 'string | Array<string>',
    description: 'Emitted when panel state changes'
  },
  {
    name: 'panel:open',
    payload: 'string',
    description: 'Emitted when a panel opens'
  },
  {
    name: 'panel:close',
    payload: 'string',
    description: 'Emitted when a panel closes'
  }
]

const expansionSlotsData = [
  {
    name: 'title',
    props: '{ open, disabled }',
    description: 'Panel header content'
  },
  {
    name: 'content',
    props: '{ open, disabled }',
    description: 'Panel body content'
  },
  {
    name: 'actions',
    props: '{ open, disabled }',
    description: 'Custom expand/collapse actions'
  }
]

// Example Codes
const basicExpansionCode = `<UExpansionPanels>
  <UExpansionPanel>
    <template #title>
      General Information
    </template>
    <template #content>
      <div class="space-y-4">
        <UInput label="Name" placeholder="Enter your name" />
        <UInput label="Email" type="email" placeholder="Enter your email" />
        <UTextarea label="Bio" placeholder="Tell us about yourself" />
      </div>
    </template>
  </UExpansionPanel>
</UExpansionPanels>`

const multipleExpansionCode = `<UExpansionPanels>
  <UExpansionPanel>
    <template #title>
      <div class="flex items-center space-x-2">
        <UserIcon class="w-5 h-5" />
        <span>Personal Details</span>
      </div>
    </template>
    <template #content>
      <div class="space-y-3">
        <UInput label="First Name" placeholder="John" />
        <UInput label="Last Name" placeholder="Doe" />
        <UInput label="Phone" placeholder="+1 (555) 123-4567" />
      </div>
    </template>
  </UExpansionPanel>
  <!-- More panels... -->
</UExpansionPanels>`

const enhancedExpansionCode = `<UExpansionPanels>
  <UExpansionPanel>
    <template #title>
      <div class="flex items-center space-x-3">
        <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
          <SettingsIcon class="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <div class="font-medium">Account Settings</div>
          <div class="text-sm text-gray-500">Manage your account preferences</div>
        </div>
      </div>
    </template>
    <template #content>
      <!-- Panel content -->
    </template>
  </UExpansionPanel>
</UExpansionPanels>`

const controlledExpansionCode = `<UExpansionPanels v-model="activePanels" multiple>
  <UExpansionPanel value="faq1">
    <template #title>What is Vue.js?</template>
    <template #content>
      <p class="text-gray-700">Vue.js is a progressive JavaScript framework...</p>
    </template>
  </UExpansionPanel>
  <!-- More panels... -->
</UExpansionPanels>`

const styledExpansionCode = `<!-- Outlined Style -->
<UExpansionPanels variant="outlined">
  <UExpansionPanel>
    <template #title>Outlined Panel</template>
    <template #content>Content with outlined borders.</template>
  </UExpansionPanel>
</UExpansionPanels>

<!-- Elevated Style -->
<UExpansionPanels variant="elevated">
  <UExpansionPanel>
    <template #title>Elevated Panel</template>
    <template #content>Content with shadow effects.</template>
  </UExpansionPanel>
</UExpansionPanels>`

const nestedExpansionCode = `<UExpansionPanels>
  <UExpansionPanel>
    <template #title>
      <div class="flex items-center space-x-2">
        <FolderIcon class="w-5 h-5" />
        <span>Documents</span>
      </div>
    </template>
    <template #content>
      <UExpansionPanels>
        <UExpansionPanel>
          <template #title>Projects</template>
          <template #content>
            <!-- Nested content -->
          </template>
        </UExpansionPanel>
      </UExpansionPanels>
    </template>
  </UExpansionPanel>
</UExpansionPanels>`

// Icons
const CheckCircleIcon = {
  template: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>`
}

const XCircleIcon = {
  template: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>`
}

const UserIcon = {
  template: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>`
}

const LocationIcon = {
  template: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`
}

const CreditCardIcon = {
  template: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>`
}

const SettingsIcon = {
  template: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`
}

const ShieldIcon = {
  template: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>`
}

const FolderIcon = {
  template: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>`
}

const DocumentIcon = {
  template: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`
}

const FileIcon = {
  template: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>`
}
</script>