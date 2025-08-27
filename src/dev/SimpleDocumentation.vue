<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-gray-900">Vue UI Components</h1>
            <span class="ml-3 px-2 py-1 text-xs font-semibold text-primary-600 bg-primary-100 rounded-full">
              Documentation
            </span>
          </div>
          
          <div class="flex items-center space-x-4">
            <UInput 
              v-model="searchQuery"
              placeholder="Search components..."
              size="sm"
              class="w-64"
              clearable
            />
          </div>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Introduction -->
      <div class="mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Vue UI Components Library</h1>
        <p class="text-xl text-gray-600 mb-8">
          A comprehensive collection of Vue 3 components built with TypeScript and Tailwind CSS, 
          following Vuetify-inspired design patterns and best practices.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <UCard class="text-center">
            <div class="text-3xl font-bold text-primary-600 mb-2">30+</div>
            <div class="text-sm text-gray-600">Components</div>
          </UCard>
          <UCard class="text-center">
            <div class="text-3xl font-bold text-success-600 mb-2">100%</div>
            <div class="text-sm text-gray-600">TypeScript</div>
          </UCard>
          <UCard class="text-center">
            <div class="text-3xl font-bold text-warning-600 mb-2">A11y</div>
            <div class="text-sm text-gray-600">Accessible</div>
          </UCard>
        </div>
      </div>

      <!-- Quick Start -->
      <section class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-6">Quick Start</h2>
        
        <div class="space-y-6">
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div class="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h3 class="text-lg font-semibold">Installation</h3>
            </div>
            <div class="p-4">
              <div class="bg-gray-900 rounded-lg p-4 text-white font-mono text-sm">
                npm install @your-org/vue-ui-components
              </div>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div class="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h3 class="text-lg font-semibold">Basic Usage</h3>
            </div>
            <div class="p-4 space-y-4">
              <div class="bg-gray-900 rounded-lg p-4 text-white font-mono text-sm">
                <div class="text-green-400">// main.js</div>
                <div class="mt-2">
                  <span class="text-blue-400">import</span> { createApp } <span class="text-blue-400">from</span> <span class="text-yellow-300">'vue'</span><br>
                  <span class="text-blue-400">import</span> VueUIComponents <span class="text-blue-400">from</span> <span class="text-yellow-300">'@your-org/vue-ui-components'</span><br>
                  <span class="text-blue-400">import</span> <span class="text-yellow-300">'@your-org/vue-ui-components/dist/style.css'</span><br><br>
                  <span class="text-blue-400">const</span> app = createApp(App)<br>
                  app.use(VueUIComponents)<br>
                  app.mount(<span class="text-yellow-300">'#app'</span>)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Component Categories -->
      <section class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-6">Component Categories</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <UCard class="hover:shadow-lg transition-shadow cursor-pointer" @click="scrollToSection('form-components')">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-primary-100 rounded-lg">
                <FormIcon class="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 class="font-semibold">Form Components</h3>
                <p class="text-sm text-gray-600">13 components</p>
              </div>
            </div>
          </UCard>

          <UCard class="hover:shadow-lg transition-shadow cursor-pointer" @click="scrollToSection('advanced-components')">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-success-100 rounded-lg">
                <AdvancedIcon class="h-6 w-6 text-success-600" />
              </div>
              <div>
                <h3 class="font-semibold">Advanced</h3>
                <p class="text-sm text-gray-600">9 components</p>
              </div>
            </div>
          </UCard>

          <UCard class="hover:shadow-lg transition-shadow cursor-pointer" @click="scrollToSection('advanced-forms')">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-blue-100 rounded-lg">
                <CodeIcon class="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 class="font-semibold">Smart Forms</h3>
                <p class="text-sm text-gray-600">Autocomplete & Combobox</p>
              </div>
            </div>
          </UCard>

          <UCard class="hover:shadow-lg transition-shadow cursor-pointer" @click="scrollToSection('layout-components')">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-warning-100 rounded-lg">
                <LayoutIcon class="h-6 w-6 text-warning-600" />
              </div>
              <div>
                <h3 class="font-semibold">Layout</h3>
                <p class="text-sm text-gray-600">4 components</p>
              </div>
            </div>
          </UCard>

          <UCard class="hover:shadow-lg transition-shadow cursor-pointer" @click="scrollToSection('feedback-components')">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-error-100 rounded-lg">
                <FeedbackIcon class="h-6 w-6 text-error-600" />
              </div>
              <div>
                <h3 class="font-semibold">Feedback</h3>
                <p class="text-sm text-gray-600">6 components</p>
              </div>
            </div>
          </UCard>

          <UCard class="hover:shadow-lg transition-shadow cursor-pointer" @click="scrollToSection('vlist-components')">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-indigo-100 rounded-lg">
                <ListIcon class="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <h3 class="font-semibold">Lists</h3>
                <p class="text-sm text-gray-600">VList Components</p>
              </div>
            </div>
          </UCard>

          <UCard class="hover:shadow-lg transition-shadow cursor-pointer" @click="scrollToSection('autocomplete-records')">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-purple-100 rounded-lg">
                <SearchIcon class="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 class="font-semibold">Records</h3>
                <p class="text-sm text-gray-600">Autocomplete Best Practices</p>
              </div>
            </div>
          </UCard>

          <UCard class="hover:shadow-lg transition-shadow cursor-pointer" @click="scrollToSection('expansion-panels')">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-teal-100 rounded-lg">
                <ExpandIcon class="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <h3 class="font-semibold">Expansion Panels</h3>
                <p class="text-sm text-gray-600">Collapsible Content</p>
              </div>
            </div>
          </UCard>

          <UCard class="hover:shadow-lg transition-shadow cursor-pointer" @click="scrollToSection('design-system')">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-purple-100 rounded-lg">
                <DesignIcon class="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 class="font-semibold">Design System</h3>
                <p class="text-sm text-gray-600">Guidelines</p>
              </div>
            </div>
          </UCard>
        </div>
      </section>

      <!-- Form Components -->
      <section id="form-components" class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Form Components</h2>
        
        <!-- Button Examples -->
        <div class="mb-8">
          <ComponentShowcase 
            title="Button"
            description="Versatile button component with multiple variants and states"
          >
            <template #preview>
              <div class="space-y-4">
                <!-- Colors -->
                <div class="space-x-2">
                  <UButton color="primary">Primary</UButton>
                  <UButton color="success">Success</UButton>
                  <UButton color="warning">Warning</UButton>
                  <UButton color="error">Error</UButton>
                  <UButton color="gray">Gray</UButton>
                </div>
                
                <!-- Variants -->
                <div class="space-x-2">
                  <UButton variant="solid">Solid</UButton>
                  <UButton variant="outline">Outline</UButton>
                  <UButton variant="ghost">Ghost</UButton>
                  <UButton variant="text">Text</UButton>
                </div>
                
                <!-- Sizes -->
                <div class="space-x-2 flex items-end">
                  <UButton size="xs">XS</UButton>
                  <UButton size="sm">SM</UButton>
                  <UButton size="md">MD</UButton>
                  <UButton size="lg">LG</UButton>
                  <UButton size="xl">XL</UButton>
                </div>
                
                <!-- States -->
                <div class="space-x-2">
                  <UButton loading>Loading</UButton>
                  <UButton disabled>Disabled</UButton>
                  <UButton block>Block Button</UButton>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="buttonCode" />
            </template>
          </ComponentShowcase>
        </div>

        <!-- Input Examples -->
        <div class="mb-8">
          <ComponentShowcase 
            title="Input"
            description="Flexible input component with validation and various types"
          >
            <template #preview>
              <div class="space-y-4 max-w-md">
                <UInput label="Basic Input" placeholder="Enter text" />
                <UInput label="Email" type="email" placeholder="Enter email" />
                <UInput label="Password" type="password" placeholder="Enter password" />
                <UInput label="With Helper" placeholder="Username" helper-text="Must be 3+ characters" />
                <UInput label="With Error" placeholder="Invalid input" error="This field is required" />
                <UInput label="Clearable" placeholder="Clearable input" clearable />
                <UInput label="Disabled" placeholder="Cannot edit" disabled />
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="inputCode" />
            </template>
          </ComponentShowcase>
        </div>

        <!-- Autocomplete Examples -->
        <div class="mb-8">
          <ComponentShowcase 
            title="Autocomplete"
            description="Advanced search and selection with filtering capabilities"
          >
            <template #preview>
              <div class="space-y-4 max-w-md">
                <UAutocomplete
                  v-model="selectedCountry"
                  :options="[{label: 'Test 1', value: '1'}, {label: 'Test 2', value: '2'}]"
                  label="Simple Test"
                  placeholder="Click dropdown arrow..."
                />
                <UAutocomplete
                  v-model="selectedSkills"
                  :options="skillsOptions"
                  label="Skills (Multiple)"
                  placeholder="Select skills..."
                  multiple
                  searchable
                />
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="autocompleteCode" />
            </template>
          </ComponentShowcase>
        </div>

        <!-- Combobox Examples -->
        <div class="mb-8">
          <ComponentShowcase 
            title="Combobox"
            description="Autocomplete with ability to create new options"
          >
            <template #preview>
              <div class="space-y-4 max-w-md">
                <UCombobox
                  v-model="selectedFramework"
                  :options="frameworksOptions"
                  label="Framework"
                  placeholder="Choose or create..."
                  creatable
                />
                <UCombobox
                  v-model="selectedTags"
                  :options="availableTagsOptions"
                  label="Tags (Create New)"
                  placeholder="Add tags..."
                  multiple
                  creatable
                />
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="comboboxCode" />
            </template>
          </ComponentShowcase>
        </div>

        <!-- Rating Examples -->
        <div class="mb-8">
          <ComponentShowcase 
            title="Rating"
            description="Star rating component for user feedback"
          >
            <template #preview>
              <div class="space-y-4">
                <URating v-model="rating1" label="Basic Rating" show-value />
                <URating v-model="rating2" label="With Text" show-text color="success" />
                <URating v-model="rating3" :max-rating="10" label="Out of 10" show-value color="primary" />
                <URating :modelValue="4.5" label="Readonly" readonly show-value />
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="ratingCode" />
            </template>
          </ComponentShowcase>
        </div>

        <!-- Color Picker Examples -->
        <div class="mb-8">
          <ComponentShowcase 
            title="Color Picker"
            description="Comprehensive color selection with multiple formats"
          >
            <template #preview>
              <div class="space-y-4 max-w-md">
                <UColorPicker
                  v-model="selectedColor1"
                  label="Basic Color"
                  placeholder="Choose color"
                />
                <UColorPicker
                  v-model="selectedColor2"
                  label="With Alpha"
                  show-alpha
                  format="rgb"
                />
                <UColorPicker
                  v-model="selectedColor3"
                  label="Presets Only"
                  :show-palette="false"
                  :preset-colors="brandColors"
                />
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="colorPickerCode" />
            </template>
          </ComponentShowcase>
        </div>

        <!-- Additional Form Components -->
        <div class="mb-8">
          <ComponentShowcase 
            title="Additional Form Elements"
            description="Complete set of form inputs and controls"
          >
            <template #preview>
              <div class="space-y-6 max-w-2xl">
                <!-- Textarea -->
                <div class="space-y-2">
                  <h4 class="font-semibold">Textarea</h4>
                  <UTextarea label="Description" placeholder="Enter description..." :rows="3" />
                </div>

                <!-- Select -->
                <div class="space-y-2">
                  <h4 class="font-semibold">Select</h4>
                  <USelect 
                    v-model="selectedOption"
                    label="Choose Option" 
                    :options="selectOptions" 
                    placeholder="Select an option"
                  />
                </div>

                <!-- Checkbox -->
                <div class="space-y-2">
                  <h4 class="font-semibold">Checkbox</h4>
                  <UCheckbox v-model="checkbox1" label="Accept terms and conditions" />
                  <UCheckbox v-model="checkbox2" label="Subscribe to newsletter" />
                </div>

                <!-- Radio -->
                <div class="space-y-2">
                  <h4 class="font-semibold">Radio</h4>
                  <div class="space-y-2">
                    <URadio v-model="radioValue" value="option1" label="Option 1" />
                    <URadio v-model="radioValue" value="option2" label="Option 2" />
                    <URadio v-model="radioValue" value="option3" label="Option 3" />
                  </div>
                </div>

                <!-- Switch -->
                <div class="space-y-2">
                  <h4 class="font-semibold">Switch</h4>
                  <div class="space-y-2">
                    <USwitch v-model="switch1" label="Enable notifications" />
                    <USwitch v-model="switch2" label="Dark mode" color="success" />
                  </div>
                </div>

                <!-- Slider -->
                <div class="space-y-2">
                  <h4 class="font-semibold">Slider</h4>
                  <USlider v-model="sliderValue" label="Volume" :min="0" :max="100" show-value />
                </div>

                <!-- File Input -->
                <div class="space-y-2">
                  <h4 class="font-semibold">File Input</h4>
                  <UFileInput 
                    v-model="selectedFiles" 
                    label="Upload Files" 
                    multiple 
                    accept="image/*"
                  />
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="additionalFormsCode" />
            </template>
          </ComponentShowcase>
        </div>
      </section>

      <!-- Advanced Components -->
      <section id="advanced-components" class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Advanced Components</h2>
        
        <div class="space-y-8">
          <!-- Modal -->
          <ComponentShowcase 
            title="Modal"
            description="Flexible modal dialogs with accessibility features"
          >
            <template #preview>
              <div class="space-x-2">
                <UButton @click="showBasicModal = true">Basic Modal</UButton>
                <UButton @click="showFormModal = true" color="success">Form Modal</UButton>
                <UButton @click="showFullscreenModal = true" color="warning">Fullscreen</UButton>
              </div>
              
              <UModal v-model="showBasicModal" title="Basic Modal" size="md">
                <p>This is a basic modal with some content.</p>
              </UModal>
              
              <UModal v-model="showFormModal" title="Form Modal" size="lg">
                <form class="space-y-4">
                  <UInput label="Name" placeholder="Enter name" />
                  <UInput label="Email" type="email" placeholder="Enter email" />
                  <div class="flex justify-end space-x-3">
                    <UButton variant="outline" @click="showFormModal = false">Cancel</UButton>
                    <UButton color="primary">Submit</UButton>
                  </div>
                </form>
              </UModal>
              
              <UModal v-model="showFullscreenModal" title="Fullscreen Modal" fullscreen>
                <div class="space-y-4">
                  <p>This modal takes up the entire screen.</p>
                  <UButton @click="showFullscreenModal = false">Close</UButton>
                </div>
              </UModal>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="modalCode" />
            </template>
          </ComponentShowcase>

          <!-- Tooltip -->
          <ComponentShowcase 
            title="Tooltip"
            description="Contextual information on hover"
          >
            <template #preview>
              <div class="space-x-4 flex items-center flex-wrap gap-4">
                <UTooltip text="Top tooltip" placement="top">
                  <UButton>Top</UButton>
                </UTooltip>
                <UTooltip text="Bottom tooltip" placement="bottom">
                  <UButton>Bottom</UButton>
                </UTooltip>
                <UTooltip text="Left tooltip" placement="left">
                  <UButton>Left</UButton>
                </UTooltip>
                <UTooltip text="Right tooltip" placement="right">
                  <UButton>Right</UButton>
                </UTooltip>
                <UTooltip text="Primary tooltip" color="primary">
                  <UButton color="primary">Colored</UButton>
                </UTooltip>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="tooltipCode" />
            </template>
          </ComponentShowcase>

          <!-- Dropdown -->
          <ComponentShowcase 
            title="Dropdown"
            description="Flexible dropdown menus with keyboard navigation"
          >
            <template #preview>
              <div class="space-x-4 flex items-center flex-wrap gap-4">
                <UDropdown :items="dropdownItems">
                  <UButton>Basic Menu</UButton>
                </UDropdown>
                
                <UDropdown :items="userMenuItems" placement="bottom-end">
                  <UButton variant="outline">User Menu</UButton>
                </UDropdown>
                
                <UDropdown :items="actionItems" placement="top">
                  <UButton color="primary">Actions</UButton>
                </UDropdown>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="dropdownCode" />
            </template>
          </ComponentShowcase>

          <!-- Tabs -->
          <ComponentShowcase 
            title="Tabs"
            description="Tabbed interface for content organization"
          >
            <template #preview>
              <div class="space-y-6">
                <UTabs v-model="activeTab" :tabs="basicTabs" />
                
                <UTabs v-model="iconTab" :tabs="tabsWithIcons" variant="pills" />
                
                <UTabs v-model="verticalTab" :tabs="basicTabs" vertical class="h-40" />
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="tabsCode" />
            </template>
          </ComponentShowcase>

          <!-- Accordion -->
          <ComponentShowcase 
            title="Accordion"
            description="Collapsible content sections"
          >
            <template #preview>
              <div class="max-w-2xl space-y-6">
                <UAccordion :items="accordionItems" />
                
                <UAccordion :items="faqItems" multiple />
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="accordionCode" />
            </template>
          </ComponentShowcase>
        </div>
      </section>

      <!-- Advanced Form Components -->
      <section id="advanced-forms" class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Advanced Form Components</h2>
        <p class="text-gray-600 mb-8">Comprehensive autocomplete and combobox components with Vuetify-inspired design patterns, chips, async loading, and advanced functionality.</p>
        
        <div class="space-y-8">
          <!-- Basic Autocomplete -->
          <ComponentShowcase 
            title="Basic Autocomplete"
            description="Smart input with filtered suggestions and keyboard navigation"
          >
            <template #preview>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                <!-- Single Selection -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Single Selection</h4>
                  <UAutocomplete
                    v-model="selectedCountry"
                    :options="countries"
                    label="Country"
                    placeholder="Search countries..."
                    clearable
                  />
                  <div class="text-sm text-gray-600">
                    Selected: {{ selectedCountry || 'None' }}
                  </div>
                </div>

                <!-- With Icons and Description -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">With Icons & Descriptions</h4>
                  <UAutocomplete
                    v-model="selectedFramework"
                    :options="frameworksDetailed"
                    label="Framework"
                    placeholder="Choose a framework..."
                    option-label="name"
                    option-value="id"
                    option-description="description"
                    :prepend-icon="CodeIcon"
                    clearable
                  />
                  <div class="text-sm text-gray-600">
                    Selected: {{ frameworksDetailed.find(f => f.id === selectedFramework)?.name || 'None' }}
                  </div>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="basicAutocompleteCode" />
            </template>
          </ComponentShowcase>

          <!-- Multiple Selection with Chips -->
          <ComponentShowcase 
            title="Multiple Selection & Chips"
            description="Multi-select with beautiful chip display and closable tags"
          >
            <template #preview>
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl">
                <!-- Multiple with Chips -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Multiple with Chips</h4>
                  <UAutocomplete
                    v-model="selectedSkills"
                    :options="skills"
                    label="Skills"
                    placeholder="Add your skills..."
                    multiple
                    chips
                    closable-chips
                    clearable
                  />
                  <div class="text-sm text-gray-600">
                    Selected {{ selectedSkills.length }} skills
                  </div>
                </div>

                <!-- Limited Chips Display -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Limited Chips (Max 3)</h4>
                  <UAutocomplete
                    v-model="selectedTags"
                    :options="tags"
                    label="Tags"
                    placeholder="Add tags..."
                    multiple
                    chips
                    small-chips
                    closable-chips
                    :max-chips="3"
                    clearable
                  />
                  <div class="text-sm text-gray-600">
                    Selected {{ selectedTags.length }} tags
                  </div>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="chipsAutocompleteCode" />
            </template>
          </ComponentShowcase>

          <!-- Async Loading & Search -->
          <ComponentShowcase 
            title="Async Loading & Custom Search"
            description="Dynamic data loading with search debouncing and loading states"
          >
            <template #preview>
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl">
                <!-- Async User Search -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">User Search (Simulated API)</h4>
                  <UAutocomplete
                    v-model="selectedUser"
                    :options="searchResults"
                    label="Search Users"
                    placeholder="Type to search users..."
                    :loading="isSearching"
                    loading-text="Searching users..."
                    option-label="name"
                    option-value="id"
                    option-description="email"
                    :prepend-icon="UserIcon"
                    :debounce="500"
                    :min-chars="2"
                    :filter-function="(option) => true"
                    clearable
                    @search="handleUserSearch"
                  />
                  <div class="text-sm text-gray-600">
                    Selected: {{ searchResults.find(u => u.id === selectedUser)?.name || 'None' }}
                  </div>
                </div>

                <!-- Custom Filter Function -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Custom Filter Logic</h4>
                  <UAutocomplete
                    v-model="selectedProduct"
                    :options="products"
                    label="Products"
                    placeholder="Search by name, category, or SKU..."
                    option-label="name"
                    option-value="id"
                    option-description="category"
                    :filter-function="customProductFilter"
                    :prepend-icon="PackageIcon"
                    clearable
                  />
                  <div class="text-sm text-gray-600">
                    Search includes name, category, and SKU
                  </div>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="asyncAutocompleteCode" />
            </template>
          </ComponentShowcase>

          <!-- Combobox with Creation -->
          <ComponentShowcase 
            title="Combobox with Item Creation"
            description="Create new items on-the-fly with validation and custom templates"
          >
            <template #preview>
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl">
                <!-- Basic Combobox -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Create New Items</h4>
                  <UCombobox
                    v-model="selectedCategory"
                    :options="categories"
                    label="Category"
                    placeholder="Select or create category..."
                    creatable
                    create-text="Create category:"
                    clearable
                  />
                  <div class="text-sm text-gray-600">
                    Value: {{ selectedCategory || 'None' }}
                  </div>
                </div>

                <!-- Multiple Combobox with Custom Creation -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Multiple with Custom Objects</h4>
                  <UCombobox
                    v-model="selectedTeamMembers"
                    :options="teamMembers"
                    label="Team Members"
                    placeholder="Add team members..."
                    option-label="name"
                    option-value="id"
                    option-description="role"
                    multiple
                    creatable
                    :create-function="createTeamMember"
                    return-object
                    clearable
                  />
                  <div class="text-sm text-gray-600">
                    Team size: {{ selectedTeamMembers.length }}
                  </div>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="detailedComboboxCode" />
            </template>
          </ComponentShowcase>

          <!-- Advanced Patterns -->
          <ComponentShowcase 
            title="Advanced Usage Patterns"
            description="Complex scenarios with validation, custom slots, and integration patterns"
          >
            <template #preview>
              <div class="space-y-6 max-w-4xl">
                <!-- Form Integration -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Form Integration with Validation</h4>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <UAutocomplete
                      v-model="formData.assignee"
                      :options="teamMembers"
                      label="Assignee"
                      placeholder="Select assignee..."
                      option-label="name"
                      option-value="id"
                      required
                      :error="formErrors.assignee"
                      helper-text="Required field"
                    />
                    
                    <UAutocomplete
                      v-model="formData.priority"
                      :options="priorities"
                      label="Priority"
                      placeholder="Set priority..."
                      option-label="label"
                      option-value="value"
                      :error="formErrors.priority"
                    />
                  </div>
                </div>

                <!-- Custom Option Templates -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Custom Option Templates</h4>
                  <UAutocomplete
                    v-model="selectedProjectMember"
                    :options="projectMembers"
                    label="Project Member"
                    placeholder="Search team members..."
                    option-label="name"
                    option-value="id"
                    clearable
                  >
                    <template #option="{ option, selected }">
                      <div class="flex items-center space-x-3 w-full">
                        <UAvatar :src="option.avatar" :alt="option.name" size="sm" />
                        <div class="flex-1">
                          <div class="font-medium text-gray-900">{{ option.name }}</div>
                          <div class="text-sm text-gray-500">{{ option.role }} • {{ option.department }}</div>
                        </div>
                        <div class="flex items-center space-x-2">
                          <UBadge :color="option.status === 'active' ? 'success' : 'secondary'" size="sm">
                            {{ option.status }}
                          </UBadge>
                          <CheckIcon v-if="selected" class="h-4 w-4 text-primary-600" />
                        </div>
                      </div>
                    </template>
                  </UAutocomplete>
                </div>

                <!-- Custom Chip Templates -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Custom Chip Templates</h4>
                  <UAutocomplete
                    v-model="selectedCustomTags"
                    :options="customTags"
                    label="Custom Tags"
                    placeholder="Add tags with custom styling..."
                    option-label="label"
                    option-value="id"
                    multiple
                    chips
                    closable-chips
                    clearable
                  >
                    <template #chip="{ option }">
                      <div class="flex items-center space-x-1">
                        <div 
                          class="w-2 h-2 rounded-full" 
                          :style="{ backgroundColor: option.color }"
                        ></div>
                        <span>{{ option.label }}</span>
                      </div>
                    </template>
                  </UAutocomplete>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="advancedAutocompleteCode" />
            </template>
          </ComponentShowcase>
        </div>
      </section>

      <!-- Autocomplete Records Best Practices -->
      <section id="autocomplete-records" class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Autocomplete with Records - Best Practices</h2>
        <p class="text-gray-600 mb-8">Comprehensive examples for handling complex data structures, records, and objects in autocomplete components.</p>
        
        <div class="space-y-8">
          <!-- User Records Example -->
          <ComponentShowcase 
            title="User Records with Avatar & Details"
            description="Complete user record handling with avatars, roles, and departments"
          >
            <template #preview>
              <div class="space-y-6 max-w-4xl">
                <!-- Single User Selection -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Single User Selection</h4>
                  <UAutocomplete
                    v-model="selectedUserRecord"
                    :options="userRecords"
                    label="Select User"
                    placeholder="Search by name, email, or department..."
                    option-label="name"
                    return-object
                    :filter-function="filterUserRecords"
                    :min-chars="0"
                    clearable
                  >
                    <template #option="{ option }">
                      <div class="flex items-center space-x-3 py-1">
                        <UAvatar 
                          :src="option.avatar" 
                          :alt="option.name"
                          size="sm"
                        />
                        <div class="flex-1">
                          <div class="font-medium">{{ option.name }}</div>
                          <div class="text-xs text-gray-500">{{ option.email }}</div>
                          <div class="text-xs text-gray-400">{{ option.department }} • {{ option.role }}</div>
                        </div>
                        <UBadge 
                          :color="option.status === 'active' ? 'success' : 'gray'"
                          size="xs"
                        >
                          {{ option.status }}
                        </UBadge>
                      </div>
                    </template>
                    
                    <template #selection="{ option }">
                      <div class="flex items-center space-x-2">
                        <UAvatar 
                          :src="option.avatar" 
                          :alt="option.name"
                          size="xs"
                        />
                        <span>{{ option.name }}</span>
                        <span class="text-gray-400 text-sm">({{ option.role }})</span>
                      </div>
                    </template>
                  </UAutocomplete>
                  
                  <div v-if="selectedUserRecord" class="p-4 bg-gray-50 rounded-lg">
                    <h5 class="font-semibold mb-2">Selected User Details:</h5>
                    <div class="grid grid-cols-2 gap-2 text-sm">
                      <div><strong>Name:</strong> {{ selectedUserRecord.name }}</div>
                      <div><strong>Email:</strong> {{ selectedUserRecord.email }}</div>
                      <div><strong>Department:</strong> {{ selectedUserRecord.department }}</div>
                      <div><strong>Role:</strong> {{ selectedUserRecord.role }}</div>
                      <div><strong>Status:</strong> {{ selectedUserRecord.status }}</div>
                      <div><strong>Joined:</strong> {{ selectedUserRecord.joinedDate }}</div>
                    </div>
                  </div>
                </div>

                <!-- Multiple User Selection with Chips -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Team Member Selection</h4>
                  <UAutocomplete
                    v-model="selectedTeamRecords"
                    :options="userRecords"
                    label="Team Members"
                    placeholder="Add team members..."
                    option-label="name"
                    multiple
                    chips
                    closable-chips
                    return-object
                    :filter-function="filterUserRecords"
                    :min-chars="0"
                    clearable
                  >
                    <template #chip="{ option }">
                      <div class="flex items-center space-x-1">
                        <UAvatar 
                          :src="option.avatar" 
                          :alt="option.name"
                          size="xs"
                        />
                        <span>{{ option.name }}</span>
                      </div>
                    </template>
                  </UAutocomplete>
                  
                  <div v-if="selectedTeamRecords.length > 0" class="text-sm text-gray-600">
                    Selected: {{ selectedTeamRecords.length }} team members
                  </div>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="userRecordsCode" />
            </template>
          </ComponentShowcase>

          <!-- Product Records Example -->
          <ComponentShowcase 
            title="Product Records with Images & Inventory"
            description="E-commerce product selection with images, pricing, and inventory status"
          >
            <template #preview>
              <div class="space-y-6 max-w-4xl">
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Product Selection with Details</h4>
                  <UAutocomplete
                    v-model="selectedProductRecord"
                    :options="productRecords"
                    label="Select Product"
                    placeholder="Search by name, SKU, or category..."
                    option-label="name"
                    return-object
                    :filter-function="filterProductRecords"
                    :min-chars="0"
                    clearable
                  >
                    <template #option="{ option }">
                      <div class="flex items-start space-x-3 py-2">
                        <img 
                          :src="option.image" 
                          :alt="option.name"
                          class="w-12 h-12 rounded object-cover"
                        />
                        <div class="flex-1">
                          <div class="font-medium">{{ option.name }}</div>
                          <div class="text-xs text-gray-500">SKU: {{ option.sku }}</div>
                          <div class="flex items-center space-x-2 mt-1">
                            <span class="text-sm font-semibold text-green-600">${{ option.price }}</span>
                            <UBadge 
                              :color="getStockColor(option.stock)"
                              size="xs"
                            >
                              {{ option.stock }} in stock
                            </UBadge>
                          </div>
                        </div>
                        <div class="text-xs text-gray-400">
                          {{ option.category }}
                        </div>
                      </div>
                    </template>
                    
                    <template #selection="{ option }">
                      <div class="flex items-center space-x-2">
                        <img 
                          :src="option.image" 
                          :alt="option.name"
                          class="w-6 h-6 rounded object-cover"
                        />
                        <span>{{ option.name }}</span>
                        <span class="text-gray-400 text-sm">${{ option.price }}</span>
                      </div>
                    </template>
                  </UAutocomplete>
                  
                  <div v-if="selectedProductRecord" class="p-4 bg-gray-50 rounded-lg">
                    <div class="flex space-x-4">
                      <img 
                        :src="selectedProductRecord.image" 
                        :alt="selectedProductRecord.name"
                        class="w-24 h-24 rounded object-cover"
                      />
                      <div class="flex-1">
                        <h5 class="font-semibold">{{ selectedProductRecord.name }}</h5>
                        <p class="text-sm text-gray-600 mt-1">{{ selectedProductRecord.description }}</p>
                        <div class="grid grid-cols-2 gap-2 mt-2 text-sm">
                          <div><strong>Price:</strong> ${{ selectedProductRecord.price }}</div>
                          <div><strong>Stock:</strong> {{ selectedProductRecord.stock }} units</div>
                          <div><strong>SKU:</strong> {{ selectedProductRecord.sku }}</div>
                          <div><strong>Category:</strong> {{ selectedProductRecord.category }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="productRecordsCode" />
            </template>
          </ComponentShowcase>

          <!-- API Integration Example -->
          <ComponentShowcase 
            title="API Integration with Async Loading"
            description="Real-world example with API calls, loading states, and error handling"
          >
            <template #preview>
              <div class="space-y-6 max-w-4xl">
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">GitHub Repository Search</h4>
                  <UAutocomplete
                    v-model="selectedRepository"
                    :options="repositoryResults"
                    label="Search GitHub Repositories"
                    placeholder="Type to search repositories..."
                    option-label="full_name"
                    return-object
                    :loading="isLoadingRepos"
                    loading-text="Searching repositories..."
                    no-data-text="No repositories found"
                    :search-input.sync="repoSearchQuery"
                    @update:search-input="searchRepositories"
                    clearable
                  >
                    <template #option="{ option }">
                      <div class="py-2">
                        <div class="flex items-start justify-between">
                          <div class="flex-1">
                            <div class="font-medium">{{ option.full_name }}</div>
                            <div class="text-xs text-gray-600 mt-1">{{ option.description || 'No description' }}</div>
                            <div class="flex items-center space-x-3 mt-2 text-xs text-gray-500">
                              <span>⭐ {{ option.stargazers_count }}</span>
                              <span>🍴 {{ option.forks_count }}</span>
                              <span>{{ option.language || 'Unknown' }}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </template>
                  </UAutocomplete>
                  
                  <div v-if="selectedRepository" class="p-4 bg-gray-50 rounded-lg">
                    <h5 class="font-semibold mb-2">Selected Repository:</h5>
                    <div class="space-y-2 text-sm">
                      <div><strong>Name:</strong> {{ selectedRepository.full_name }}</div>
                      <div><strong>Description:</strong> {{ selectedRepository.description || 'N/A' }}</div>
                      <div><strong>Stars:</strong> {{ selectedRepository.stargazers_count }}</div>
                      <div><strong>Language:</strong> {{ selectedRepository.language || 'N/A' }}</div>
                      <div>
                        <a 
                          :href="selectedRepository.html_url" 
                          target="_blank"
                          class="text-blue-500 hover:underline"
                        >
                          View on GitHub →
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Country/City Cascading Example -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Cascading Selection (Country → City)</h4>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <UAutocomplete
                      v-model="selectedCountryRecord"
                      :options="countries"
                      label="Country"
                      placeholder="Select country..."
                      option-label="name"
                      return-object
                      @update:modelValue="onCountryChange"
                      clearable
                    >
                      <template #option="{ option }">
                        <div class="flex items-center space-x-2">
                          <span class="text-2xl">{{ option.flag }}</span>
                          <div>
                            <div class="font-medium">{{ option.name }}</div>
                            <div class="text-xs text-gray-500">{{ option.code }}</div>
                          </div>
                        </div>
                      </template>
                    </UAutocomplete>
                    
                    <UAutocomplete
                      v-model="selectedCityRecord"
                      :options="cities"
                      label="City"
                      placeholder="Select city..."
                      option-label="name"
                      return-object
                      :disabled="!selectedCountryRecord"
                      :loading="isLoadingCities"
                      clearable
                    >
                      <template #option="{ option }">
                        <div>
                          <div class="font-medium">{{ option.name }}</div>
                          <div class="text-xs text-gray-500">Population: {{ option.population?.toLocaleString() }}</div>
                        </div>
                      </template>
                    </UAutocomplete>
                  </div>
                  
                  <div v-if="selectedCityRecord" class="text-sm text-gray-600">
                    Selected: {{ selectedCityRecord.name }}, {{ selectedCountryRecord?.name }}
                  </div>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="apiIntegrationCode" />
            </template>
          </ComponentShowcase>

          <!-- Grouped Records Example -->
          <ComponentShowcase 
            title="Grouped & Categorized Records"
            description="Organizing options into logical groups and categories"
          >
            <template #preview>
              <div class="space-y-6 max-w-4xl">
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-900">Grouped Options</h4>
                  <UAutocomplete
                    v-model="selectedPermission"
                    :options="groupedPermissions"
                    label="Select Permission"
                    placeholder="Search permissions..."
                    option-label="name"
                    return-object
                    clearable
                  >
                    <template #option="{ option }">
                      <div v-if="option.header" class="font-semibold text-xs text-gray-500 uppercase tracking-wider px-2 py-1">
                        {{ option.header }}
                      </div>
                      <div v-else class="py-2 px-2">
                        <div class="flex items-center justify-between">
                          <div>
                            <div class="font-medium">{{ option.name }}</div>
                            <div class="text-xs text-gray-500">{{ option.description }}</div>
                          </div>
                          <UBadge 
                            :color="getPermissionColor(option.level)"
                            size="xs"
                          >
                            {{ option.level }}
                          </UBadge>
                        </div>
                      </div>
                    </template>
                  </UAutocomplete>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="groupedRecordsCode" />
            </template>
          </ComponentShowcase>
        </div>
      </section>

      <!-- VList Components -->
      <section id="vlist-components" class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">VList Components</h2>
        <p class="text-gray-600 mb-8">Vuetify-inspired list components for displaying data in organized, hierarchical formats.</p>
        
        <div class="space-y-8">
          <!-- Basic List -->
          <ComponentShowcase 
            title="Basic List"
            description="Simple list with items, avatars, and actions"
          >
            <template #preview>
              <div class="max-w-md bg-white rounded-lg border border-gray-200 overflow-hidden">
                <UList title="Recent Users">
                  <UListItem 
                    title="John Doe"
                    subtitle="Software Developer"
                    avatar="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100"
                    value="Online"
                  />
                  <UListItem 
                    title="Jane Smith"
                    subtitle="Product Manager"
                    avatar="https://images.unsplash.com/photo-1494790108755-2616b612b900?w=100"
                    chip="New"
                    chipColor="success"
                  />
                  <UListItem 
                    title="Mike Johnson"
                    subtitle="UX Designer"
                    avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
                    value="Away"
                  />
                </UList>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="basicListCode" />
            </template>
          </ComponentShowcase>

          <!-- Interactive List -->
          <ComponentShowcase 
            title="Interactive List"
            description="Clickable list items with hover effects and navigation"
          >
            <template #preview>
              <div class="max-w-md bg-white rounded-lg border border-gray-200 overflow-hidden">
                <UList title="Navigation">
                  <UListItem 
                    title="Dashboard"
                    subtitle="Overview and analytics"
                    :icon="DashboardIcon"
                    :trailing-icon="ChevronRightIcon"
                    @click="handleNavClick('dashboard')"
                  />
                  <UListItem 
                    title="Projects"
                    subtitle="Manage your projects"
                    :icon="FolderIcon"
                    :trailing-icon="ChevronRightIcon"
                    chip="3"
                    @click="handleNavClick('projects')"
                  />
                  <UListItem 
                    title="Settings"
                    subtitle="Account preferences"
                    :icon="SettingsIcon"
                    :trailing-icon="ChevronRightIcon"
                    @click="handleNavClick('settings')"
                  />
                </UList>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="interactiveListCode" />
            </template>
          </ComponentShowcase>

          <!-- Grouped List -->
          <ComponentShowcase 
            title="Grouped List"
            description="Organized list with collapsible groups and nested items"
          >
            <template #preview>
              <div class="max-w-lg bg-white rounded-lg border border-gray-200 overflow-hidden">
                <UListGroup 
                  title="Development Team"
                  subtitle="Frontend & Backend developers"
                  badge="5"
                  collapsible
                  :expanded="true"
                >
                  <UListItem 
                    title="Sarah Wilson"
                    subtitle="Frontend Lead"
                    avatar="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100"
                    value="React"
                  />
                  <UListItem 
                    title="David Chen"
                    subtitle="Backend Developer"
                    avatar="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
                    value="Node.js"
                  />
                  <UListItem 
                    title="Emma Rodriguez"
                    subtitle="Full Stack Developer"
                    avatar="https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=100"
                    value="Vue.js"
                  />
                </UListGroup>

                <UListGroup 
                  title="Design Team"
                  subtitle="UI/UX designers"
                  badge="2"
                  collapsible
                  :expanded="false"
                >
                  <UListItem 
                    title="Alex Thompson"
                    subtitle="UI Designer"
                    avatar="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100"
                    value="Figma"
                  />
                  <UListItem 
                    title="Lisa Park"
                    subtitle="UX Researcher"
                    avatar="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100"
                    value="Research"
                  />
                </UListGroup>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="groupedListCode" />
            </template>
          </ComponentShowcase>

          <!-- Dense List -->
          <ComponentShowcase 
            title="Dense List"
            description="Compact list layout for space-constrained areas"
          >
            <template #preview>
              <div class="max-w-sm bg-white rounded-lg border border-gray-200 overflow-hidden">
                <UList title="Recent Files" dense>
                  <UListItem 
                    title="presentation.pdf"
                    subtitle="Modified 2 hours ago"
                    :icon="DocumentIcon"
                    value="2.4 MB"
                    dense
                  />
                  <UListItem 
                    title="design-system.fig"
                    subtitle="Modified yesterday"
                    :icon="DesignIcon"
                    value="15.6 MB"
                    dense
                  />
                  <UListItem 
                    title="project-notes.md"
                    subtitle="Modified 3 days ago"
                    :icon="DocumentIcon"
                    value="1.2 KB"
                    dense
                  />
                  <UListItem 
                    title="app-mockup.png"
                    subtitle="Modified 1 week ago"
                    :icon="ImageIcon"
                    value="3.8 MB"
                    dense
                  />
                </UList>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="denseListCode" />
            </template>
          </ComponentShowcase>
        </div>
      </section>

      <!-- Expansion Panels -->
      <section id="expansion-panels" class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Expansion Panels</h2>
        <p class="text-gray-600 mb-8">Vuetify-inspired expansion panels for organizing and displaying collapsible content sections with smooth animations and comprehensive functionality.</p>
        
        <div class="space-y-8">
          <!-- Basic Expansion Panels -->
          <ComponentShowcase 
            title="Basic Expansion Panels"
            description="Simple expansion panels with titles and content"
          >
            <template #preview>
              <div class="max-w-2xl bg-white">
                <UExpansionPanels v-model="basicExpansionModel">
                  <UExpansionPanel title="Panel 1" subtitle="This is the first panel">
                    <p>This is the content of the first panel. It contains some basic information and can include any type of content you need.</p>
                  </UExpansionPanel>
                  
                  <UExpansionPanel title="Panel 2" subtitle="This is the second panel">
                    <div class="space-y-4">
                      <p>The second panel contains more complex content.</p>
                      <ul class="list-disc list-inside space-y-1">
                        <li>Item 1</li>
                        <li>Item 2</li>
                        <li>Item 3</li>
                      </ul>
                    </div>
                  </UExpansionPanel>
                  
                  <UExpansionPanel title="Panel 3" subtitle="This is the third panel">
                    <p>The third panel shows how multiple panels work together in the expansion panels component.</p>
                  </UExpansionPanel>
                </UExpansionPanels>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="basicExpansionCode" />
            </template>
          </ComponentShowcase>

          <!-- Multiple Expansion Panels -->
          <ComponentShowcase 
            title="Multiple Expansion"
            description="Allow multiple panels to be open simultaneously"
          >
            <template #preview>
              <div class="max-w-2xl bg-white">
                <UExpansionPanels v-model="multipleExpansionModel" multiple>
                  <UExpansionPanel title="Features" subtitle="Product features overview">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 class="font-semibold mb-2">Core Features</h4>
                        <ul class="space-y-1 text-sm">
                          <li>✓ Vue 3 + TypeScript</li>
                          <li>✓ Tailwind CSS</li>
                          <li>✓ Fully accessible</li>
                        </ul>
                      </div>
                      <div>
                        <h4 class="font-semibold mb-2">Advanced</h4>
                        <ul class="space-y-1 text-sm">
                          <li>✓ Smooth animations</li>
                          <li>✓ Keyboard navigation</li>
                          <li>✓ Multiple variants</li>
                        </ul>
                      </div>
                    </div>
                  </UExpansionPanel>
                  
                  <UExpansionPanel title="Pricing" subtitle="Flexible pricing options">
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div class="border border-gray-200 rounded-lg p-4">
                        <h4 class="font-semibold">Basic</h4>
                        <p class="text-2xl font-bold text-primary-600">$9/mo</p>
                        <p class="text-sm text-gray-600">Perfect for small projects</p>
                      </div>
                      <div class="border border-primary-200 rounded-lg p-4 bg-primary-50">
                        <h4 class="font-semibold">Pro</h4>
                        <p class="text-2xl font-bold text-primary-600">$29/mo</p>
                        <p class="text-sm text-gray-600">Great for growing teams</p>
                      </div>
                      <div class="border border-gray-200 rounded-lg p-4">
                        <h4 class="font-semibold">Enterprise</h4>
                        <p class="text-2xl font-bold text-primary-600">$99/mo</p>
                        <p class="text-sm text-gray-600">For large organizations</p>
                      </div>
                    </div>
                  </UExpansionPanel>
                  
                  <UExpansionPanel title="Support" subtitle="Get help when you need it">
                    <div class="space-y-4">
                      <div class="flex items-start space-x-3">
                        <div class="w-8 h-8 bg-success-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span class="text-success-600 text-sm">📧</span>
                        </div>
                        <div>
                          <h4 class="font-semibold">Email Support</h4>
                          <p class="text-sm text-gray-600">Get help via email within 24 hours</p>
                        </div>
                      </div>
                      <div class="flex items-start space-x-3">
                        <div class="w-8 h-8 bg-info-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span class="text-info-600 text-sm">💬</span>
                        </div>
                        <div>
                          <h4 class="font-semibold">Live Chat</h4>
                          <p class="text-sm text-gray-600">Chat with our support team in real-time</p>
                        </div>
                      </div>
                    </div>
                  </UExpansionPanel>
                </UExpansionPanels>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="multipleExpansionCode" />
            </template>
          </ComponentShowcase>

          <!-- Styled Expansion Panels -->
          <ComponentShowcase 
            title="Styled Variants"
            description="Different visual styles and configurations"
          >
            <template #preview>
              <div class="space-y-6">
                <!-- Inset Variant -->
                <div>
                  <h4 class="font-semibold mb-4">Inset Variant</h4>
                  <UExpansionPanels variant="inset" class="py-4" v-model="insetExpansionModel">
                    <UExpansionPanel 
                      title="User Settings" 
                      subtitle="Manage your account preferences"
                      :icon="UserIcon"
                    >
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label class="block text-sm font-medium mb-1">Display Name</label>
                          <UInput placeholder="Enter your name" size="sm" />
                        </div>
                        <div>
                          <label class="block text-sm font-medium mb-1">Email</label>
                          <UInput placeholder="Enter your email" size="sm" />
                        </div>
                      </div>
                    </UExpansionPanel>
                    
                    <UExpansionPanel 
                      title="Notifications" 
                      subtitle="Configure notification preferences"
                      :icon="NotificationIcon"
                    >
                      <div class="space-y-3">
                        <UCheckbox label="Email notifications" v-model="emailNotifications" />
                        <UCheckbox label="Push notifications" v-model="pushNotifications" />
                        <UCheckbox label="SMS notifications" v-model="smsNotifications" />
                      </div>
                    </UExpansionPanel>
                  </UExpansionPanels>
                </div>

                <!-- Popout Variant -->
                <div>
                  <h4 class="font-semibold mb-4">Popout Variant</h4>
                  <UExpansionPanels variant="popout" v-model="popoutExpansionModel">
                    <UExpansionPanel 
                      title="Project Overview" 
                      subtitle="Current project status"
                      :icon="FolderIcon"
                    >
                      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div class="text-2xl font-bold text-success-600">24</div>
                          <div class="text-sm text-gray-600">Completed</div>
                        </div>
                        <div>
                          <div class="text-2xl font-bold text-warning-600">8</div>
                          <div class="text-sm text-gray-600">In Progress</div>
                        </div>
                        <div>
                          <div class="text-2xl font-bold text-error-600">3</div>
                          <div class="text-sm text-gray-600">Blocked</div>
                        </div>
                        <div>
                          <div class="text-2xl font-bold text-info-600">12</div>
                          <div class="text-sm text-gray-600">Pending</div>
                        </div>
                      </div>
                    </UExpansionPanel>
                  </UExpansionPanels>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="styledExpansionCode" />
            </template>
          </ComponentShowcase>

          <!-- Advanced Expansion Panels -->
          <ComponentShowcase 
            title="Advanced Features"
            description="Mandatory, readonly, and custom header slots"
          >
            <template #preview>
              <div class="space-y-6">
                <!-- Mandatory (always one open) -->
                <div>
                  <h4 class="font-semibold mb-4">Mandatory Mode</h4>
                  <UExpansionPanels v-model="mandatoryExpansionModel" mandatory>
                    <UExpansionPanel title="Always Open" subtitle="At least one panel must remain open">
                      <p>This expansion panel group uses mandatory mode, meaning at least one panel must always remain open. Try closing this panel - it won't close if it's the only one open!</p>
                    </UExpansionPanel>
                    
                    <UExpansionPanel title="Second Panel" subtitle="You can switch between panels">
                      <p>You can open this panel, but the previously open panel will close automatically since mandatory mode ensures only one panel is open at a time.</p>
                    </UExpansionPanel>
                  </UExpansionPanels>
                </div>

                <!-- Custom Header Slots -->
                <div>
                  <h4 class="font-semibold mb-4">Custom Headers</h4>
                  <UExpansionPanels v-model="customExpansionModel">
                    <UExpansionPanel>
                      <template #header="{ open, toggle }">
                        <div class="flex items-center justify-between w-full p-4" @click="toggle">
                          <div class="flex items-center space-x-3">
                            <UAvatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" size="sm" />
                            <div>
                              <div class="font-semibold">John Doe</div>
                              <div class="text-sm text-gray-500">Software Engineer</div>
                            </div>
                          </div>
                          <div class="flex items-center space-x-2">
                            <UBadge color="success">Active</UBadge>
                            <ChevronDownIcon 
                              class="w-5 h-5 text-gray-400 transition-transform duration-300"
                              :class="{ 'rotate-180': open }"
                            />
                          </div>
                        </div>
                      </template>
                      
                      <template #content>
                        <div class="px-4 py-4 border-t border-gray-100">
                          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h5 class="font-medium mb-2">Contact Information</h5>
                              <p class="text-sm text-gray-600">📧 john.doe@company.com</p>
                              <p class="text-sm text-gray-600">📞 +1 (555) 123-4567</p>
                            </div>
                            <div>
                              <h5 class="font-medium mb-2">Department</h5>
                              <p class="text-sm text-gray-600">Engineering Team</p>
                              <p class="text-sm text-gray-600">Frontend Development</p>
                            </div>
                          </div>
                        </div>
                      </template>
                    </UExpansionPanel>
                  </UExpansionPanels>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="advancedExpansionCode" />
            </template>
          </ComponentShowcase>
        </div>
      </section>

      <!-- Layout Components -->
      <section id="layout-components" class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Layout & Navigation</h2>
        
        <div class="space-y-8">
          <!-- Card -->
          <ComponentShowcase 
            title="Card"
            description="Flexible container for content"
          >
            <template #preview>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <UCard>
                  <h3 class="font-semibold mb-2">Basic Card</h3>
                  <p class="text-gray-600">Simple card with content.</p>
                </UCard>
                
                <UCard>
                  <template #header>
                    <h3 class="font-semibold">With Header</h3>
                  </template>
                  <p class="text-gray-600">Card with header slot.</p>
                </UCard>
                
                <UCard>
                  <template #header>
                    <div class="flex items-center justify-between">
                      <h3 class="font-semibold">Full Example</h3>
                      <UBadge color="primary">New</UBadge>
                    </div>
                  </template>
                  <p class="text-gray-600">Complete card example with header and footer.</p>
                  <template #footer>
                    <div class="flex justify-end">
                      <UButton size="sm">Action</UButton>
                    </div>
                  </template>
                </UCard>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="cardCode" />
            </template>
          </ComponentShowcase>

          <!-- Divider -->
          <ComponentShowcase 
            title="Divider"
            description="Visual separator for content sections"
          >
            <template #preview>
              <div class="space-y-6">
                <div>
                  <p>Content above</p>
                  <UDivider />
                  <p>Content below</p>
                </div>
                
                <div>
                  <p>With label</p>
                  <UDivider label="OR" />
                  <p>More content</p>
                </div>
                
                <div class="flex items-center space-x-4">
                  <span>Left</span>
                  <UDivider vertical />
                  <span>Right</span>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="dividerCode" />
            </template>
          </ComponentShowcase>

          <!-- Breadcrumb -->
          <ComponentShowcase 
            title="Breadcrumb"
            description="Navigation path indicator"
          >
            <template #preview>
              <div class="space-y-4">
                <UBreadcrumb :items="breadcrumbItems" />
                
                <UBreadcrumb :items="complexBreadcrumbs" separator="/" />
                
                <UBreadcrumb :items="breadcrumbWithIcons" />
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="breadcrumbCode" />
            </template>
          </ComponentShowcase>

          <!-- Pagination -->
          <ComponentShowcase 
            title="Pagination"
            description="Navigate through paginated content"
          >
            <template #preview>
              <div class="space-y-6">
                <UPagination v-model="currentPage" :total="100" />
                
                <UPagination 
                  v-model="currentPage2" 
                  :total="250" 
                  :per-page="25"
                  show-edges
                  show-first-last
                />
                
                <UPagination 
                  v-model="currentPage3" 
                  :total="50" 
                  size="sm"
                  simple
                />
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="paginationCode" />
            </template>
          </ComponentShowcase>
        </div>
      </section>

      <!-- Feedback Components -->
      <section id="feedback-components" class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Feedback & Display</h2>
        
        <div class="space-y-8">
          <!-- Alert -->
          <ComponentShowcase 
            title="Alert"
            description="Important messages and notifications"
          >
            <template #preview>
              <div class="space-y-4">
                <UAlert color="primary" title="Information">
                  This is an informational alert message.
                </UAlert>
                
                <UAlert color="success" title="Success!" closable>
                  Operation completed successfully.
                </UAlert>
                
                <UAlert color="warning" title="Warning">
                  Please review your input before proceeding.
                </UAlert>
                
                <UAlert color="error" title="Error" closable>
                  Something went wrong. Please try again.
                </UAlert>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="alertCode" />
            </template>
          </ComponentShowcase>

          <!-- Badge -->
          <ComponentShowcase 
            title="Badge"
            description="Small status indicators and labels"
          >
            <template #preview>
              <div class="space-y-4">
                <div class="space-x-2">
                  <UBadge color="primary">Primary</UBadge>
                  <UBadge color="success">Success</UBadge>
                  <UBadge color="warning">Warning</UBadge>
                  <UBadge color="error">Error</UBadge>
                </div>
                
                <div class="space-x-2">
                  <UBadge variant="solid">Solid</UBadge>
                  <UBadge variant="outline">Outline</UBadge>
                  <UBadge variant="soft">Soft</UBadge>
                </div>
                
                <div class="space-x-2 flex items-center">
                  <UBadge size="xs">XS</UBadge>
                  <UBadge size="sm">SM</UBadge>
                  <UBadge size="md">MD</UBadge>
                  <UBadge size="lg">LG</UBadge>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="badgeCode" />
            </template>
          </ComponentShowcase>

          <!-- Chip -->
          <ComponentShowcase 
            title="Chip"
            description="Interactive tags with optional actions"
          >
            <template #preview>
              <div class="space-y-4">
                <div class="flex flex-wrap gap-2">
                  <UChip>Basic Chip</UChip>
                  <UChip closable @close="console.log('closed')">Closable</UChip>
                  <UChip color="success">Success</UChip>
                  <UChip color="warning" closable>Warning</UChip>
                </div>
                
                <div class="flex flex-wrap gap-2">
                  <UChip variant="filled">Filled</UChip>
                  <UChip variant="outlined">Outlined</UChip>
                  <UChip variant="tonal">Tonal</UChip>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="chipCode" />
            </template>
          </ComponentShowcase>

          <!-- Avatar -->
          <ComponentShowcase 
            title="Avatar"
            description="User profile pictures and initials"
          >
            <template #preview>
              <div class="space-y-4">
                <div class="flex space-x-4 items-center">
                  <UAvatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" />
                  <UAvatar alt="John Doe" />
                  <UAvatar>JD</UAvatar>
                  <UAvatar icon="user" />
                </div>
                
                <div class="flex space-x-4 items-center">
                  <UAvatar size="xs" alt="Extra Small" />
                  <UAvatar size="sm" alt="Small" />
                  <UAvatar size="md" alt="Medium" />
                  <UAvatar size="lg" alt="Large" />
                  <UAvatar size="xl" alt="Extra Large" />
                </div>
                
                <div class="flex space-x-4 items-center">
                  <UAvatar color="primary">PR</UAvatar>
                  <UAvatar color="success">SU</UAvatar>
                  <UAvatar color="warning">WA</UAvatar>
                  <UAvatar color="error">ER</UAvatar>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="avatarCode" />
            </template>
          </ComponentShowcase>

          <!-- Progress -->
          <ComponentShowcase 
            title="Progress"
            description="Progress indicators and loading bars"
          >
            <template #preview>
              <div class="space-y-6">
                <div class="space-y-2">
                  <div class="text-sm font-medium">Basic Progress</div>
                  <UProgress :value="progressValue" />
                </div>
                
                <div class="space-y-2">
                  <div class="text-sm font-medium">With Color</div>
                  <UProgress :value="75" color="success" />
                </div>
                
                <div class="space-y-2">
                  <div class="text-sm font-medium">With Label</div>
                  <UProgress :value="60" show-value />
                </div>
                
                <div class="space-y-2">
                  <div class="text-sm font-medium">Different Sizes</div>
                  <UProgress :value="40" size="sm" />
                  <UProgress :value="60" size="md" />
                  <UProgress :value="80" size="lg" />
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="progressCode" />
            </template>
          </ComponentShowcase>

          <!-- Spinner -->
          <ComponentShowcase 
            title="Spinner"
            description="Loading indicators and activity spinners"
          >
            <template #preview>
              <div class="space-y-6">
                <div class="flex space-x-4 items-center">
                  <USpinner />
                  <USpinner color="primary" />
                  <USpinner color="success" />
                  <USpinner color="warning" />
                  <USpinner color="error" />
                </div>
                
                <div class="flex space-x-4 items-center">
                  <USpinner size="xs" />
                  <USpinner size="sm" />
                  <USpinner size="md" />
                  <USpinner size="lg" />
                  <USpinner size="xl" />
                </div>
                
                <div class="text-center p-8 border-2 border-dashed border-gray-200 rounded-lg">
                  <USpinner size="lg" />
                  <p class="mt-2 text-gray-600">Loading content...</p>
                </div>
              </div>
            </template>
            
            <template #code>
              <CodeExample language="vue" :code="spinnerCode" />
            </template>
          </ComponentShowcase>
        </div>
      </section>

      <!-- Design System Guidelines -->
      <section id="design-system" class="mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Design System Guidelines</h2>
        
        <div class="space-y-8">
          <!-- Color Palette -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">Color Palette</h3>
            
            <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              <div class="space-y-3">
                <h4 class="font-semibold text-sm text-gray-700">Primary</h4>
                <div class="space-y-2">
                  <div class="w-full h-12 bg-primary-50 rounded-lg border flex items-end px-2 py-1">
                    <span class="text-xs text-primary-800">50</span>
                  </div>
                  <div class="w-full h-12 bg-primary-100 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-primary-800">100</span>
                  </div>
                  <div class="w-full h-12 bg-primary-200 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-primary-900">200</span>
                  </div>
                  <div class="w-full h-12 bg-primary-600 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-white">600</span>
                  </div>
                </div>
              </div>

              <div class="space-y-3">
                <h4 class="font-semibold text-sm text-gray-700">Success</h4>
                <div class="space-y-2">
                  <div class="w-full h-12 bg-success-50 rounded-lg border flex items-end px-2 py-1">
                    <span class="text-xs text-success-800">50</span>
                  </div>
                  <div class="w-full h-12 bg-success-100 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-success-800">100</span>
                  </div>
                  <div class="w-full h-12 bg-success-200 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-success-900">200</span>
                  </div>
                  <div class="w-full h-12 bg-success-600 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-white">600</span>
                  </div>
                </div>
              </div>

              <div class="space-y-3">
                <h4 class="font-semibold text-sm text-gray-700">Warning</h4>
                <div class="space-y-2">
                  <div class="w-full h-12 bg-warning-50 rounded-lg border flex items-end px-2 py-1">
                    <span class="text-xs text-warning-800">50</span>
                  </div>
                  <div class="w-full h-12 bg-warning-100 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-warning-800">100</span>
                  </div>
                  <div class="w-full h-12 bg-warning-200 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-warning-900">200</span>
                  </div>
                  <div class="w-full h-12 bg-warning-600 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-white">600</span>
                  </div>
                </div>
              </div>

              <div class="space-y-3">
                <h4 class="font-semibold text-sm text-gray-700">Error</h4>
                <div class="space-y-2">
                  <div class="w-full h-12 bg-error-50 rounded-lg border flex items-end px-2 py-1">
                    <span class="text-xs text-error-800">50</span>
                  </div>
                  <div class="w-full h-12 bg-error-100 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-error-800">100</span>
                  </div>
                  <div class="w-full h-12 bg-error-200 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-error-900">200</span>
                  </div>
                  <div class="w-full h-12 bg-error-600 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-white">600</span>
                  </div>
                </div>
              </div>

              <div class="space-y-3">
                <h4 class="font-semibold text-sm text-gray-700">Gray</h4>
                <div class="space-y-2">
                  <div class="w-full h-12 bg-gray-50 rounded-lg border flex items-end px-2 py-1">
                    <span class="text-xs text-gray-800">50</span>
                  </div>
                  <div class="w-full h-12 bg-gray-100 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-gray-800">100</span>
                  </div>
                  <div class="w-full h-12 bg-gray-200 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-gray-900">200</span>
                  </div>
                  <div class="w-full h-12 bg-gray-600 rounded-lg flex items-end px-2 py-1">
                    <span class="text-xs text-white">600</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Typography -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">Typography Scale</h3>
            
            <div class="space-y-4">
              <div class="flex items-center space-x-4">
                <div class="w-16 text-sm text-gray-500">xs</div>
                <div class="text-xs">The quick brown fox jumps over the lazy dog</div>
                <div class="text-sm text-gray-400">12px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-16 text-sm text-gray-500">sm</div>
                <div class="text-sm">The quick brown fox jumps over the lazy dog</div>
                <div class="text-sm text-gray-400">14px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-16 text-sm text-gray-500">base</div>
                <div class="text-base">The quick brown fox jumps over the lazy dog</div>
                <div class="text-sm text-gray-400">16px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-16 text-sm text-gray-500">lg</div>
                <div class="text-lg">The quick brown fox jumps over the lazy dog</div>
                <div class="text-sm text-gray-400">18px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-16 text-sm text-gray-500">xl</div>
                <div class="text-xl">The quick brown fox jumps over the lazy dog</div>
                <div class="text-sm text-gray-400">20px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-16 text-sm text-gray-500">2xl</div>
                <div class="text-2xl">The quick brown fox</div>
                <div class="text-sm text-gray-400">24px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-16 text-sm text-gray-500">3xl</div>
                <div class="text-3xl">The quick brown fox</div>
                <div class="text-sm text-gray-400">30px</div>
              </div>
            </div>
          </div>

          <!-- Spacing Scale -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">Spacing Scale</h3>
            
            <div class="space-y-3">
              <div class="flex items-center space-x-4">
                <div class="w-8 text-sm text-gray-500">1</div>
                <div class="h-4 bg-primary-200 rounded" style="width: 4px;"></div>
                <div class="text-sm text-gray-400">4px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-8 text-sm text-gray-500">2</div>
                <div class="h-4 bg-primary-200 rounded" style="width: 8px;"></div>
                <div class="text-sm text-gray-400">8px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-8 text-sm text-gray-500">3</div>
                <div class="h-4 bg-primary-200 rounded" style="width: 12px;"></div>
                <div class="text-sm text-gray-400">12px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-8 text-sm text-gray-500">4</div>
                <div class="h-4 bg-primary-200 rounded" style="width: 16px;"></div>
                <div class="text-sm text-gray-400">16px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-8 text-sm text-gray-500">6</div>
                <div class="h-4 bg-primary-200 rounded" style="width: 24px;"></div>
                <div class="text-sm text-gray-400">24px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-8 text-sm text-gray-500">8</div>
                <div class="h-4 bg-primary-200 rounded" style="width: 32px;"></div>
                <div class="text-sm text-gray-400">32px</div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-8 text-sm text-gray-500">12</div>
                <div class="h-4 bg-primary-200 rounded" style="width: 48px;"></div>
                <div class="text-sm text-gray-400">48px</div>
              </div>
            </div>
          </div>

          <!-- Border Radius -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">Border Radius</h3>
            
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div class="text-center space-y-3">
                <div class="w-16 h-16 bg-primary-100 border-2 border-primary-200 mx-auto rounded-sm"></div>
                <div class="text-sm">sm (2px)</div>
              </div>
              <div class="text-center space-y-3">
                <div class="w-16 h-16 bg-primary-100 border-2 border-primary-200 mx-auto rounded"></div>
                <div class="text-sm">base (4px)</div>
              </div>
              <div class="text-center space-y-3">
                <div class="w-16 h-16 bg-primary-100 border-2 border-primary-200 mx-auto rounded-lg"></div>
                <div class="text-sm">lg (8px)</div>
              </div>
              <div class="text-center space-y-3">
                <div class="w-16 h-16 bg-primary-100 border-2 border-primary-200 mx-auto rounded-full"></div>
                <div class="text-sm">full</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { 
  UInput, UButton, UCard, UAutocomplete, UCombobox, URating, UColorPicker,
  UModal, UTooltip, UDropdown, UTabs, UAccordion, UBadge, UDivider,
  UBreadcrumb, UPagination, UAlert, UChip, UAvatar, UProgress, USpinner,
  UTextarea, USelect, UCheckbox, URadio, USwitch, USlider, UFileInput,
  UList, UListItem, UListGroup, UExpansionPanels, UExpansionPanel, UExpansionPanelHeader, UExpansionPanelContent
} from '@/index'
import ComponentShowcase from './components/ComponentShowcase.vue'
import CodeExample from './components/CodeExample.vue'

// State
const searchQuery = ref('')

// Form data
const selectedCountry = ref('')
const selectedSkills = ref<string[]>([])
const selectedFramework = ref('')
const selectedTags = ref<string[]>(['vue'])
const rating1 = ref(4)
const rating2 = ref(5)
const rating3 = ref(7)
const selectedColor1 = ref('#3b82f6')
const selectedColor2 = ref('rgba(59, 130, 246, 0.8)')
const selectedColor3 = ref('#10b981')

// Modal states
const showBasicModal = ref(false)
const showFormModal = ref(false)
const showFullscreenModal = ref(false)

// Tab states
const activeTab = ref(0)
const iconTab = ref(0)
const verticalTab = ref(0)

// Pagination states
const currentPage = ref(1)
const currentPage2 = ref(1)
const currentPage3 = ref(1)

// Progress value
const progressValue = ref(65)

// Additional form states
const selectedOption = ref('')
const checkbox1 = ref(false)
const checkbox2 = ref(true)
const radioValue = ref('option1')
const switch1 = ref(false)
const switch2 = ref(true)
const sliderValue = ref(50)
const selectedFiles = ref<File[]>([])

// Expansion panel states
const basicExpansionModel = ref(0)
const multipleExpansionModel = ref([0])
const insetExpansionModel = ref(-1)
const popoutExpansionModel = ref(-1)
const mandatoryExpansionModel = ref(0)
const customExpansionModel = ref(-1)

// Expansion panel form states
const emailNotifications = ref(true)
const pushNotifications = ref(false)
const smsNotifications = ref(true)

// Advanced autocomplete/combobox states
const selectedUser = ref(null)
const selectedProduct = ref(null)
const selectedCategory = ref('')
const selectedTeamMembers = ref([])
const selectedProjectMember = ref(null)
const selectedCustomTags = ref([])
const isSearching = ref(false)
const searchResults = ref<Array<{id: number, name: string, email: string}>>([])

// Data arrays
const teamMembers = [
  { id: 1, name: 'John Doe', role: 'Developer' },
  { id: 2, name: 'Jane Smith', role: 'Designer' },
  { id: 3, name: 'Bob Johnson', role: 'Product Manager' },
  { id: 4, name: 'Alice Brown', role: 'QA Engineer' }
]

// Functions
function createTeamMember(name: string) {
  return {
    id: Date.now(),
    name: name,
    role: 'New Member'
  }
}

// Record examples data with proper typing
const selectedUserRecord = ref<any>(null)
const selectedTeamRecords = ref<any[]>([])
const selectedProductRecord = ref<any>(null)
const selectedRepository = ref<any>(null)
const selectedCountryRecord = ref<any>(null)
const selectedCityRecord = ref<any>(null)
const selectedPermission = ref<any>(null)
const repoSearchQuery = ref('')
const repositoryResults = ref<Array<any>>([])
const isLoadingRepos = ref(false)
const isLoadingCities = ref(false)
const cities = ref<Array<any>>([])

// User records data
const userRecords = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice.johnson@company.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c078?w=150&h=150&fit=crop&crop=face',
    department: 'Engineering',
    role: 'Senior Developer',
    status: 'active',
    joinedDate: '2022-01-15'
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob.smith@company.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    department: 'Design',
    role: 'UI/UX Designer',
    status: 'active',
    joinedDate: '2021-11-20'
  },
  {
    id: 3,
    name: 'Carol Davis',
    email: 'carol.davis@company.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    department: 'Marketing',
    role: 'Marketing Manager',
    status: 'inactive',
    joinedDate: '2020-03-10'
  },
  {
    id: 4,
    name: 'David Wilson',
    email: 'david.wilson@company.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    department: 'Engineering',
    role: 'DevOps Engineer',
    status: 'active',
    joinedDate: '2023-05-08'
  },
  {
    id: 5,
    name: 'Emma Brown',
    email: 'emma.brown@company.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    department: 'Product',
    role: 'Product Manager',
    status: 'active',
    joinedDate: '2022-09-12'
  }
]

// Product records data
const productRecords = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    sku: 'MBP-16-001',
    price: 2499,
    stock: 15,
    category: 'Laptops',
    description: 'Powerful laptop for professionals with M2 Pro chip',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop'
  },
  {
    id: 2,
    name: 'iPhone 15 Pro',
    sku: 'IP15P-001',
    price: 999,
    stock: 32,
    category: 'Phones',
    description: 'Latest iPhone with titanium design and A17 Pro chip',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200&h=200&fit=crop'
  },
  {
    id: 3,
    name: 'iPad Air',
    sku: 'IPA-001',
    price: 599,
    stock: 8,
    category: 'Tablets',
    description: 'Versatile tablet perfect for work and creativity',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&h=200&fit=crop'
  },
  {
    id: 4,
    name: 'AirPods Pro 2',
    sku: 'APP2-001',
    price: 249,
    stock: 45,
    category: 'Audio',
    description: 'Premium wireless earbuds with active noise cancellation',
    image: 'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=200&h=200&fit=crop'
  }
]

// Countries data
const countries = [
  {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸'
  },
  {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦'
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧'
  },
  {
    code: 'FR',
    name: 'France',
    flag: '🇫🇷'
  },
  {
    code: 'DE',
    name: 'Germany',
    flag: '🇩🇪'
  }
]

// Grouped permissions
const groupedPermissions = [
  { header: 'User Management' },
  {
    id: 1,
    name: 'Create Users',
    description: 'Add new users to the system',
    level: 'admin'
  },
  {
    id: 2,
    name: 'Edit Users',
    description: 'Modify existing user information',
    level: 'admin'
  },
  {
    id: 3,
    name: 'View Users',
    description: 'View user profiles and information',
    level: 'user'
  },
  { header: 'Content Management' },
  {
    id: 4,
    name: 'Create Posts',
    description: 'Create new blog posts or articles',
    level: 'editor'
  },
  {
    id: 5,
    name: 'Publish Content',
    description: 'Publish content to the website',
    level: 'admin'
  },
  { header: 'System Settings' },
  {
    id: 6,
    name: 'Configure System',
    description: 'Access system configuration settings',
    level: 'admin'
  }
]

// Form data and validation
const formData = ref({
  assignee: null,
  priority: null
})

const formErrors = ref({
  assignee: '',
  priority: ''
})

// Data  
const skills = [
  'JavaScript', 'TypeScript', 'Vue.js', 'React', 'Angular', 'Node.js', 'Python', 'Java'
]

const frameworks = [
  'Vue.js', 'React', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js'
]

const availableTags = [
  'frontend', 'backend', 'fullstack', 'mobile', 'web', 'api'
]

const brandColors = [
  '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'
]

const selectOptions = [
  { label: 'Option 1', value: 'option1' },
  { label: 'Option 2', value: 'option2' },
  { label: 'Option 3', value: 'option3' },
  { label: 'Option 4', value: 'option4' }
]

// Structured options for Autocomplete and Combobox
const skillsOptions = skills.map(skill => ({ 
  label: skill, 
  value: skill.toLowerCase().replace(/\./g, '').replace(/\s+/g, '-') 
}))

const frameworksOptions = frameworks.map(framework => ({ 
  label: framework, 
  value: framework.toLowerCase().replace(/\./g, '').replace(/\s+/g, '-') 
}))

const availableTagsOptions = availableTags.map(tag => ({ 
  label: tag, 
  value: tag 
}))

// Dropdown data
const dropdownItems = [
  { label: 'Profile', value: 'profile', click: () => console.log('Profile') },
  { label: 'Settings', value: 'settings', click: () => console.log('Settings') },
  { label: 'Logout', value: 'logout', click: () => console.log('Logout') }
]

const userMenuItems = [
  { label: 'View Profile', value: 'view-profile' },
  { label: 'Account Settings', value: 'settings' },
  { type: 'divider' },
  { label: 'Sign Out', value: 'logout', color: 'error' }
]

const actionItems = [
  { label: 'Edit', value: 'edit', icon: 'edit' },
  { label: 'Copy', value: 'copy', icon: 'copy' },
  { label: 'Delete', value: 'delete', icon: 'trash', color: 'error' }
]

// Tab data
const basicTabs = [
  { label: 'Overview', value: 'overview' },
  { label: 'Details', value: 'details' },
  { label: 'Settings', value: 'settings' }
]

const tabsWithIcons = [
  { label: 'Dashboard', value: 'dashboard', icon: 'dashboard' },
  { label: 'Users', value: 'users', icon: 'users' },
  { label: 'Reports', value: 'reports', icon: 'chart' }
]

// Accordion data
const accordionItems = [
  {
    title: 'Getting Started',
    content: 'Learn the basics of using our component library with Vue 3 and TypeScript.'
  },
  {
    title: 'Advanced Usage',
    content: 'Explore advanced patterns and customization options for complex applications.'
  },
  {
    title: 'Theming',
    content: 'Customize colors, typography, and spacing to match your brand guidelines.'
  }
]

const faqItems = [
  {
    title: 'What is Vue UI Components?',
    content: 'A comprehensive library of reusable UI components built with Vue 3, TypeScript, and Tailwind CSS.'
  },
  {
    title: 'How do I install the library?',
    content: 'You can install it via npm: npm install @your-org/vue-ui-components'
  },
  {
    title: 'Is it compatible with Vue 2?',
    content: 'No, this library is built specifically for Vue 3 and uses the Composition API.'
  }
]

// Breadcrumb data
const breadcrumbItems = [
  { label: 'Home', to: '/' },
  { label: 'Components', to: '/components' },
  { label: 'Breadcrumb' }
]

const complexBreadcrumbs = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Projects', to: '/projects' },
  { label: 'Project Alpha', to: '/projects/alpha' },
  { label: 'Settings' }
]

const breadcrumbWithIcons = [
  { label: 'Home', to: '/', icon: 'home' },
  { label: 'Library', to: '/library', icon: 'book' },
  { label: 'Components', icon: 'component' }
]

// Advanced autocomplete data
const frameworksDetailed = [
  { id: 'vue', name: 'Vue.js', description: 'Progressive JavaScript framework' },
  { id: 'react', name: 'React', description: 'Component-based UI library' },
  { id: 'angular', name: 'Angular', description: 'Full-featured framework' },
  { id: 'svelte', name: 'Svelte', description: 'Compile-time framework' },
  { id: 'nextjs', name: 'Next.js', description: 'React framework for production' },
  { id: 'nuxtjs', name: 'Nuxt.js', description: 'Vue.js framework' }
]

const tags = [
  'javascript', 'typescript', 'vue', 'react', 'angular', 'node', 'express', 'mongodb', 'postgresql', 'redis'
]

const products = [
  { id: 1, name: 'Laptop Pro', category: 'Electronics', sku: 'LP-001' },
  { id: 2, name: 'Wireless Mouse', category: 'Accessories', sku: 'WM-002' },
  { id: 3, name: 'Mechanical Keyboard', category: 'Accessories', sku: 'MK-003' },
  { id: 4, name: 'Monitor 4K', category: 'Electronics', sku: 'M4K-004' },
  { id: 5, name: 'USB-C Hub', category: 'Accessories', sku: 'UCH-005' }
]

const categories = ['Electronics', 'Clothing', 'Books', 'Sports', 'Home & Garden']

const priorities = [
  { label: 'Critical', value: 'critical' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' }
]

const projectMembers = [
  {
    id: 1,
    name: 'Alice Johnson',
    role: 'Frontend Developer',
    department: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b900?w=100',
    status: 'active'
  },
  {
    id: 2,
    name: 'Bob Smith',
    role: 'Backend Developer',
    department: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    status: 'active'
  },
  {
    id: 3,
    name: 'Carol Williams',
    role: 'UI/UX Designer',
    department: 'Design',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    status: 'away'
  }
]

const customTags = [
  { id: 1, label: 'Frontend', color: '#3b82f6' },
  { id: 2, label: 'Backend', color: '#10b981' },
  { id: 3, label: 'Design', color: '#f59e0b' },
  { id: 4, label: 'DevOps', color: '#ef4444' },
  { id: 5, label: 'Testing', color: '#8b5cf6' }
]

// Code examples
const buttonCode = `<template>
  <!-- Colors -->
  <UButton color="primary">Primary</UButton>
  <UButton color="success">Success</UButton>
  
  <!-- Variants -->
  <UButton variant="solid">Solid</UButton>
  <UButton variant="outline">Outline</UButton>
  
  <!-- States -->
  <UButton loading>Loading</UButton>
  <UButton disabled>Disabled</UButton>
</template>`

const inputCode = `<template>
  <UInput label="Basic Input" placeholder="Enter text" />
  <UInput label="Email" type="email" placeholder="Enter email" />
  <UInput label="With Error" error="This field is required" />
  <UInput label="Clearable" clearable />
</template>`

const autocompleteCode = `<template>
  <UAutocomplete
    v-model="selectedCountry"
    :options="countries"
    label="Country"
    placeholder="Search countries..."
    searchable
  />
  
  <UAutocomplete
    v-model="selectedSkills"
    :options="skills"
    multiple
    searchable
  />
</template>`

const comboboxCode = `<template>
  <UCombobox
    v-model="framework"
    :options="frameworks"
    label="Framework"
    creatable
  />
  
  <UCombobox
    v-model="tags"
    :options="availableTags"
    multiple
    creatable
  />
</template>`

const ratingCode = `<template>
  <URating v-model="rating" label="Rate Product" show-value />
  <URating v-model="rating" show-text color="success" />
  <URating :max-rating="10" show-value color="primary" />
  <URating readonly show-value />
</template>`

const colorPickerCode = `<template>
  <UColorPicker v-model="color" label="Choose Color" />
  <UColorPicker v-model="color" show-alpha format="rgb" />
  <UColorPicker :preset-colors="colors" :show-palette="false" />
</template>`

const modalCode = `<template>
  <UButton @click="showModal = true">Open Modal</UButton>
  
  <UModal v-model="showModal" title="Modal Title">
    <p>Modal content goes here.</p>
  </UModal>
</template>`

const tooltipCode = `<template>
  <UTooltip text="Tooltip content" placement="top">
    <UButton>Hover me</UButton>
  </UTooltip>
  
  <UTooltip text="Colored tooltip" color="primary">
    <UButton>Colored</UButton>
  </UTooltip>
</template>`

const dropdownCode = `<template>
  <UDropdown :items="menuItems">
    <UButton>Open Menu</UButton>
  </UDropdown>
<\/template>

<script setup>
const menuItems = [
  { label: 'Profile', value: 'profile' },
  { label: 'Settings', value: 'settings' },
  { type: 'divider' },
  { label: 'Logout', value: 'logout' }
]
<\/script>`

const tabsCode = `<template>
  <UTabs v-model="activeTab" :tabs="tabs" />
  
  <UTabs 
    v-model="activeTab" 
    :tabs="tabs" 
    variant="pills" 
  />
  
  <UTabs 
    v-model="activeTab" 
    :tabs="tabs" 
    vertical 
  />
<\/template>

<script setup>
const activeTab = ref(0)
const tabs = [
  { label: 'Tab 1', value: 'tab1' },
  { label: 'Tab 2', value: 'tab2' },
  { label: 'Tab 3', value: 'tab3' }
]
<\/script>`

const accordionCode = `<template>
  <UAccordion :items="items" />
  
  <UAccordion :items="items" multiple />
<\/template>

<script setup>
const items = [
  {
    title: 'Section 1',
    content: 'Content for section 1'
  },
  {
    title: 'Section 2', 
    content: 'Content for section 2'
  }
]
<\/script>`

const cardCode = `<template>
  <!-- Basic Card -->
  <UCard>
    <h3>Card Title</h3>
    <p>Card content goes here.</p>
  </UCard>
  
  <!-- With Header -->
  <UCard>
    <template #header>
      <h3>Header Title</h3>
    </template>
    <p>Card body content.</p>
  </UCard>
  
  <!-- With Footer -->
  <UCard>
    <p>Card content.</p>
    <template #footer>
      <UButton>Action</UButton>
    </template>
  </UCard>
<\/template>`

const dividerCode = `<template>
  <!-- Horizontal -->
  <div>Content</div>
  <UDivider />
  <div>More content</div>
  
  <!-- With Label -->
  <UDivider label="OR" />
  
  <!-- Vertical -->
  <div class="flex items-center">
    <span>Left</span>
    <UDivider vertical />
    <span>Right</span>
  </div>
<\/template>`

const breadcrumbCode = `<template>
  <UBreadcrumb :items="breadcrumbs" />
  
  <UBreadcrumb 
    :items="breadcrumbs" 
    separator="/" 
  />
<\/template>

<script setup>
const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Components', to: '/components' },
  { label: 'Breadcrumb' }
]
<\/script>`

const paginationCode = `<template>
  <UPagination v-model="page" :total="100" />
  
  <UPagination 
    v-model="page" 
    :total="250" 
    :per-page="25"
    show-edges
    show-first-last
  />
  
  <UPagination 
    v-model="page" 
    :total="50" 
    simple
  />
<\/template>

<script setup>
const page = ref(1)
<\/script>`

const alertCode = `<template>
  <UAlert color="primary" title="Info">
    Information message
  </UAlert>
  
  <UAlert color="success" title="Success!" closable>
    Success message
  </UAlert>
  
  <UAlert color="warning" title="Warning">
    Warning message
  </UAlert>
  
  <UAlert color="error" title="Error" closable>
    Error message
  </UAlert>
<\/template>`

const badgeCode = `<template>
  <!-- Colors -->
  <UBadge color="primary">Primary</UBadge>
  <UBadge color="success">Success</UBadge>
  
  <!-- Variants -->
  <UBadge variant="solid">Solid</UBadge>
  <UBadge variant="outline">Outline</UBadge>
  <UBadge variant="soft">Soft</UBadge>
  
  <!-- Sizes -->
  <UBadge size="xs">XS</UBadge>
  <UBadge size="sm">SM</UBadge>
  <UBadge size="md">MD</UBadge>
<\/template>`

const chipCode = `<template>
  <UChip>Basic Chip</UChip>
  
  <UChip closable @close="handleClose">
    Closable Chip
  </UChip>
  
  <UChip color="success" variant="filled">
    Colored Chip
  </UChip>
<\/template>

<script setup>
const handleClose = () => {
  console.log('Chip closed')
}
<\/script>`

const avatarCode = `<template>
  <!-- Image -->
  <UAvatar src="/avatar.jpg" />
  
  <!-- Initials -->
  <UAvatar alt="John Doe" />
  <UAvatar>JD</UAvatar>
  
  <!-- Icon -->
  <UAvatar icon="user" />
  
  <!-- Sizes -->
  <UAvatar size="xs" alt="XS" />
  <UAvatar size="sm" alt="SM" />
  <UAvatar size="md" alt="MD" />
  <UAvatar size="lg" alt="LG" />
<\/template>`

const progressCode = `<template>
  <UProgress :value="progress" />
  
  <UProgress 
    :value="75" 
    color="success" 
    show-value 
  />
  
  <UProgress 
    :value="50" 
    size="sm" 
  />
<\/template>

<script setup>
const progress = ref(65)
<\/script>`

const spinnerCode = `<template>
  <USpinner />
  
  <USpinner color="primary" />
  <USpinner color="success" />
  
  <USpinner size="xs" />
  <USpinner size="sm" />
  <USpinner size="md" />
  <USpinner size="lg" />
<\/template>`

const additionalFormsCode = `<template>
  <!-- Textarea -->
  <UTextarea 
    v-model="description" 
    label="Description" 
    placeholder="Enter description..." 
    :rows="3" 
  />
  
  <!-- Select -->
  <USelect 
    v-model="selected" 
    :options="options" 
    label="Choose Option"
    placeholder="Select an option"
  />
  
  <!-- Checkbox -->
  <UCheckbox 
    v-model="accepted" 
    label="Accept terms" 
  />
  
  <!-- Radio -->
  <URadio 
    v-model="choice" 
    value="option1" 
    label="Option 1" 
  />
  
  <!-- Switch -->
  <USwitch 
    v-model="enabled" 
    label="Enable feature" 
  />
  
  <!-- Slider -->
  <USlider 
    v-model="volume" 
    label="Volume" 
    :min="0" 
    :max="100" 
    show-value 
  />
  
  <!-- File Input -->
  <UFileInput 
    v-model="files" 
    label="Upload Files" 
    multiple 
    accept="image/*"
  />
<\/template>`

// VList code examples
const basicListCode = `<template>
  <UList title="Recent Users">
    <UListItem 
      title="John Doe"
      subtitle="Software Developer"
      avatar="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100"
      value="Online"
    />
    <UListItem 
      title="Jane Smith"
      subtitle="Product Manager"
      avatar="https://images.unsplash.com/photo-1494790108755-2616b612b900?w=100"
      chip="New"
      chipColor="success"
    />
    <UListItem 
      title="Mike Johnson"
      subtitle="UX Designer"
      avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
      value="Away"
    />
  </UList>
<\/template>`

const interactiveListCode = `<template>
  <UList title="Navigation">
    <UListItem 
      title="Dashboard"
      subtitle="Overview and analytics"
      :icon="DashboardIcon"
      :trailing-icon="ChevronRightIcon"
      @click="handleNavClick('dashboard')"
    />
    <UListItem 
      title="Projects"
      subtitle="Manage your projects"
      :icon="FolderIcon"
      :trailing-icon="ChevronRightIcon"
      chip="3"
      @click="handleNavClick('projects')"
    />
    <UListItem 
      title="Settings"
      subtitle="Account preferences"
      :icon="SettingsIcon"
      :trailing-icon="ChevronRightIcon"
      @click="handleNavClick('settings')"
    />
  </UList>
<\/template>

<script setup>
function handleNavClick(section) {
  console.log('Navigate to:', section)
}
<\/script>`

const groupedListCode = `<template>
  <div>
    <UListGroup 
      title="Development Team"
      subtitle="Frontend & Backend developers"
      badge="5"
      collapsible
      :expanded="true"
    >
      <UListItem 
        title="Sarah Wilson"
        subtitle="Frontend Lead"
        avatar="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100"
        value="React"
      />
      <UListItem 
        title="David Chen"
        subtitle="Backend Developer"
        avatar="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
        value="Node.js"
      />
    </UListGroup>

    <UListGroup 
      title="Design Team"
      subtitle="UI/UX designers"
      badge="2"
      collapsible
      :expanded="false"
    >
      <UListItem 
        title="Alex Thompson"
        subtitle="UI Designer"
        avatar="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100"
        value="Figma"
      />
    </UListGroup>
  </div>
<\/template>`

const denseListCode = `<template>
  <UList title="Recent Files" dense>
    <UListItem 
      title="presentation.pdf"
      subtitle="Modified 2 hours ago"
      :icon="DocumentIcon"
      value="2.4 MB"
      dense
    />
    <UListItem 
      title="design-system.fig"
      subtitle="Modified yesterday"
      :icon="DesignIcon"
      value="15.6 MB"
      dense
    />
    <UListItem 
      title="project-notes.md"
      subtitle="Modified 3 days ago"
      :icon="DocumentIcon"
      value="1.2 KB"
      dense
    />
  </UList>
<\/template>`

// Expansion Panel code examples
const basicExpansionCode = `<template>
  <UExpansionPanels v-model="selectedPanel">
    <UExpansionPanel title="Panel 1" subtitle="This is the first panel">
      <p>This is the content of the first panel. It contains some basic information and can include any type of content you need.</p>
    </UExpansionPanel>
    
    <UExpansionPanel title="Panel 2" subtitle="This is the second panel">
      <div class="space-y-4">
        <p>The second panel contains more complex content.</p>
        <ul class="list-disc list-inside space-y-1">
          <li>Item 1</li>
          <li>Item 2</li>
          <li>Item 3</li>
        </ul>
      </div>
    </UExpansionPanel>
    
    <UExpansionPanel title="Panel 3" subtitle="This is the third panel">
      <p>The third panel shows how multiple panels work together.</p>
    </UExpansionPanel>
  </UExpansionPanels>
<\/template>

<script setup>
const selectedPanel = ref(0)
<\/script>`

const multipleExpansionCode = `<template>
  <UExpansionPanels v-model="selectedPanels" multiple>
    <UExpansionPanel title="Features" subtitle="Product features overview">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 class="font-semibold mb-2">Core Features</h4>
          <ul class="space-y-1 text-sm">
            <li>✓ Vue 3 + TypeScript</li>
            <li>✓ Tailwind CSS</li>
            <li>✓ Fully accessible</li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-2">Advanced</h4>
          <ul class="space-y-1 text-sm">
            <li>✓ Smooth animations</li>
            <li>✓ Keyboard navigation</li>
            <li>✓ Multiple variants</li>
          </ul>
        </div>
      </div>
    </UExpansionPanel>
    
    <UExpansionPanel title="Pricing" subtitle="Flexible pricing options">
      <!-- Pricing content here -->
    </UExpansionPanel>
  </UExpansionPanels>
<\/template>

<script setup>
const selectedPanels = ref([0])
<\/script>`

const styledExpansionCode = `<template>
  <div class="space-y-6">
    <!-- Inset Variant -->
    <UExpansionPanels variant="inset" v-model="insetModel">
      <UExpansionPanel 
        title="User Settings" 
        subtitle="Manage your account preferences"
        :icon="UserIcon"
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <UInput placeholder="Enter your name" size="sm" />
          <UInput placeholder="Enter your email" size="sm" />
        </div>
      </UExpansionPanel>
    </UExpansionPanels>

    <!-- Popout Variant -->
    <UExpansionPanels variant="popout" v-model="popoutModel">
      <UExpansionPanel 
        title="Project Overview" 
        subtitle="Current project status"
        :icon="FolderIcon"
      >
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div class="text-2xl font-bold text-success-600">24</div>
            <div class="text-sm text-gray-600">Completed</div>
          </div>
          <!-- More stats... -->
        </div>
      </UExpansionPanel>
    </UExpansionPanels>
  </div>
<\/template>

<script setup>
const insetModel = ref(-1)
const popoutModel = ref(-1)
<\/script>`

const advancedExpansionCode = `<template>
  <div class="space-y-6">
    <!-- Mandatory Mode -->
    <UExpansionPanels v-model="mandatoryModel" mandatory>
      <UExpansionPanel title="Always Open" subtitle="At least one panel must remain open">
        <p>This panel group uses mandatory mode - at least one panel must always remain open.</p>
      </UExpansionPanel>
      
      <UExpansionPanel title="Second Panel" subtitle="You can switch between panels">
        <p>Opening this panel will close the other since mandatory ensures only one is open.</p>
      </UExpansionPanel>
    </UExpansionPanels>

    <!-- Custom Header Slots -->
    <UExpansionPanels v-model="customModel">
      <UExpansionPanel>
        <template #header="{ open, toggle }">
          <div class="flex items-center justify-between w-full p-4" @click="toggle">
            <div class="flex items-center space-x-3">
              <UAvatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" size="sm" />
              <div>
                <div class="font-semibold">John Doe</div>
                <div class="text-sm text-gray-500">Software Engineer</div>
              </div>
            </div>
            <div class="flex items-center space-x-2">
              <UBadge color="success">Active</UBadge>
              <ChevronDownIcon 
                class="w-5 h-5 text-gray-400 transition-transform duration-300"
                :class="{ 'rotate-180': open }"
              />
            </div>
          </div>
        </template>
        
        <template #content>
          <div class="px-4 py-4 border-t border-gray-100">
            <!-- Custom content -->
          </div>
        </template>
      </UExpansionPanel>
    </UExpansionPanels>
  </div>
<\/template>

<script setup>
const mandatoryModel = ref(0)
const customModel = ref(-1)
<\/script>`

// Advanced Autocomplete/Combobox code examples
const basicAutocompleteCode = `<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <!-- Single Selection -->
    <UAutocomplete
      v-model="selectedCountry"
      :options="countries"
      label="Country"
      placeholder="Search countries..."
      clearable
    />

    <!-- With Icons and Description -->
    <UAutocomplete
      v-model="selectedFramework"
      :options="frameworks"
      label="Framework"
      placeholder="Choose a framework..."
      option-label="name"
      option-value="id"
      option-description="description"
      :prepend-icon="CodeIcon"
      clearable
    />
  </div>
<\/template>

<script setup>
const selectedCountry = ref('')
const selectedFramework = ref('')

const countries = ['United States', 'Canada', 'United Kingdom', 'Germany']
const frameworks = [
  { id: 'vue', name: 'Vue.js', description: 'Progressive JavaScript framework' },
  { id: 'react', name: 'React', description: 'Component-based UI library' }
]
<\/script>`

const chipsAutocompleteCode = `<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <!-- Multiple with Chips -->
    <UAutocomplete
      v-model="selectedSkills"
      :options="skills"
      label="Skills"
      placeholder="Add your skills..."
      multiple
      chips
      closable-chips
      clearable
    />

    <!-- Limited Chips Display -->
    <UAutocomplete
      v-model="selectedTags"
      :options="tags"
      label="Tags"
      placeholder="Add tags..."
      multiple
      chips
      small-chips
      closable-chips
      :max-chips="3"
      clearable
    />
  </div>
<\/template>

<script setup>
const selectedSkills = ref([])
const selectedTags = ref(['vue'])

const skills = ['JavaScript', 'TypeScript', 'Vue.js', 'React', 'Node.js']
const tags = ['frontend', 'backend', 'fullstack', 'mobile', 'web']
<\/script>`

const asyncAutocompleteCode = `<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <!-- Async User Search -->
    <UAutocomplete
      v-model="selectedUser"
      :options="searchResults"
      label="Search Users"
      placeholder="Type to search users..."
      :loading="isSearching"
      loading-text="Searching users..."
      option-label="name"
      option-value="id"
      option-description="email"
      :prepend-icon="UserIcon"
      :debounce="500"
      :min-chars="1"
      :filter-function="(option) => true"
      clearable
      @search="handleUserSearch"
    />

    <!-- Custom Filter Function -->
    <UAutocomplete
      v-model="selectedProduct"
      :options="products"
      label="Products"
      placeholder="Search by name, category, or SKU..."
      option-label="name"
      option-value="id"
      option-description="category"
      :filter-function="customProductFilter"
      clearable
    />
  </div>
<\/template>

<script setup>
const selectedUser = ref(null)
const selectedProduct = ref(null)
const productSearchResults = ref([])
const isSearching = ref(false)

const products = [
  { id: 1, name: 'Laptop Pro', category: 'Electronics', sku: 'LP-001' },
  { id: 2, name: 'Wireless Mouse', category: 'Accessories', sku: 'WM-002' }
]

function handleUserSearch(query) {
  if (query.length < 2) return
  
  isSearching.value = true
  
  // Simulate API call
  setTimeout(() => {
    const mockUsers = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ]
    
    productSearchResults.value = mockUsers.filter(user => 
      user.name.toLowerCase().includes(query.toLowerCase())
    )
    
    isSearching.value = false
  }, 800)
}

function customProductFilter(option, query) {
  const searchTerm = query.toLowerCase()
  return option.name.toLowerCase().includes(searchTerm) ||
         option.category.toLowerCase().includes(searchTerm) ||
         option.sku.toLowerCase().includes(searchTerm)
}
<\/script>`

const detailedComboboxCode = `<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <!-- Basic Combobox -->
    <UCombobox
      v-model="selectedCategory"
      :options="categories"
      label="Category"
      placeholder="Select or create category..."
      creatable
      create-text="Create category:"
      clearable
    />

    <!-- Multiple with Custom Creation -->
    <UCombobox
      v-model="selectedTeamMembers"
      :options="teamMembers"
      label="Team Members"
      placeholder="Add team members..."
      option-label="name"
      option-value="id"
      option-description="role"
      multiple
      creatable
      :create-function="createTeamMember"
      return-object
      clearable
    />
  </div>
<\/template>

<script setup>
const selectedCategory = ref('')
const selectedTeamMembers = ref([])

const categories = ['Electronics', 'Clothing', 'Books', 'Sports']
const teamMembers = [
  { id: 1, name: 'John Doe', role: 'Developer' },
  { id: 2, name: 'Jane Smith', role: 'Designer' }
]

function createTeamMember(name) {
  return {
    id: Date.now(),
    name: name,
    role: 'New Member'
  }
}
<\/script>`

const advancedAutocompleteCode = `<template>
  <div class="space-y-6">
    <!-- Form Integration with Validation -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <UAutocomplete
        v-model="formData.assignee"
        :options="teamMembers"
        label="Assignee"
        placeholder="Select assignee..."
        option-label="name"
        option-value="id"
        required
        :error="formErrors.assignee"
        helper-text="Required field"
      />
      
      <UAutocomplete
        v-model="formData.priority"
        :options="priorities"
        label="Priority"
        placeholder="Set priority..."
        option-label="label"
        option-value="value"
        :error="formErrors.priority"
      />
    </div>

    <!-- Custom Option Templates -->
    <UAutocomplete
      v-model="selectedMember"
      :options="projectMembers"
      label="Project Member"
      placeholder="Search team members..."
      option-label="name"
      option-value="id"
      clearable
    >
      <template #option="{ option, selected }">
        <div class="flex items-center space-x-3 w-full">
          <UAvatar :src="option.avatar" :alt="option.name" size="sm" />
          <div class="flex-1">
            <div class="font-medium text-gray-900">{{ option.name }}</div>
            <div class="text-sm text-gray-500">{{ option.role }} • {{ option.department }}</div>
          </div>
          <UBadge :color="option.status === 'active' ? 'success' : 'secondary'" size="sm">
            {{ option.status }}
          </UBadge>
        </div>
      </template>
    </UAutocomplete>

    <!-- Custom Chip Templates -->
    <UAutocomplete
      v-model="selectedCustomTags"
      :options="customTags"
      label="Custom Tags"
      placeholder="Add tags with custom styling..."
      option-label="label"
      option-value="id"
      multiple
      chips
      closable-chips
      clearable
    >
      <template #chip="{ option }">
        <div class="flex items-center space-x-1">
          <div class="w-2 h-2 rounded-full" :style="{ backgroundColor: option.color }"></div>
          <span>{{ option.label }}</span>
        </div>
      </template>
    </UAutocomplete>
  </div>
<\/template>`

// User records code example
const userRecordsCode = `<template>
  <div class="space-y-6">
    <!-- Single User Selection -->
    <UAutocomplete
      v-model="selectedUserRecord"
      :options="userRecords"
      label="Select User"
      placeholder="Search by name, email, or department..."
      option-label="name"
      return-object
      :filter-function="filterUserRecords"
      :min-chars="0"
      clearable
    >
      <template #option="{ option }">
        <div class="flex items-center space-x-3 py-1">
          <UAvatar :src="option.avatar" :alt="option.name" size="sm" />
          <div class="flex-1">
            <div class="font-medium">{{ option.name }}</div>
            <div class="text-xs text-gray-500">{{ option.email }}</div>
            <div class="text-xs text-gray-400">{{ option.department }} • {{ option.role }}</div>
          </div>
          <UBadge :color="option.status === 'active' ? 'success' : 'gray'" size="xs">
            {{ option.status }}
          </UBadge>
        </div>
      </template>
      
      <template #selection="{ option }">
        <div class="flex items-center space-x-2">
          <UAvatar :src="option.avatar" :alt="option.name" size="xs" />
          <span>{{ option.name }}</span>
          <span class="text-gray-400 text-sm">({{ option.role }})</span>
        </div>
      </template>
    </UAutocomplete>

    <!-- Multiple User Selection with Chips -->
    <UAutocomplete
      v-model="selectedTeamRecords"
      :options="userRecords"
      label="Team Members"
      placeholder="Add team members..."
      option-label="name"
      multiple
      chips
      closable-chips
      return-object
      :filter-function="filterUserRecords"
      :min-chars="0"
      clearable
    >
      <template #chip="{ option }">
        <div class="flex items-center space-x-1">
          <UAvatar :src="option.avatar" :alt="option.name" size="xs" />
          <span>{{ option.name }}</span>
        </div>
      </template>
    </UAutocomplete>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedUserRecord = ref(null)
const selectedTeamRecords = ref([])

const userRecords = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice.johnson@company.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c078?w=150&h=150&fit=crop&crop=face',
    department: 'Engineering',
    role: 'Senior Developer',
    status: 'active',
    joinedDate: '2022-01-15'
  }
  // ... more users
]

function filterUserRecords(option, query) {
  const searchTerm = query.toLowerCase()
  return option.name.toLowerCase().includes(searchTerm) ||
         option.email.toLowerCase().includes(searchTerm) ||
         option.department.toLowerCase().includes(searchTerm) ||
         option.role.toLowerCase().includes(searchTerm)
}
<\/script>`

// Product records code example
const productRecordsCode = `<template>
  <UAutocomplete
    v-model="selectedProductRecord"
    :options="productRecords"
    label="Select Product"
    placeholder="Search by name, SKU, or category..."
    option-label="name"
    return-object
    :filter-function="filterProductRecords"
    :min-chars="0"
    clearable
  >
    <template #option="{ option }">
      <div class="flex items-start space-x-3 py-2">
        <img :src="option.image" :alt="option.name" class="w-12 h-12 rounded object-cover" />
        <div class="flex-1">
          <div class="font-medium">{{ option.name }}</div>
          <div class="text-xs text-gray-500">SKU: {{ option.sku }}</div>
          <div class="flex items-center space-x-2 mt-1">
            <span class="text-sm font-semibold text-green-600">\${{ option.price }}</span>
            <UBadge :color="getStockColor(option.stock)" size="xs">
              {{ option.stock }} in stock
            </UBadge>
          </div>
        </div>
        <div class="text-xs text-gray-400">{{ option.category }}</div>
      </div>
    </template>
    
    <template #selection="{ option }">
      <div class="flex items-center space-x-2">
        <img :src="option.image" :alt="option.name" class="w-6 h-6 rounded object-cover" />
        <span>{{ option.name }}</span>
        <span class="text-gray-400 text-sm">\${{ option.price }}</span>
      </div>
    </template>
  </UAutocomplete>
</template>

<script setup>
const selectedProductRecord = ref(null)

const productRecords = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    sku: 'MBP-16-001',
    price: 2499,
    stock: 15,
    category: 'Laptops',
    description: 'Powerful laptop for professionals with M2 Pro chip',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop'
  }
  // ... more products
]

function filterProductRecords(option, query) {
  const searchTerm = query.toLowerCase()
  return option.name.toLowerCase().includes(searchTerm) ||
         option.sku.toLowerCase().includes(searchTerm) ||
         option.category.toLowerCase().includes(searchTerm)
}

function getStockColor(stock) {
  if (stock > 20) return 'success'
  if (stock > 5) return 'warning'
  return 'danger'
}
<\/script>`

// API integration code example
const apiIntegrationCode = `<template>
  <div class="space-y-6">
    <!-- GitHub Repository Search -->
    <UAutocomplete
      v-model="selectedRepository"
      :options="repositoryResults"
      label="Search GitHub Repositories"
      placeholder="Type to search repositories..."
      option-label="full_name"
      return-object
      :loading="isLoadingRepos"
      loading-text="Searching repositories..."
      no-data-text="No repositories found"
      :search-input.sync="repoSearchQuery"
      @update:search-input="searchRepositories"
      clearable
    >
      <template #option="{ option }">
        <div class="py-2">
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="font-medium">{{ option.full_name }}</div>
              <div class="text-xs text-gray-600 mt-1">{{ option.description || 'No description' }}</div>
              <div class="flex items-center space-x-3 mt-2 text-xs text-gray-500">
                <span>⭐ {{ option.stargazers_count }}</span>
                <span>🍴 {{ option.forks_count }}</span>
                <span>{{ option.language || 'Unknown' }}</span>
              </div>
            </div>
          </div>
        </div>
      </template>
    </UAutocomplete>

    <!-- Country/City Cascading Selection -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <UAutocomplete
        v-model="selectedCountry"
        :options="countries"
        label="Country"
        placeholder="Select country..."
        option-label="name"
        return-object
        @update:modelValue="onCountryChange"
        clearable
      >
        <template #option="{ option }">
          <div class="flex items-center space-x-2">
            <span class="text-2xl">{{ option.flag }}</span>
            <div>
              <div class="font-medium">{{ option.name }}</div>
              <div class="text-xs text-gray-500">{{ option.code }}</div>
            </div>
          </div>
        </template>
      </UAutocomplete>
      
      <UAutocomplete
        v-model="selectedCity"
        :options="cities"
        label="City"
        placeholder="Select city..."
        option-label="name"
        return-object
        :disabled="!selectedCountry"
        :loading="isLoadingCities"
        clearable
      >
        <template #option="{ option }">
          <div>
            <div class="font-medium">{{ option.name }}</div>
            <div class="text-xs text-gray-500">Population: {{ option.population?.toLocaleString() }}</div>
          </div>
        </template>
      </UAutocomplete>
    </div>
  </div>
</template>

<script setup>
const selectedRepository = ref(null)
const selectedCountry = ref(null)
const selectedCity = ref(null)
const repoSearchQuery = ref('')
const repositoryResults = ref([])
const isLoadingRepos = ref(false)
const isLoadingCities = ref(false)
const cities = ref([])

const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' }
]

// Async search function
function searchRepositories(query) {
  if (!query || query.length < 3) {
    repositoryResults.value = []
    return
  }
  
  isLoadingRepos.value = true
  
  // Simulated API call
  setTimeout(() => {
    // Mock API response
    repositoryResults.value = mockRepos.filter(repo =>
      repo.full_name.toLowerCase().includes(query.toLowerCase())
    )
    isLoadingRepos.value = false
  }, 800)
}

// Cascading selection handler
function onCountryChange(country) {
  selectedCity.value = null
  if (!country) return
  
  isLoadingCities.value = true
  loadCitiesForCountry(country.code)
}
<\/script>`

// Grouped records code example
const groupedRecordsCode = `<template>
  <UAutocomplete
    v-model="selectedPermission"
    :options="groupedPermissions"
    label="Select Permission"
    placeholder="Search permissions..."
    option-label="name"
    return-object
    clearable
  >
    <template #option="{ option }">
      <div v-if="option.header" class="font-semibold text-xs text-gray-500 uppercase tracking-wider px-2 py-1">
        {{ option.header }}
      </div>
      <div v-else class="py-2 px-2">
        <div class="flex items-center justify-between">
          <div>
            <div class="font-medium">{{ option.name }}</div>
            <div class="text-xs text-gray-500">{{ option.description }}</div>
          </div>
          <UBadge :color="getPermissionColor(option.level)" size="xs">
            {{ option.level }}
          </UBadge>
        </div>
      </div>
    </template>
  </UAutocomplete>
</template>

<script setup>
const selectedPermission = ref(null)

const groupedPermissions = [
  { header: 'User Management' },
  {
    id: 1,
    name: 'Create Users',
    description: 'Add new users to the system',
    level: 'admin'
  },
  {
    id: 2,
    name: 'View Users',
    description: 'View user profiles and information',
    level: 'user'
  },
  { header: 'Content Management' },
  {
    id: 3,
    name: 'Create Posts',
    description: 'Create new blog posts or articles',
    level: 'editor'
  }
]

function getPermissionColor(level) {
  switch (level) {
    case 'admin': return 'danger'
    case 'editor': return 'warning'
    case 'user': return 'gray'
    default: return 'gray'
  }
}
<\/script>`

// Methods
function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

function handleNavClick(section: string) {
  console.log('Navigate to:', section)
  // In a real app, you would use router navigation here
  // Example: router.push(`/${section}`)
}

// Advanced autocomplete methods
function handleUserSearch(query: string) {
  if (query.length < 2) {
    searchResults.value = []
    return
  }
  
  isSearching.value = true
  
  // Simulate API call
  setTimeout(() => {
    const mockUsers = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com' },
      { id: 4, name: 'Alice Brown', email: 'alice@example.com' },
      { id: 5, name: 'Charlie Davis', email: 'charlie@example.com' }
    ]
    
    searchResults.value = mockUsers.filter(user => 
      user.name.toLowerCase().includes(query.toLowerCase()) ||
      user.email.toLowerCase().includes(query.toLowerCase())
    )
    
    isSearching.value = false
  }, 800)
}

function customProductFilter(option: any, query: string) {
  const searchTerm = query.toLowerCase()
  return option.name.toLowerCase().includes(searchTerm) ||
         option.category.toLowerCase().includes(searchTerm) ||
         option.sku.toLowerCase().includes(searchTerm)
}

// Filter functions for records
function filterUserRecords(option: any, query: string) {
  if (!query || query.trim() === '') {
    return true // Show all options when query is empty
  }
  
  const searchTerm = query.toLowerCase()
  return option.name.toLowerCase().includes(searchTerm) ||
         option.email.toLowerCase().includes(searchTerm) ||
         option.department.toLowerCase().includes(searchTerm) ||
         option.role.toLowerCase().includes(searchTerm)
}

function filterProductRecords(option: any, query: string) {
  if (!query || query.trim() === '') {
    return true // Show all options when query is empty
  }
  
  const searchTerm = query.toLowerCase()
  return option.name.toLowerCase().includes(searchTerm) ||
         option.sku.toLowerCase().includes(searchTerm) ||
         option.category.toLowerCase().includes(searchTerm)
}

// Utility functions
function getStockColor(stock: number) {
  if (stock > 20) return 'success'
  if (stock > 5) return 'warning'
  return 'danger'
}

function getPermissionColor(level: string) {
  switch (level) {
    case 'admin': return 'danger'
    case 'editor': return 'warning'
    case 'user': return 'gray'
    default: return 'gray'
  }
}

// Async functions
function searchRepositories(query: string) {
  if (!query || query.length < 3) {
    repositoryResults.value = []
    return
  }
  
  isLoadingRepos.value = true
  
  // Simulate API call
  setTimeout(() => {
    const mockRepos = [
      {
        id: 1,
        full_name: 'vuejs/vue',
        description: 'Vue.js - Progressive JavaScript framework',
        stargazers_count: 207000,
        forks_count: 33000,
        language: 'TypeScript',
        html_url: 'https://github.com/vuejs/vue'
      },
      {
        id: 2,
        full_name: 'facebook/react',
        description: 'React - JavaScript library for building user interfaces',
        stargazers_count: 220000,
        forks_count: 45000,
        language: 'JavaScript',
        html_url: 'https://github.com/facebook/react'
      },
      {
        id: 3,
        full_name: 'angular/angular',
        description: 'Angular - Platform for building mobile and desktop applications',
        stargazers_count: 95000,
        forks_count: 25000,
        language: 'TypeScript',
        html_url: 'https://github.com/angular/angular'
      }
    ]
    
    repositoryResults.value = mockRepos.filter(repo =>
      repo.full_name.toLowerCase().includes(query.toLowerCase()) ||
      repo.description.toLowerCase().includes(query.toLowerCase())
    )
    
    isLoadingRepos.value = false
  }, 800)
}

function onCountryChange(country: any) {
  selectedCityRecord.value = null
  if (!country) {
    cities.value = []
    return
  }
  
  isLoadingCities.value = true
  
  // Simulate API call for cities
  setTimeout(() => {
    const mockCities: Record<string, any[]> = {
      US: [
        { id: 1, name: 'New York', population: 8419000 },
        { id: 2, name: 'Los Angeles', population: 3980000 },
        { id: 3, name: 'Chicago', population: 2716000 },
        { id: 4, name: 'Houston', population: 2328000 }
      ],
      CA: [
        { id: 5, name: 'Toronto', population: 2930000 },
        { id: 6, name: 'Vancouver', population: 675000 },
        { id: 7, name: 'Montreal', population: 1780000 },
        { id: 8, name: 'Calgary', population: 1336000 }
      ],
      GB: [
        { id: 9, name: 'London', population: 9540000 },
        { id: 10, name: 'Birmingham', population: 1140000 },
        { id: 11, name: 'Manchester', population: 547000 },
        { id: 12, name: 'Leeds', population: 793000 }
      ],
      FR: [
        { id: 13, name: 'Paris', population: 2161000 },
        { id: 14, name: 'Marseille', population: 873000 },
        { id: 15, name: 'Lyon', population: 518000 },
        { id: 16, name: 'Toulouse', population: 479000 }
      ],
      DE: [
        { id: 17, name: 'Berlin', population: 3669000 },
        { id: 18, name: 'Hamburg', population: 1899000 },
        { id: 19, name: 'Munich', population: 1472000 },
        { id: 20, name: 'Cologne', population: 1087000 }
      ]
    }
    
    cities.value = mockCities[country.code] || []
    isLoadingCities.value = false
  }, 500)
}

// Animate progress on mount
onMounted(() => {
  const interval = setInterval(() => {
    progressValue.value = Math.floor(Math.random() * 100)
  }, 3000)
  
  // Clean up interval after 30 seconds
  setTimeout(() => {
    clearInterval(interval)
  }, 30000)
})

// Icons
const FormIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`
}

const AdvancedIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>`
}

const LayoutIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>`
}

const FeedbackIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10m0 0V6a2 2 0 00-2-2H9a2 2 0 00-2 2v2m10 0v10a2 2 0 01-2 2H9a2 2 0 01-2-2V8m10 0H7" /></svg>`
}

const DesignIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5H9a2 2 0 00-2 2v12a4 4 0 004 4h10a2 2 0 002-2V7a2 2 0 00-2-2z" /></svg>`
}

// VList Icons
const DashboardIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" /></svg>`
}

const ChevronRightIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>`
}

const ListIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>`
}

const HomeIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>`
}

const UserIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>`
}

const SettingsIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`
}

const DocumentIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`
}

const FolderIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" /></svg>`
}

const ImageIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>`
}

const ExpandIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V6a2 2 0 012-2h2M4 16v2a2 2 0 002 2h2M16 4h2a2 2 0 012 2v2M16 20h2a2 2 0 002-2v-2" /></svg>`
}

const NotificationIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>`
}

const ChevronDownIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>`
}

const CodeIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>`
}

const PackageIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>`
}

const CheckIcon = {
  template: `<svg fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>`
}

const SearchIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>`
}
</script>

<style scoped>
html {
  scroll-behavior: smooth;
}
</style>