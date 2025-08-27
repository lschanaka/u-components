import { h } from 'vue'
import {
  UButton, UInput, UTextarea, USelect, UAutocomplete, UCombobox, UCheckbox,
  URadio, USwitch, USlider, URating, UColorPicker, UFileInput, UModal,
  UTooltip, UDropdown, UDropdownItem, UTabs, UAccordion, UCard, UDivider,
  UBreadcrumb, UPagination, UAlert, UBadge, UChip, UAvatar, UProgress, USpinner
} from '@/index'

export const componentDocumentationData: Record<string, any> = {
  button: {
    component: UButton,
    description: 'A versatile button component with multiple variants, sizes, and states.',
    examples: {
      basic: [
        {
          title: 'Basic Button',
          description: 'Simple button with default styling',
          code: `<UButton>Click me</UButton>`,
          component: UButton,
          props: {},
          slots: { default: 'Click me' }
        },
        {
          title: 'Button Colors',
          description: 'Buttons with different color schemes',
          code: `<div class="space-x-2">
  <UButton color="primary">Primary</UButton>
  <UButton color="success">Success</UButton>
  <UButton color="warning">Warning</UButton>
  <UButton color="error">Error</UButton>
  <UButton color="gray">Gray</UButton>
</div>`,
          component: () => h('div', { class: 'space-x-2' }, [
            h(UButton, { color: 'primary' }, () => 'Primary'),
            h(UButton, { color: 'success' }, () => 'Success'),
            h(UButton, { color: 'warning' }, () => 'Warning'),
            h(UButton, { color: 'error' }, () => 'Error'),
            h(UButton, { color: 'gray' }, () => 'Gray')
          ])
        },
        {
          title: 'Button Variants',
          description: 'Different button styles and appearances',
          code: `<div class="space-x-2">
  <UButton variant="solid">Solid</UButton>
  <UButton variant="outline">Outline</UButton>
  <UButton variant="ghost">Ghost</UButton>
  <UButton variant="text">Text</UButton>
</div>`,
          component: () => h('div', { class: 'space-x-2' }, [
            h(UButton, { variant: 'solid' }, () => 'Solid'),
            h(UButton, { variant: 'outline' }, () => 'Outline'),
            h(UButton, { variant: 'ghost' }, () => 'Ghost'),
            h(UButton, { variant: 'text' }, () => 'Text')
          ])
        },
        {
          title: 'Button Sizes',
          description: 'Buttons in different sizes',
          code: `<div class="space-x-2 flex items-end">
  <UButton size="xs">Extra Small</UButton>
  <UButton size="sm">Small</UButton>
  <UButton size="md">Medium</UButton>
  <UButton size="lg">Large</UButton>
  <UButton size="xl">Extra Large</UButton>
</div>`,
          component: () => h('div', { class: 'space-x-2 flex items-end' }, [
            h(UButton, { size: 'xs' }, () => 'Extra Small'),
            h(UButton, { size: 'sm' }, () => 'Small'),
            h(UButton, { size: 'md' }, () => 'Medium'),
            h(UButton, { size: 'lg' }, () => 'Large'),
            h(UButton, { size: 'xl' }, () => 'Extra Large')
          ])
        }
      ],
      advanced: [
        {
          title: 'Loading Button',
          description: 'Button with loading state',
          code: `<UButton :loading="true" color="primary">Loading...</UButton>`,
          component: UButton,
          props: { loading: true, color: 'primary' },
          slots: { default: 'Loading...' }
        },
        {
          title: 'Disabled Button',
          description: 'Button in disabled state',
          code: `<UButton disabled color="primary">Disabled</UButton>`,
          component: UButton,
          props: { disabled: true, color: 'primary' },
          slots: { default: 'Disabled' }
        },
        {
          title: 'Block Button',
          description: 'Full-width button',
          code: `<UButton block color="primary">Block Button</UButton>`,
          component: UButton,
          props: { block: true, color: 'primary' },
          slots: { default: 'Block Button' }
        }
      ]
    },
    props: [
      { name: 'color', type: 'string', default: 'primary', description: 'Button color theme', options: ['primary', 'success', 'warning', 'error', 'gray'] },
      { name: 'variant', type: 'string', default: 'solid', description: 'Button style variant', options: ['solid', 'outline', 'ghost', 'text'] },
      { name: 'size', type: 'string', default: 'md', description: 'Button size', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether button is disabled' },
      { name: 'loading', type: 'boolean', default: false, description: 'Whether button shows loading state' },
      { name: 'block', type: 'boolean', default: false, description: 'Whether button takes full width' }
    ],
    events: [
      { name: 'click', payload: 'MouseEvent', description: 'Fired when button is clicked' }
    ],
    slots: [
      { name: 'default', description: 'Button content' }
    ],
    accessibility: `
      <p>The Button component implements proper accessibility features:</p>
      <ul>
        <li>Uses semantic <code>button</code> element</li>
        <li>Supports keyboard navigation (Enter and Space keys)</li>
        <li>Provides focus indicators</li>
        <li>Uses <code>aria-disabled</code> for disabled state</li>
        <li>Loading state uses <code>aria-busy</code> attribute</li>
      </ul>
    `
  },

  input: {
    component: UInput,
    description: 'A flexible input component with validation, icons, and various input types.',
    examples: {
      basic: [
        {
          title: 'Basic Input',
          description: 'Simple text input with label',
          code: `<UInput 
  v-model="value" 
  label="Full Name" 
  placeholder="Enter your name" 
/>`,
          component: UInput,
          props: { label: 'Full Name', placeholder: 'Enter your name' }
        },
        {
          title: 'Input Types',
          description: 'Different input types',
          code: `<div class="space-y-4">
  <UInput type="email" label="Email" placeholder="Enter email" />
  <UInput type="password" label="Password" placeholder="Enter password" />
  <UInput type="number" label="Age" placeholder="Enter age" />
  <UInput type="tel" label="Phone" placeholder="Enter phone" />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UInput, { type: 'email', label: 'Email', placeholder: 'Enter email' }),
            h(UInput, { type: 'password', label: 'Password', placeholder: 'Enter password' }),
            h(UInput, { type: 'number', label: 'Age', placeholder: 'Enter age' }),
            h(UInput, { type: 'tel', label: 'Phone', placeholder: 'Enter phone' })
          ])
        },
        {
          title: 'Input Sizes',
          description: 'Inputs in different sizes',
          code: `<div class="space-y-4">
  <UInput size="xs" label="Extra Small" placeholder="Extra small input" />
  <UInput size="sm" label="Small" placeholder="Small input" />
  <UInput size="md" label="Medium" placeholder="Medium input" />
  <UInput size="lg" label="Large" placeholder="Large input" />
  <UInput size="xl" label="Extra Large" placeholder="Extra large input" />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UInput, { size: 'xs', label: 'Extra Small', placeholder: 'Extra small input' }),
            h(UInput, { size: 'sm', label: 'Small', placeholder: 'Small input' }),
            h(UInput, { size: 'md', label: 'Medium', placeholder: 'Medium input' }),
            h(UInput, { size: 'lg', label: 'Large', placeholder: 'Large input' }),
            h(UInput, { size: 'xl', label: 'Extra Large', placeholder: 'Extra large input' })
          ])
        }
      ],
      advanced: [
        {
          title: 'Input with Helper Text',
          description: 'Input with helper text and validation',
          code: `<UInput 
  label="Username" 
  placeholder="Enter username"
  helper-text="Username must be at least 3 characters"
/>`,
          component: UInput,
          props: { 
            label: 'Username', 
            placeholder: 'Enter username',
            helperText: 'Username must be at least 3 characters'
          }
        },
        {
          title: 'Input with Error',
          description: 'Input showing error state',
          code: `<UInput 
  label="Email" 
  placeholder="Enter email"
  error="Please enter a valid email address"
/>`,
          component: UInput,
          props: { 
            label: 'Email', 
            placeholder: 'Enter email',
            error: 'Please enter a valid email address'
          }
        },
        {
          title: 'Clearable Input',
          description: 'Input with clear button',
          code: `<UInput 
  label="Search" 
  placeholder="Type to search..."
  clearable
/>`,
          component: UInput,
          props: { 
            label: 'Search', 
            placeholder: 'Type to search...',
            clearable: true
          }
        },
        {
          title: 'Disabled Input',
          description: 'Input in disabled state',
          code: `<UInput 
  label="Disabled Input" 
  placeholder="Cannot edit"
  disabled
/>`,
          component: UInput,
          props: { 
            label: 'Disabled Input', 
            placeholder: 'Cannot edit',
            disabled: true
          }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'string', description: 'Input value (v-model)' },
      { name: 'label', type: 'string', description: 'Input label' },
      { name: 'placeholder', type: 'string', description: 'Placeholder text' },
      { name: 'type', type: 'string', default: 'text', description: 'Input type', options: ['text', 'email', 'password', 'number', 'tel', 'url'] },
      { name: 'size', type: 'string', default: 'md', description: 'Input size', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether input is disabled' },
      { name: 'readonly', type: 'boolean', default: false, description: 'Whether input is readonly' },
      { name: 'required', type: 'boolean', default: false, description: 'Whether input is required' },
      { name: 'clearable', type: 'boolean', default: false, description: 'Whether to show clear button' },
      { name: 'error', type: 'string', description: 'Error message to display' },
      { name: 'helperText', type: 'string', description: 'Helper text to display' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'string', description: 'Fired when input value changes' },
      { name: 'focus', payload: 'FocusEvent', description: 'Fired when input receives focus' },
      { name: 'blur', payload: 'FocusEvent', description: 'Fired when input loses focus' },
      { name: 'clear', payload: 'void', description: 'Fired when clear button is clicked' }
    ],
    slots: [
      { name: 'prepend', description: 'Content before input' },
      { name: 'append', description: 'Content after input' }
    ]
  },

  autocomplete: {
    component: UAutocomplete,
    description: 'An advanced input component with search and filtering capabilities for selecting from a list of options.',
    examples: {
      basic: [
        {
          title: 'Basic Autocomplete',
          description: 'Simple autocomplete with string options',
          code: `<UAutocomplete
  v-model="selectedCountry"
  :options="countries"
  label="Country"
  placeholder="Search countries..."
  searchable
/>`,
          component: UAutocomplete,
          props: {
            options: ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Japan', 'Australia'],
            label: 'Country',
            placeholder: 'Search countries...',
            searchable: true
          }
        },
        {
          title: 'Multiple Selection',
          description: 'Autocomplete with multiple selection',
          code: `<UAutocomplete
  v-model="selectedSkills"
  :options="skills"
  label="Skills"
  placeholder="Select your skills"
  multiple
  searchable
/>`,
          component: UAutocomplete,
          props: {
            options: ['JavaScript', 'TypeScript', 'Vue.js', 'React', 'Node.js', 'Python'],
            label: 'Skills',
            placeholder: 'Select your skills',
            multiple: true,
            searchable: true
          }
        }
      ],
      advanced: [
        {
          title: 'Object Options',
          description: 'Autocomplete with object options and custom labels',
          code: `<UAutocomplete
  v-model="selectedUser"
  :options="users"
  label="Assign User"
  placeholder="Search users..."
  option-label="name"
  option-value="id"
  option-description="email"
  searchable
/>`,
          component: UAutocomplete,
          props: {
            options: [
              { id: 1, name: 'John Doe', email: 'john@example.com' },
              { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
              { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
            ],
            label: 'Assign User',
            placeholder: 'Search users...',
            optionLabel: 'name',
            optionValue: 'id',
            optionDescription: 'email',
            searchable: true
          }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'any', description: 'Selected value(s)' },
      { name: 'options', type: 'array', description: 'Array of options' },
      { name: 'label', type: 'string', description: 'Input label' },
      { name: 'placeholder', type: 'string', description: 'Placeholder text' },
      { name: 'multiple', type: 'boolean', default: false, description: 'Allow multiple selection' },
      { name: 'searchable', type: 'boolean', default: true, description: 'Enable search functionality' },
      { name: 'clearable', type: 'boolean', default: true, description: 'Show clear button' },
      { name: 'loading', type: 'boolean', default: false, description: 'Show loading state' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Disable the component' },
      { name: 'optionLabel', type: 'string|function', default: 'label', description: 'Property to use as option label' },
      { name: 'optionValue', type: 'string|function', default: 'value', description: 'Property to use as option value' },
      { name: 'optionDescription', type: 'string|function', description: 'Property to use as option description' },
      { name: 'minChars', type: 'number', default: 0, description: 'Minimum characters to start searching' },
      { name: 'debounce', type: 'number', default: 300, description: 'Search debounce delay in ms' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'any', description: 'Fired when selection changes' },
      { name: 'search', payload: 'string', description: 'Fired when search query changes' },
      { name: 'select', payload: 'any', description: 'Fired when an option is selected' },
      { name: 'clear', payload: 'void', description: 'Fired when selection is cleared' }
    ]
  },

  rating: {
    component: URating,
    description: 'A star rating component for collecting user ratings and feedback.',
    examples: {
      basic: [
        {
          title: 'Basic Rating',
          description: 'Simple 5-star rating',
          code: `<URating 
  v-model="rating" 
  label="Rate this product"
  show-value
/>`,
          component: URating,
          props: { 
            label: 'Rate this product',
            showValue: true,
            modelValue: 4
          }
        },
        {
          title: 'Rating with Text',
          description: 'Rating with descriptive text',
          code: `<URating 
  v-model="rating" 
  label="Service Quality"
  show-text
  show-value
/>`,
          component: URating,
          props: { 
            label: 'Service Quality',
            showText: true,
            showValue: true,
            modelValue: 4
          }
        }
      ],
      advanced: [
        {
          title: 'Custom Max Rating',
          description: 'Rating out of 10 stars',
          code: `<URating 
  v-model="rating" 
  :max-rating="10"
  label="Rate out of 10"
  show-value
  color="primary"
/>`,
          component: URating,
          props: { 
            maxRating: 10,
            label: 'Rate out of 10',
            showValue: true,
            color: 'primary',
            modelValue: 7
          }
        },
        {
          title: 'Different Colors',
          description: 'Rating with different colors',
          code: `<div class="space-y-3">
  <URating v-model="rating1" color="primary" />
  <URating v-model="rating2" color="success" />
  <URating v-model="rating3" color="warning" />
  <URating v-model="rating4" color="error" />
</div>`,
          component: () => h('div', { class: 'space-y-3' }, [
            h(URating, { color: 'primary', modelValue: 4 }),
            h(URating, { color: 'success', modelValue: 5 }),
            h(URating, { color: 'warning', modelValue: 3 }),
            h(URating, { color: 'error', modelValue: 2 })
          ])
        },
        {
          title: 'Readonly Rating',
          description: 'Rating in readonly state',
          code: `<URating 
  :model-value="4.5" 
  readonly 
  show-value 
  label="Average Rating"
/>`,
          component: URating,
          props: { 
            modelValue: 4.5,
            readonly: true,
            showValue: true,
            label: 'Average Rating'
          }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'number', default: 0, description: 'Rating value' },
      { name: 'maxRating', type: 'number', default: 5, description: 'Maximum rating value' },
      { name: 'size', type: 'string', default: 'md', description: 'Star size', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      { name: 'color', type: 'string', default: 'warning', description: 'Star color', options: ['primary', 'success', 'warning', 'error', 'gray'] },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether rating is disabled' },
      { name: 'readonly', type: 'boolean', default: false, description: 'Whether rating is readonly' },
      { name: 'showText', type: 'boolean', default: false, description: 'Show descriptive text' },
      { name: 'showValue', type: 'boolean', default: false, description: 'Show numeric value' },
      { name: 'clearable', type: 'boolean', default: true, description: 'Allow clearing rating' },
      { name: 'precision', type: 'number', default: 1, description: 'Rating precision (1 for whole stars, 0.5 for half stars)' },
      { name: 'ratingTexts', type: 'array', description: 'Array of descriptive texts for each rating' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'number', description: 'Fired when rating changes' },
      { name: 'change', payload: 'number', description: 'Fired when rating is changed by user' }
    ]
  },

  'color-picker': {
    component: UColorPicker,
    description: 'A comprehensive color picker component with palette, HSL controls, and format switching.',
    examples: {
      basic: [
        {
          title: 'Basic Color Picker',
          description: 'Simple color picker with default settings',
          code: `<UColorPicker
  v-model="selectedColor"
  label="Choose Color"
  placeholder="Select a color"
/>`,
          component: UColorPicker,
          props: {
            label: 'Choose Color',
            placeholder: 'Select a color',
            modelValue: '#3b82f6'
          }
        },
        {
          title: 'Preset Colors Only',
          description: 'Color picker with only preset colors',
          code: `<UColorPicker
  v-model="presetColor"
  label="Brand Colors"
  :show-palette="false"
  :preset-colors="brandColors"
/>`,
          component: UColorPicker,
          props: {
            label: 'Brand Colors',
            showPalette: false,
            presetColors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'],
            modelValue: '#10b981'
          }
        }
      ],
      advanced: [
        {
          title: 'With Alpha Channel',
          description: 'Color picker with transparency support',
          code: `<UColorPicker
  v-model="colorWithAlpha"
  label="Color with Transparency"
  show-alpha
  format="rgb"
/>`,
          component: UColorPicker,
          props: {
            label: 'Color with Transparency',
            showAlpha: true,
            format: 'rgb',
            modelValue: 'rgba(59, 130, 246, 0.8)'
          }
        },
        {
          title: 'Format Toggle',
          description: 'Color picker with format switching',
          code: `<UColorPicker
  v-model="formatColor"
  label="Toggle Format"
  format-toggle
/>`,
          component: UColorPicker,
          props: {
            label: 'Toggle Format',
            formatToggle: true,
            modelValue: '#f59e0b'
          }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'string', description: 'Selected color value' },
      { name: 'label', type: 'string', description: 'Color picker label' },
      { name: 'placeholder', type: 'string', description: 'Placeholder text' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether color picker is disabled' },
      { name: 'readonly', type: 'boolean', default: false, description: 'Whether color picker is readonly' },
      { name: 'clearable', type: 'boolean', default: true, description: 'Show clear button' },
      { name: 'showAlpha', type: 'boolean', default: false, description: 'Show alpha/transparency controls' },
      { name: 'showPalette', type: 'boolean', default: true, description: 'Show color palette picker' },
      { name: 'formatToggle', type: 'boolean', default: true, description: 'Enable format switching' },
      { name: 'presetColors', type: 'array', description: 'Array of preset color values' },
      { name: 'format', type: 'string', default: 'hex', description: 'Color format', options: ['hex', 'rgb', 'hsl'] }
    ],
    events: [
      { name: 'update:modelValue', payload: 'string', description: 'Fired when color changes' },
      { name: 'change', payload: 'string', description: 'Fired when color is changed by user' }
    ]
  }
}