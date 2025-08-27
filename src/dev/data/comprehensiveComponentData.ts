import { h } from 'vue'
import {
  UButton, UInput, UTextarea, USelect, UAutocomplete, UCombobox, UCheckbox,
  URadio, USwitch, USlider, URating, UColorPicker, UFileInput, UModal,
  UTooltip, UDropdown, UDropdownItem, UTabs, UAccordion, UCard, UDivider,
  UBreadcrumb, UPagination, UAlert, UBadge, UChip, UAvatar, UProgress, USpinner,
  UDataTable, UCommandPalette, UTree
} from '@/index'

export const comprehensiveComponentData: Record<string, any> = {
  // FORM COMPONENTS
  button: {
    component: UButton,
    description: 'A versatile button component with multiple variants, sizes, states, and full accessibility support.',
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
          title: 'Button Variants',
          description: 'Different button style variants',
          code: `<div class="space-x-2">
  <UButton variant="solid">Solid</UButton>
  <UButton variant="outline">Outline</UButton>
  <UButton variant="ghost">Ghost</UButton>
  <UButton variant="soft">Soft</UButton>
</div>`,
          component: () => h('div', { class: 'space-x-2' }, [
            h(UButton, { variant: 'solid' }, () => 'Solid'),
            h(UButton, { variant: 'outline' }, () => 'Outline'),
            h(UButton, { variant: 'ghost' }, () => 'Ghost'),
            h(UButton, { variant: 'soft' }, () => 'Soft')
          ])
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
          title: 'Button Sizes',
          description: 'Different button sizes from extra small to extra large',
          code: `<div class="flex items-center space-x-2">
  <UButton size="xs">Extra Small</UButton>
  <UButton size="sm">Small</UButton>
  <UButton size="md">Medium</UButton>
  <UButton size="lg">Large</UButton>
  <UButton size="xl">Extra Large</UButton>
</div>`,
          component: () => h('div', { class: 'flex items-center space-x-2' }, [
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
          title: 'Button States',
          description: 'Different button states including loading and disabled',
          code: `<div class="space-x-2">
  <UButton>Normal</UButton>
  <UButton :loading="true" color="primary">Loading</UButton>
  <UButton disabled color="primary">Disabled</UButton>
</div>`,
          component: () => h('div', { class: 'space-x-2' }, [
            h(UButton, {}, () => 'Normal'),
            h(UButton, { loading: true, color: 'primary' }, () => 'Loading'),
            h(UButton, { disabled: true, color: 'primary' }, () => 'Disabled')
          ])
        },
        {
          title: 'Special Button Types',
          description: 'Block, pill, icon, and square buttons',
          code: `<div class="space-y-3">
  <UButton block color="primary">Block Button</UButton>
  <div class="flex space-x-2">
    <UButton pill color="success">Pill Button</UButton>
    <UButton icon square color="primary">
      <PlusIcon class="h-5 w-5" />
    </UButton>
  </div>
</div>`,
          component: () => h('div', { class: 'space-y-3' }, [
            h(UButton, { block: true, color: 'primary' }, () => 'Block Button'),
            h('div', { class: 'flex space-x-2' }, [
              h(UButton, { pill: true, color: 'success' }, () => 'Pill Button'),
              h(UButton, { icon: true, square: true, color: 'primary' }, () => '⊕')
            ])
          ])
        }
      ]
    },
    props: [
      { name: 'variant', type: "'solid' | 'outline' | 'ghost' | 'soft'", default: "'solid'", description: 'Visual style variant of the button' },
      { name: 'color', type: "'primary' | 'success' | 'warning' | 'error' | 'gray'", default: "'primary'", description: 'Color scheme of the button' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'Size of the button' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether the button is disabled' },
      { name: 'loading', type: 'boolean', default: false, description: 'Whether the button shows a loading state' },
      { name: 'block', type: 'boolean', default: false, description: 'Whether the button takes full width' },
      { name: 'pill', type: 'boolean', default: false, description: 'Whether the button has rounded pill styling' },
      { name: 'icon', type: 'boolean', default: false, description: 'Whether this is an icon-only button' },
      { name: 'square', type: 'boolean', default: false, description: 'Whether the button is square shaped' }
    ],
    events: [
      { name: 'click', payload: 'MouseEvent', description: 'Emitted when the button is clicked' }
    ],
    slots: [
      { name: 'default', description: 'Button content' },
      { name: 'leading', description: 'Content before the button text' },
      { name: 'trailing', description: 'Content after the button text' }
    ],
    accessibility: `
      <p>The Button component follows WAI-ARIA guidelines:</p>
      <ul>
        <li>Uses semantic <code>&lt;button&gt;</code> element</li>
        <li>Supports keyboard navigation with Enter and Space keys</li>
        <li>Properly announces loading and disabled states to screen readers</li>
        <li>Maintains focus management and visual focus indicators</li>
        <li>Supports aria-label and aria-describedby attributes</li>
      </ul>
    `
  },

  input: {
    component: UInput,
    description: 'A flexible input component supporting various types, validation states, and accessibility features.',
    examples: {
      basic: [
        {
          title: 'Basic Input',
          description: 'Simple text input with placeholder',
          code: `<UInput placeholder="Enter your name..." />`,
          component: UInput,
          props: { placeholder: 'Enter your name...' }
        },
        {
          title: 'Input with Label',
          description: 'Input with associated label',
          code: `<UInput label="Full Name" placeholder="John Doe" />`,
          component: UInput,
          props: { label: 'Full Name', placeholder: 'John Doe' }
        },
        {
          title: 'Input Types',
          description: 'Different input types',
          code: `<div class="space-y-4">
  <UInput type="email" label="Email" placeholder="user@example.com" />
  <UInput type="password" label="Password" placeholder="••••••••" />
  <UInput type="number" label="Age" placeholder="25" />
  <UInput type="tel" label="Phone" placeholder="+1 (555) 123-4567" />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UInput, { type: 'email', label: 'Email', placeholder: 'user@example.com' }),
            h(UInput, { type: 'password', label: 'Password', placeholder: '••••••••' }),
            h(UInput, { type: 'number', label: 'Age', placeholder: '25' }),
            h(UInput, { type: 'tel', label: 'Phone', placeholder: '+1 (555) 123-4567' })
          ])
        }
      ],
      advanced: [
        {
          title: 'Input States',
          description: 'Various input states and validation',
          code: `<div class="space-y-4">
  <UInput label="Success" value="Valid input" variant="success" hint="This looks good!" />
  <UInput label="Warning" value="Needs attention" variant="warning" hint="Please double-check this value" />
  <UInput label="Error" value="Invalid input" variant="error" error="This field is required" />
  <UInput label="Disabled" value="Cannot edit" disabled />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UInput, { label: 'Success', modelValue: 'Valid input', variant: 'success', hint: 'This looks good!' }),
            h(UInput, { label: 'Warning', modelValue: 'Needs attention', variant: 'warning', hint: 'Please double-check this value' }),
            h(UInput, { label: 'Error', modelValue: 'Invalid input', variant: 'error', error: 'This field is required' }),
            h(UInput, { label: 'Disabled', modelValue: 'Cannot edit', disabled: true })
          ])
        },
        {
          title: 'Input with Icons and Actions',
          description: 'Input with leading/trailing icons and clearable functionality',
          code: `<div class="space-y-4">
  <UInput label="Search" placeholder="Search..." icon="search" clearable />
  <UInput label="Website" placeholder="https://example.com" leadingIcon="globe" />
  <UInput label="Amount" placeholder="0.00" leadingText="$" trailingText="USD" />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UInput, { label: 'Search', placeholder: 'Search...', icon: 'search', clearable: true }),
            h(UInput, { label: 'Website', placeholder: 'https://example.com', leadingIcon: 'globe' }),
            h(UInput, { label: 'Amount', placeholder: '0.00', leadingText: '$', trailingText: 'USD' })
          ])
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'string | number', default: "''", description: 'The input value (v-model)' },
      { name: 'type', type: "'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'", default: "'text'", description: 'Input type' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Label text for the input' },
      { name: 'placeholder', type: 'string', default: 'undefined', description: 'Placeholder text' },
      { name: 'hint', type: 'string', default: 'undefined', description: 'Hint text displayed below input' },
      { name: 'error', type: 'string', default: 'undefined', description: 'Error message' },
      { name: 'variant', type: "'default' | 'success' | 'warning' | 'error'", default: "'default'", description: 'Visual variant' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'Input size' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether input is disabled' },
      { name: 'readonly', type: 'boolean', default: false, description: 'Whether input is readonly' },
      { name: 'required', type: 'boolean', default: false, description: 'Whether input is required' },
      { name: 'clearable', type: 'boolean', default: false, description: 'Show clear button when input has value' },
      { name: 'icon', type: 'string', default: 'undefined', description: 'Icon name to display' },
      { name: 'leadingIcon', type: 'string', default: 'undefined', description: 'Leading icon' },
      { name: 'trailingIcon', type: 'string', default: 'undefined', description: 'Trailing icon' },
      { name: 'leadingText', type: 'string', default: 'undefined', description: 'Leading text' },
      { name: 'trailingText', type: 'string', default: 'undefined', description: 'Trailing text' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'string | number', description: 'Emitted when input value changes' },
      { name: 'input', payload: 'Event', description: 'Native input event' },
      { name: 'change', payload: 'Event', description: 'Native change event' },
      { name: 'focus', payload: 'FocusEvent', description: 'Emitted when input receives focus' },
      { name: 'blur', payload: 'FocusEvent', description: 'Emitted when input loses focus' },
      { name: 'clear', payload: 'void', description: 'Emitted when clear button is clicked' }
    ],
    slots: [
      { name: 'leading', description: 'Content before the input' },
      { name: 'trailing', description: 'Content after the input' },
      { name: 'label', description: 'Custom label content' },
      { name: 'hint', description: 'Custom hint content' },
      { name: 'error', description: 'Custom error content' }
    ],
    accessibility: `
      <p>The Input component is fully accessible:</p>
      <ul>
        <li>Properly associates labels with inputs using for/id attributes</li>
        <li>Supports ARIA attributes for validation states</li>
        <li>Announces errors and hints to screen readers</li>
        <li>Maintains proper focus management and keyboard navigation</li>
        <li>Supports required and invalid states</li>
      </ul>
    `
  },

  // Continue with other components...
  alert: {
    component: UAlert,
    description: 'Display important messages with different severity levels and optional actions.',
    examples: {
      basic: [
        {
          title: 'Basic Alerts',
          description: 'Different alert types with titles and descriptions',
          code: `<div class="space-y-4">
  <UAlert title="Success" description="Your changes have been saved." />
  <UAlert color="warning" title="Warning" description="This action cannot be undone." />
  <UAlert color="error" title="Error" description="Something went wrong. Please try again." />
  <UAlert color="primary" title="Info" description="New features are available in this version." />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UAlert, { title: 'Success', description: 'Your changes have been saved.' }),
            h(UAlert, { color: 'warning', title: 'Warning', description: 'This action cannot be undone.' }),
            h(UAlert, { color: 'error', title: 'Error', description: 'Something went wrong. Please try again.' }),
            h(UAlert, { color: 'primary', title: 'Info', description: 'New features are available in this version.' })
          ])
        }
      ],
      advanced: [
        {
          title: 'Dismissible Alerts',
          description: 'Alerts that can be closed by the user',
          code: `<div class="space-y-4">
  <UAlert title="Dismissible Alert" description="You can close this alert." dismissible />
  <UAlert color="warning" title="Auto-close Alert" description="This will close automatically." :auto-close="5000" />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UAlert, { title: 'Dismissible Alert', description: 'You can close this alert.', dismissible: true }),
            h(UAlert, { color: 'warning', title: 'Auto-close Alert', description: 'This will close automatically.', autoClose: 5000 })
          ])
        }
      ]
    },
    props: [
      { name: 'color', type: "'success' | 'warning' | 'error' | 'primary' | 'gray'", default: "'success'", description: 'Alert color variant' },
      { name: 'title', type: 'string', default: 'undefined', description: 'Alert title' },
      { name: 'description', type: 'string', default: 'undefined', description: 'Alert description' },
      { name: 'dismissible', type: 'boolean', default: false, description: 'Whether alert can be dismissed' },
      { name: 'autoClose', type: 'number', default: 'undefined', description: 'Auto-close delay in milliseconds' }
    ],
    events: [
      { name: 'close', payload: 'void', description: 'Emitted when alert is closed' }
    ],
    slots: [
      { name: 'default', description: 'Alert content' },
      { name: 'title', description: 'Custom title content' },
      { name: 'icon', description: 'Custom icon' },
      { name: 'actions', description: 'Action buttons' }
    ]
  },
  
  textarea: {
    component: UTextarea,
    description: 'A resizable textarea component for multi-line text input with validation and rich features.',
    examples: {
      basic: [
        {
          title: 'Basic Textarea',
          description: 'Simple textarea with placeholder',
          code: `<UTextarea placeholder="Enter your message..." />`,
          component: UTextarea,
          props: { placeholder: 'Enter your message...' }
        },
        {
          title: 'Textarea with Label',
          description: 'Textarea with label and helper text',
          code: `<UTextarea label="Comments" placeholder="Share your thoughts..." hint="Maximum 500 characters" />`,
          component: UTextarea,
          props: { label: 'Comments', placeholder: 'Share your thoughts...', hint: 'Maximum 500 characters' }
        }
      ],
      advanced: [
        {
          title: 'Auto-resize Textarea',
          description: 'Textarea that grows with content',
          code: `<UTextarea label="Auto-resize" placeholder="Type here..." auto-resize :min-rows="3" :max-rows="8" />`,
          component: UTextarea,
          props: { label: 'Auto-resize', placeholder: 'Type here...', autoResize: true, minRows: 3, maxRows: 8 }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'string', default: "''", description: 'The textarea value (v-model)' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Label text for the textarea' },
      { name: 'placeholder', type: 'string', default: 'undefined', description: 'Placeholder text' },
      { name: 'rows', type: 'number', default: 3, description: 'Number of visible text lines' },
      { name: 'autoResize', type: 'boolean', default: false, description: 'Auto-resize based on content' },
      { name: 'minRows', type: 'number', default: 2, description: 'Minimum rows when auto-resize is enabled' },
      { name: 'maxRows', type: 'number', default: 10, description: 'Maximum rows when auto-resize is enabled' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether textarea is disabled' },
      { name: 'readonly', type: 'boolean', default: false, description: 'Whether textarea is readonly' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'string', description: 'Emitted when textarea value changes' },
      { name: 'input', payload: 'Event', description: 'Native input event' },
      { name: 'focus', payload: 'FocusEvent', description: 'Emitted when textarea receives focus' },
      { name: 'blur', payload: 'FocusEvent', description: 'Emitted when textarea loses focus' }
    ],
    slots: [
      { name: 'label', description: 'Custom label content' },
      { name: 'hint', description: 'Custom hint content' }
    ]
  },

  select: {
    component: USelect,
    description: 'A customizable select dropdown component with search, multiple selection, and rich options.',
    examples: {
      basic: [
        {
          title: 'Basic Select',
          description: 'Simple select with options',
          code: `<USelect label="Country" :options="['USA', 'Canada', 'UK', 'Germany']" placeholder="Choose country" />`,
          component: USelect,
          props: { label: 'Country', options: ['USA', 'Canada', 'UK', 'Germany'], placeholder: 'Choose country' }
        },
        {
          title: 'Select with Objects',
          description: 'Select with object options',
          code: `<USelect 
  label="Framework" 
  :options="[
    { label: 'Vue.js', value: 'vue' },
    { label: 'React', value: 'react' },
    { label: 'Angular', value: 'angular' }
  ]" 
  placeholder="Choose framework" 
/>`,
          component: USelect,
          props: { 
            label: 'Framework', 
            options: [
              { label: 'Vue.js', value: 'vue' },
              { label: 'React', value: 'react' },
              { label: 'Angular', value: 'angular' }
            ], 
            placeholder: 'Choose framework' 
          }
        }
      ],
      advanced: [
        {
          title: 'Multiple Selection',
          description: 'Select multiple options with chips display',
          code: `<USelect label="Skills" :options="['JavaScript', 'TypeScript', 'Vue', 'React', 'Node.js']" multiple searchable />`,
          component: USelect,
          props: { label: 'Skills', options: ['JavaScript', 'TypeScript', 'Vue', 'React', 'Node.js'], multiple: true, searchable: true }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'any', default: 'undefined', description: 'Selected value(s)' },
      { name: 'options', type: 'Array<string | object>', default: '[]', description: 'List of options to choose from' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Label text for the select' },
      { name: 'placeholder', type: 'string', default: 'undefined', description: 'Placeholder text' },
      { name: 'multiple', type: 'boolean', default: false, description: 'Allow multiple selections' },
      { name: 'searchable', type: 'boolean', default: false, description: 'Enable search functionality' },
      { name: 'clearable', type: 'boolean', default: false, description: 'Show clear button' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether select is disabled' },
      { name: 'loading', type: 'boolean', default: false, description: 'Show loading state' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'any', description: 'Emitted when selection changes' },
      { name: 'open', payload: 'void', description: 'Emitted when dropdown opens' },
      { name: 'close', payload: 'void', description: 'Emitted when dropdown closes' },
      { name: 'search', payload: 'string', description: 'Emitted when user searches' }
    ],
    slots: [
      { name: 'option', props: '{ option, index }', description: 'Custom option template' },
      { name: 'selected', props: '{ option }', description: 'Custom selected option display' }
    ]
  },

  checkbox: {
    component: UCheckbox,
    description: 'A versatile checkbox component supporting indeterminate state, groups, and custom styling.',
    examples: {
      basic: [
        {
          title: 'Basic Checkbox',
          description: 'Simple checkbox with label',
          code: `<UCheckbox label="Accept terms and conditions" />`,
          component: UCheckbox,
          props: { label: 'Accept terms and conditions' }
        },
        {
          title: 'Checkbox States',
          description: 'Different checkbox states',
          code: `<div class="space-y-3">
  <UCheckbox label="Unchecked" />
  <UCheckbox label="Checked" :model-value="true" />
  <UCheckbox label="Indeterminate" indeterminate />
  <UCheckbox label="Disabled" disabled />
</div>`,
          component: () => h('div', { class: 'space-y-3' }, [
            h(UCheckbox, { label: 'Unchecked' }),
            h(UCheckbox, { label: 'Checked', modelValue: true }),
            h(UCheckbox, { label: 'Indeterminate', indeterminate: true }),
            h(UCheckbox, { label: 'Disabled', disabled: true })
          ])
        }
      ],
      advanced: [
        {
          title: 'Checkbox Group',
          description: 'Group of related checkboxes',
          code: `<div class="space-y-2">
  <h4 class="font-medium">Select features:</h4>
  <UCheckbox label="Dark mode" />
  <UCheckbox label="Email notifications" />
  <UCheckbox label="Push notifications" />
  <UCheckbox label="SMS alerts" />
</div>`,
          component: () => h('div', { class: 'space-y-2' }, [
            h('h4', { class: 'font-medium' }, 'Select features:'),
            h(UCheckbox, { label: 'Dark mode' }),
            h(UCheckbox, { label: 'Email notifications' }),
            h(UCheckbox, { label: 'Push notifications' }),
            h(UCheckbox, { label: 'SMS alerts' })
          ])
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'boolean | any[]', default: false, description: 'Checked state or array of values for groups' },
      { name: 'value', type: 'any', default: 'undefined', description: 'Value when used in a group' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Checkbox label' },
      { name: 'indeterminate', type: 'boolean', default: false, description: 'Show indeterminate state' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether checkbox is disabled' },
      { name: 'required', type: 'boolean', default: false, description: 'Whether checkbox is required' },
      { name: 'color', type: 'string', default: "'primary'", description: 'Checkbox color theme' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'boolean | any[]', description: 'Emitted when checked state changes' },
      { name: 'change', payload: 'Event', description: 'Native change event' }
    ],
    slots: [
      { name: 'default', description: 'Custom label content' }
    ]
  },

  radio: {
    component: URadio,
    description: 'Radio button component for single selection from a group of options.',
    examples: {
      basic: [
        {
          title: 'Radio Group',
          description: 'Group of radio buttons for single selection',
          code: `<div class="space-y-2">
  <h4 class="font-medium">Choose payment method:</h4>
  <URadio name="payment" value="card" label="Credit Card" />
  <URadio name="payment" value="paypal" label="PayPal" />
  <URadio name="payment" value="bank" label="Bank Transfer" />
</div>`,
          component: () => h('div', { class: 'space-y-2' }, [
            h('h4', { class: 'font-medium' }, 'Choose payment method:'),
            h(URadio, { name: 'payment', value: 'card', label: 'Credit Card' }),
            h(URadio, { name: 'payment', value: 'paypal', label: 'PayPal' }),
            h(URadio, { name: 'payment', value: 'bank', label: 'Bank Transfer' })
          ])
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'any', default: 'undefined', description: 'Selected value' },
      { name: 'value', type: 'any', default: 'undefined', description: 'Radio button value' },
      { name: 'name', type: 'string', default: 'undefined', description: 'Radio group name' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Radio button label' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether radio is disabled' },
      { name: 'required', type: 'boolean', default: false, description: 'Whether radio is required' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'any', description: 'Emitted when selection changes' },
      { name: 'change', payload: 'Event', description: 'Native change event' }
    ],
    slots: [
      { name: 'default', description: 'Custom label content' }
    ]
  },

  switch: {
    component: USwitch,
    description: 'A toggle switch component for binary on/off states with smooth animations.',
    examples: {
      basic: [
        {
          title: 'Basic Switch',
          description: 'Simple on/off toggle switch',
          code: `<USwitch label="Enable notifications" />`,
          component: USwitch,
          props: { label: 'Enable notifications' }
        },
        {
          title: 'Switch Sizes',
          description: 'Different switch sizes',
          code: `<div class="space-y-3">
  <USwitch label="Small" size="sm" />
  <USwitch label="Medium" size="md" />
  <USwitch label="Large" size="lg" />
</div>`,
          component: () => h('div', { class: 'space-y-3' }, [
            h(USwitch, { label: 'Small', size: 'sm' }),
            h(USwitch, { label: 'Medium', size: 'md' }),
            h(USwitch, { label: 'Large', size: 'lg' })
          ])
        }
      ],
      advanced: [
        {
          title: 'Switch States',
          description: 'Different switch states and colors',
          code: `<div class="space-y-3">
  <USwitch label="Default" :model-value="true" />
  <USwitch label="Success" :model-value="true" color="success" />
  <USwitch label="Warning" :model-value="true" color="warning" />
  <USwitch label="Disabled" disabled />
</div>`,
          component: () => h('div', { class: 'space-y-3' }, [
            h(USwitch, { label: 'Default', modelValue: true }),
            h(USwitch, { label: 'Success', modelValue: true, color: 'success' }),
            h(USwitch, { label: 'Warning', modelValue: true, color: 'warning' }),
            h(USwitch, { label: 'Disabled', disabled: true })
          ])
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'boolean', default: false, description: 'Switch state' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Switch label' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Switch size' },
      { name: 'color', type: 'string', default: "'primary'", description: 'Switch color theme' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether switch is disabled' },
      { name: 'loading', type: 'boolean', default: false, description: 'Show loading state' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'boolean', description: 'Emitted when switch state changes' },
      { name: 'change', payload: 'boolean', description: 'Emitted on state change with new value' }
    ],
    slots: [
      { name: 'default', description: 'Custom label content' }
    ]
  },

  slider: {
    component: USlider,
    description: 'A range slider component for selecting numeric values with customizable styling and step control.',
    examples: {
      basic: [
        {
          title: 'Basic Slider',
          description: 'Simple slider with min and max values',
          code: `<USlider label="Volume" :min="0" :max="100" :model-value="50" />`,
          component: USlider,
          props: { label: 'Volume', min: 0, max: 100, modelValue: 50 }
        },
        {
          title: 'Range Slider',
          description: 'Slider for selecting a range of values',
          code: `<USlider label="Price Range" :min="0" :max="1000" :model-value="[200, 800]" range />`,
          component: USlider,
          props: { label: 'Price Range', min: 0, max: 1000, modelValue: [200, 800], range: true }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'number | number[]', default: 0, description: 'Slider value(s)' },
      { name: 'min', type: 'number', default: 0, description: 'Minimum value' },
      { name: 'max', type: 'number', default: 100, description: 'Maximum value' },
      { name: 'step', type: 'number', default: 1, description: 'Step increment' },
      { name: 'range', type: 'boolean', default: false, description: 'Enable range selection' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether slider is disabled' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'number | number[]', description: 'Emitted when value changes' },
      { name: 'change', payload: 'number | number[]', description: 'Emitted when dragging ends' }
    ]
  },

  modal: {
    component: UModal,
    description: 'A flexible modal dialog component with overlay, animations, and accessibility features.',
    examples: {
      basic: [
        {
          title: 'Basic Modal',
          description: 'Simple modal with title and content',
          code: `<UModal v-model="isOpen" title="Confirmation">
  <p>Are you sure you want to delete this item?</p>
  <template #footer>
    <div class="flex justify-end space-x-2">
      <UButton variant="outline" @click="isOpen = false">Cancel</UButton>
      <UButton color="error" @click="confirmDelete">Delete</UButton>
    </div>
  </template>
</UModal>`,
          component: UModal,
          props: { title: 'Confirmation', modelValue: false },
          slots: { default: 'Are you sure you want to delete this item?' }
        }
      ],
      advanced: [
        {
          title: 'Fullscreen Modal',
          description: 'Modal that takes up the full viewport',
          code: `<UModal v-model="isOpen" title="Settings" fullscreen>
  <div class="p-6">
    <h3>Application Settings</h3>
    <p>Configure your preferences here.</p>
  </div>
</UModal>`,
          component: UModal,
          props: { title: 'Settings', fullscreen: true, modelValue: false }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'boolean', default: false, description: 'Whether modal is open' },
      { name: 'title', type: 'string', default: 'undefined', description: 'Modal title' },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl' | 'fullscreen'", default: "'md'", description: 'Modal size' },
      { name: 'persistent', type: 'boolean', default: false, description: 'Prevent closing on overlay click' },
      { name: 'fullscreen', type: 'boolean', default: false, description: 'Make modal fullscreen' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'boolean', description: 'Emitted when modal state changes' },
      { name: 'close', payload: 'void', description: 'Emitted when modal is closed' }
    ],
    slots: [
      { name: 'default', description: 'Modal content' },
      { name: 'header', description: 'Custom header content' },
      { name: 'footer', description: 'Modal footer content' }
    ]
  },

  tooltip: {
    component: UTooltip,
    description: 'Display contextual information on hover or focus with customizable positioning and styling.',
    examples: {
      basic: [
        {
          title: 'Basic Tooltip',
          description: 'Simple tooltip on hover',
          code: `<UTooltip text="This is a helpful tooltip">
  <UButton>Hover me</UButton>
</UTooltip>`,
          component: () => h(UTooltip, { text: 'This is a helpful tooltip' }, () => h(UButton, {}, () => 'Hover me'))
        },
        {
          title: 'Tooltip Positions',
          description: 'Different tooltip positions',
          code: `<div class="flex space-x-4">
  <UTooltip text="Top" position="top">
    <UButton>Top</UButton>
  </UTooltip>
  <UTooltip text="Right" position="right">
    <UButton>Right</UButton>
  </UTooltip>
  <UTooltip text="Bottom" position="bottom">
    <UButton>Bottom</UButton>
  </UTooltip>
  <UTooltip text="Left" position="left">
    <UButton>Left</UButton>
  </UTooltip>
</div>`,
          component: () => h('div', { class: 'flex space-x-4' }, [
            h(UTooltip, { text: 'Top', position: 'top' }, () => h(UButton, {}, () => 'Top')),
            h(UTooltip, { text: 'Right', position: 'right' }, () => h(UButton, {}, () => 'Right')),
            h(UTooltip, { text: 'Bottom', position: 'bottom' }, () => h(UButton, {}, () => 'Bottom')),
            h(UTooltip, { text: 'Left', position: 'left' }, () => h(UButton, {}, () => 'Left'))
          ])
        }
      ]
    },
    props: [
      { name: 'text', type: 'string', default: 'undefined', description: 'Tooltip text content' },
      { name: 'position', type: "'top' | 'right' | 'bottom' | 'left'", default: "'top'", description: 'Tooltip position' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Disable tooltip' },
      { name: 'delay', type: 'number', default: 300, description: 'Show delay in milliseconds' }
    ],
    slots: [
      { name: 'default', description: 'Element that triggers tooltip' },
      { name: 'content', description: 'Custom tooltip content' }
    ]
  },

  dropdown: {
    component: UDropdown,
    description: 'A versatile dropdown menu component with customizable triggers and menu items.',
    examples: {
      basic: [
        {
          title: 'Basic Dropdown',
          description: 'Simple dropdown with menu items',
          code: `<UDropdown>
  <UButton>Actions</UButton>
  <template #content>
    <UDropdownItem>Edit</UDropdownItem>
    <UDropdownItem>Duplicate</UDropdownItem>
    <UDropdownItem color="error">Delete</UDropdownItem>
  </template>
</UDropdown>`,
          component: () => h(UDropdown, {}, {
            default: () => h(UButton, {}, () => 'Actions'),
            content: () => [
              h(UDropdownItem, {}, () => 'Edit'),
              h(UDropdownItem, {}, () => 'Duplicate'),
              h(UDropdownItem, { color: 'error' }, () => 'Delete')
            ]
          })
        }
      ]
    },
    props: [
      { name: 'position', type: "'top' | 'right' | 'bottom' | 'left'", default: "'bottom'", description: 'Dropdown position' },
      { name: 'trigger', type: "'click' | 'hover'", default: "'click'", description: 'Trigger method' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Disable dropdown' }
    ],
    events: [
      { name: 'open', payload: 'void', description: 'Emitted when dropdown opens' },
      { name: 'close', payload: 'void', description: 'Emitted when dropdown closes' }
    ],
    slots: [
      { name: 'default', description: 'Dropdown trigger element' },
      { name: 'content', description: 'Dropdown menu content' }
    ]
  },

  tabs: {
    component: UTabs,
    description: 'A tabbed interface component for organizing content into sections.',
    examples: {
      basic: [
        {
          title: 'Basic Tabs',
          description: 'Simple tabbed interface',
          code: `<UTabs :tabs="[
  { key: 'tab1', label: 'Tab 1' },
  { key: 'tab2', label: 'Tab 2' },
  { key: 'tab3', label: 'Tab 3' }
]">
  <template #tab1>
    <p>Content for Tab 1</p>
  </template>
  <template #tab2>
    <p>Content for Tab 2</p>
  </template>
  <template #tab3>
    <p>Content for Tab 3</p>
  </template>
</UTabs>`,
          component: UTabs,
          props: {
            tabs: [
              { key: 'tab1', label: 'Tab 1' },
              { key: 'tab2', label: 'Tab 2' },
              { key: 'tab3', label: 'Tab 3' }
            ]
          }
        }
      ]
    },
    props: [
      { name: 'tabs', type: 'Array<{key: string, label: string, disabled?: boolean}>', default: '[]', description: 'Array of tab objects' },
      { name: 'modelValue', type: 'string', default: 'undefined', description: 'Active tab key' },
      { name: 'variant', type: "'default' | 'pills' | 'underline'", default: "'default'", description: 'Tab styling variant' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'string', description: 'Emitted when active tab changes' },
      { name: 'change', payload: 'string', description: 'Emitted when tab is changed' }
    ],
    slots: [
      { name: '[tabKey]', description: 'Content for each tab' }
    ]
  },

  badge: {
    component: UBadge,
    description: 'A small status indicator component for displaying counts, labels, or status information.',
    examples: {
      basic: [
        {
          title: 'Basic Badges',
          description: 'Different badge variants and colors',
          code: `<div class="flex space-x-2">
  <UBadge>Default</UBadge>
  <UBadge color="success">Success</UBadge>
  <UBadge color="warning">Warning</UBadge>
  <UBadge color="error">Error</UBadge>
</div>`,
          component: () => h('div', { class: 'flex space-x-2' }, [
            h(UBadge, {}, () => 'Default'),
            h(UBadge, { color: 'success' }, () => 'Success'),
            h(UBadge, { color: 'warning' }, () => 'Warning'),
            h(UBadge, { color: 'error' }, () => 'Error')
          ])
        },
        {
          title: 'Badge Sizes',
          description: 'Different badge sizes',
          code: `<div class="flex items-center space-x-2">
  <UBadge size="xs">XS</UBadge>
  <UBadge size="sm">SM</UBadge>
  <UBadge size="md">MD</UBadge>
  <UBadge size="lg">LG</UBadge>
</div>`,
          component: () => h('div', { class: 'flex items-center space-x-2' }, [
            h(UBadge, { size: 'xs' }, () => 'XS'),
            h(UBadge, { size: 'sm' }, () => 'SM'),
            h(UBadge, { size: 'md' }, () => 'MD'),
            h(UBadge, { size: 'lg' }, () => 'LG')
          ])
        }
      ]
    },
    props: [
      { name: 'color', type: "'primary' | 'success' | 'warning' | 'error' | 'gray'", default: "'primary'", description: 'Badge color' },
      { name: 'variant', type: "'solid' | 'outline' | 'soft'", default: "'solid'", description: 'Badge variant' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'sm'", description: 'Badge size' },
      { name: 'dot', type: 'boolean', default: false, description: 'Show as dot indicator' }
    ],
    slots: [
      { name: 'default', description: 'Badge content' }
    ]
  },

  avatar: {
    component: UAvatar,
    description: 'Display user profile pictures, initials, or icons in a circular or square format.',
    examples: {
      basic: [
        {
          title: 'Avatar Types',
          description: 'Different ways to display avatars',
          code: `<div class="flex space-x-4">
  <UAvatar src="https://via.placeholder.com/40" alt="User Avatar" />
  <UAvatar>JD</UAvatar>
  <UAvatar icon="user" />
</div>`,
          component: () => h('div', { class: 'flex space-x-4' }, [
            h(UAvatar, { src: 'https://via.placeholder.com/40', alt: 'User Avatar' }),
            h(UAvatar, {}, () => 'JD'),
            h(UAvatar, { icon: 'user' })
          ])
        },
        {
          title: 'Avatar Sizes',
          description: 'Different avatar sizes',
          code: `<div class="flex items-center space-x-4">
  <UAvatar size="xs">XS</UAvatar>
  <UAvatar size="sm">SM</UAvatar>
  <UAvatar size="md">MD</UAvatar>
  <UAvatar size="lg">LG</UAvatar>
  <UAvatar size="xl">XL</UAvatar>
</div>`,
          component: () => h('div', { class: 'flex items-center space-x-4' }, [
            h(UAvatar, { size: 'xs' }, () => 'XS'),
            h(UAvatar, { size: 'sm' }, () => 'SM'),
            h(UAvatar, { size: 'md' }, () => 'MD'),
            h(UAvatar, { size: 'lg' }, () => 'LG'),
            h(UAvatar, { size: 'xl' }, () => 'XL')
          ])
        }
      ]
    },
    props: [
      { name: 'src', type: 'string', default: 'undefined', description: 'Avatar image source' },
      { name: 'alt', type: 'string', default: 'undefined', description: 'Image alt text' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'", default: "'md'", description: 'Avatar size' },
      { name: 'shape', type: "'circle' | 'square'", default: "'circle'", description: 'Avatar shape' },
      { name: 'icon', type: 'string', default: 'undefined', description: 'Icon to display' }
    ],
    slots: [
      { name: 'default', description: 'Avatar content (initials)' },
      { name: 'fallback', description: 'Fallback content when image fails to load' }
    ]
  },

  card: {
    component: UCard,
    description: 'A flexible container component for grouping related content with optional header and footer.',
    examples: {
      basic: [
        {
          title: 'Basic Card',
          description: 'Simple card with content',
          code: `<UCard>
  <h3 class="text-lg font-semibold mb-2">Card Title</h3>
  <p>This is the card content. It can contain any type of content.</p>
</UCard>`,
          component: () => h(UCard, {}, () => [
            h('h3', { class: 'text-lg font-semibold mb-2' }, 'Card Title'),
            h('p', {}, 'This is the card content. It can contain any type of content.')
          ])
        },
        {
          title: 'Card with Header and Footer',
          description: 'Card with header and footer sections',
          code: `<UCard>
  <template #header>
    <h3 class="text-lg font-semibold">Settings</h3>
  </template>
  <p>Configure your application preferences here.</p>
  <template #footer>
    <div class="flex justify-end space-x-2">
      <UButton variant="outline">Cancel</UButton>
      <UButton>Save</UButton>
    </div>
  </template>
</UCard>`,
          component: UCard,
          slots: {
            header: 'Settings',
            default: 'Configure your application preferences here.',
            footer: 'Action buttons'
          }
        },
        {
          title: 'Header Alignment',
          description: 'Card with center-aligned header',
          code: `<UCard header-align="center">
  <template #header>
    <h3 class="text-lg font-semibold">Centered Title</h3>
  </template>
  <p>This card has a centered header title for better visual balance.</p>
</UCard>`,
          component: () => h(UCard, { headerAlign: 'center' }, {
            header: () => h('h3', { class: 'text-lg font-semibold' }, 'Centered Title'),
            default: () => h('p', {}, 'This card has a centered header title for better visual balance.')
          })
        }
      ]
    },
    props: [
      { name: 'elevated', type: 'boolean', default: false, description: 'Apply elevated shadow effect to the card' },
      { name: 'outlined', type: 'boolean', default: false, description: 'Apply border outline to the card' },
      { name: 'flat', type: 'boolean', default: false, description: 'Remove shadow and border from the card' },
      { name: 'headerAlign', type: "'left' | 'center' | 'right'", default: "'left'", description: 'Alignment of the header content' }
    ],
    slots: [
      { name: 'default', description: 'Card content' },
      { name: 'header', description: 'Card header content' },
      { name: 'footer', description: 'Card footer content' }
    ]
  },

  breadcrumb: {
    component: UBreadcrumb,
    description: 'Navigation component showing the current page location within a hierarchy.',
    examples: {
      basic: [
        {
          title: 'Basic Breadcrumb',
          description: 'Simple breadcrumb navigation',
          code: `<UBreadcrumb :links="[
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Category', to: '/products/category' },
  { label: 'Item' }
]" />`,
          component: UBreadcrumb,
          props: {
            links: [
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              { label: 'Category', to: '/products/category' },
              { label: 'Item' }
            ]
          }
        }
      ]
    },
    props: [
      { name: 'links', type: 'Array<{label: string, to?: string, disabled?: boolean}>', default: '[]', description: 'Array of breadcrumb links' },
      { name: 'separator', type: 'string', default: "'/'", description: 'Separator character between links' }
    ],
    slots: [
      { name: 'separator', description: 'Custom separator content' },
      { name: 'item', props: '{ link, index }', description: 'Custom item template' }
    ]
  },

  pagination: {
    component: UPagination,
    description: 'Navigation component for paginated content with customizable display options.',
    examples: {
      basic: [
        {
          title: 'Basic Pagination',
          description: 'Simple pagination component',
          code: `<UPagination :current-page="5" :total-pages="20" />`,
          component: UPagination,
          props: { currentPage: 5, totalPages: 20 }
        },
        {
          title: 'Pagination with Info',
          description: 'Pagination showing item count information',
          code: `<UPagination 
  :current-page="3" 
  :total-pages="15" 
  :per-page="10" 
  :total-items="150" 
  show-info 
/>`,
          component: UPagination,
          props: { currentPage: 3, totalPages: 15, perPage: 10, totalItems: 150, showInfo: true }
        }
      ]
    },
    props: [
      { name: 'currentPage', type: 'number', default: '1', description: 'Current active page' },
      { name: 'totalPages', type: 'number', default: '1', description: 'Total number of pages' },
      { name: 'perPage', type: 'number', default: '10', description: 'Items per page' },
      { name: 'totalItems', type: 'number', default: '0', description: 'Total number of items' },
      { name: 'showInfo', type: 'boolean', default: false, description: 'Show pagination info' },
      { name: 'showFirstLast', type: 'boolean', default: true, description: 'Show first/last page buttons' },
      { name: 'maxVisible', type: 'number', default: '5', description: 'Maximum visible page numbers' }
    ],
    events: [
      { name: 'update:currentPage', payload: 'number', description: 'Emitted when page changes' },
      { name: 'change', payload: 'number', description: 'Emitted when page is changed' }
    ]
  },

  divider: {
    component: UDivider,
    description: 'A visual separator component for dividing content sections.',
    examples: {
      basic: [
        {
          title: 'Basic Dividers',
          description: 'Horizontal and vertical dividers',
          code: `<div class="space-y-6">
  <div>
    <p>Content above</p>
    <UDivider />
    <p>Content below</p>
  </div>
  <div class="flex items-center space-x-4 h-16">
    <p>Left content</p>
    <UDivider orientation="vertical" />
    <p>Right content</p>
  </div>
</div>`,
          component: () => h('div', { class: 'space-y-6' }, [
            h('div', {}, [
              h('p', {}, 'Content above'),
              h(UDivider),
              h('p', {}, 'Content below')
            ]),
            h('div', { class: 'flex items-center space-x-4 h-16' }, [
              h('p', {}, 'Left content'),
              h(UDivider, { orientation: 'vertical' }),
              h('p', {}, 'Right content')
            ])
          ])
        },
        {
          title: 'Divider with Text',
          description: 'Divider with label text',
          code: `<div class="space-y-4">
  <UDivider label="OR" />
  <UDivider label="Continue with" position="left" />
  <UDivider label="End of content" position="right" />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UDivider, { label: 'OR' }),
            h(UDivider, { label: 'Continue with', position: 'left' }),
            h(UDivider, { label: 'End of content', position: 'right' })
          ])
        }
      ]
    },
    props: [
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Divider orientation' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Label text' },
      { name: 'position', type: "'left' | 'center' | 'right'", default: "'center'", description: 'Label position' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Divider thickness' }
    ],
    slots: [
      { name: 'default', description: 'Custom label content' }
    ]
  },

  progress: {
    component: UProgress,
    description: 'Visual indicator showing the completion progress of a task or process.',
    examples: {
      basic: [
        {
          title: 'Basic Progress',
          description: 'Simple progress bar',
          code: `<div class="space-y-4">
  <UProgress :value="25" />
  <UProgress :value="50" color="success" />
  <UProgress :value="75" color="warning" />
  <UProgress :value="100" color="error" />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UProgress, { value: 25 }),
            h(UProgress, { value: 50, color: 'success' }),
            h(UProgress, { value: 75, color: 'warning' }),
            h(UProgress, { value: 100, color: 'error' })
          ])
        },
        {
          title: 'Progress with Labels',
          description: 'Progress bar with text labels',
          code: `<div class="space-y-4">
  <UProgress :value="60" label="60% Complete" />
  <UProgress :value="80" :show-value="true" />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UProgress, { value: 60, label: '60% Complete' }),
            h(UProgress, { value: 80, showValue: true })
          ])
        }
      ]
    },
    props: [
      { name: 'value', type: 'number', default: '0', description: 'Progress value (0-100)' },
      { name: 'max', type: 'number', default: '100', description: 'Maximum value' },
      { name: 'color', type: "'primary' | 'success' | 'warning' | 'error'", default: "'primary'", description: 'Progress color' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Progress bar height' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Progress label' },
      { name: 'showValue', type: 'boolean', default: false, description: 'Show percentage value' },
      { name: 'indeterminate', type: 'boolean', default: false, description: 'Show indeterminate animation' }
    ]
  },

  spinner: {
    component: USpinner,
    description: 'Loading indicator component with various styles and sizes.',
    examples: {
      basic: [
        {
          title: 'Basic Spinners',
          description: 'Different spinner sizes',
          code: `<div class="flex items-center space-x-4">
  <USpinner size="xs" />
  <USpinner size="sm" />
  <USpinner size="md" />
  <USpinner size="lg" />
  <USpinner size="xl" />
</div>`,
          component: () => h('div', { class: 'flex items-center space-x-4' }, [
            h(USpinner, { size: 'xs' }),
            h(USpinner, { size: 'sm' }),
            h(USpinner, { size: 'md' }),
            h(USpinner, { size: 'lg' }),
            h(USpinner, { size: 'xl' })
          ])
        },
        {
          title: 'Spinner Colors',
          description: 'Spinners with different colors',
          code: `<div class="flex items-center space-x-4">
  <USpinner />
  <USpinner color="success" />
  <USpinner color="warning" />
  <USpinner color="error" />
</div>`,
          component: () => h('div', { class: 'flex items-center space-x-4' }, [
            h(USpinner),
            h(USpinner, { color: 'success' }),
            h(USpinner, { color: 'warning' }),
            h(USpinner, { color: 'error' })
          ])
        }
      ]
    },
    props: [
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'Spinner size' },
      { name: 'color', type: "'primary' | 'success' | 'warning' | 'error' | 'gray'", default: "'primary'", description: 'Spinner color' }
    ]
  },

  accordion: {
    component: UAccordion,
    description: 'Collapsible content component for organizing information in expandable sections.',
    examples: {
      basic: [
        {
          title: 'Basic Accordion',
          description: 'Simple accordion with multiple sections',
          code: `<UAccordion :items="[
  {
    title: 'Section 1',
    content: 'Content for section 1. This can be any HTML content.'
  },
  {
    title: 'Section 2', 
    content: 'Content for section 2. Each section can have different content.'
  }
]" />`,
          component: UAccordion,
          props: {
            items: [
              { title: 'Section 1', content: 'Content for section 1. This can be any HTML content.' },
              { title: 'Section 2', content: 'Content for section 2. Each section can have different content.' }
            ]
          }
        }
      ]
    },
    props: [
      { name: 'items', type: 'Array<{title: string, content: string, disabled?: boolean}>', default: '[]', description: 'Array of accordion items' },
      { name: 'multiple', type: 'boolean', default: false, description: 'Allow multiple sections to be open' },
      { name: 'variant', type: "'default' | 'bordered' | 'filled'", default: "'default'", description: 'Accordion styling variant' }
    ],
    events: [
      { name: 'change', payload: 'string | string[]', description: 'Emitted when active sections change' }
    ],
    slots: [
      { name: 'title', props: '{ item, index }', description: 'Custom title template' },
      { name: 'content', props: '{ item, index }', description: 'Custom content template' }
    ]
  },

  chip: {
    component: UChip,
    description: 'Small, interactive elements for tags, filters, or removable items.',
    examples: {
      basic: [
        {
          title: 'Basic Chips',
          description: 'Different chip variants and states',
          code: `<div class="flex space-x-2">
  <UChip>Default</UChip>
  <UChip color="success">Success</UChip>
  <UChip color="warning">Warning</UChip>
  <UChip color="error" closable>Removable</UChip>
</div>`,
          component: () => h('div', { class: 'flex space-x-2' }, [
            h(UChip, {}, () => 'Default'),
            h(UChip, { color: 'success' }, () => 'Success'),
            h(UChip, { color: 'warning' }, () => 'Warning'),
            h(UChip, { color: 'error', closable: true }, () => 'Removable')
          ])
        }
      ]
    },
    props: [
      { name: 'color', type: "'primary' | 'success' | 'warning' | 'error' | 'gray'", default: "'primary'", description: 'Chip color' },
      { name: 'variant', type: "'solid' | 'outline' | 'soft'", default: "'solid'", description: 'Chip variant' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'sm'", description: 'Chip size' },
      { name: 'closable', type: 'boolean', default: false, description: 'Show close button' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Disable chip interaction' }
    ],
    events: [
      { name: 'close', payload: 'void', description: 'Emitted when chip is closed' },
      { name: 'click', payload: 'MouseEvent', description: 'Emitted when chip is clicked' }
    ],
    slots: [
      { name: 'default', description: 'Chip content' },
      { name: 'prefix', description: 'Content before chip text' }
    ]
  },

  rating: {
    component: URating,
    description: 'Star rating component for collecting user feedback and displaying ratings.',
    examples: {
      basic: [
        {
          title: 'Basic Rating',
          description: 'Simple 5-star rating component',
          code: `<URating v-model="rating" />`,
          component: URating,
          props: { modelValue: 3 }
        },
        {
          title: 'Custom Rating',
          description: 'Rating with custom max stars and readonly state',
          code: `<div class="space-y-4">
  <URating :model-value="4" :max="10" readonly />
  <URating :model-value="2.5" :max="5" :precision="0.5" />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(URating, { modelValue: 4, max: 10, readonly: true }),
            h(URating, { modelValue: 2.5, max: 5, precision: 0.5 })
          ])
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'number', default: 0, description: 'Current rating value' },
      { name: 'max', type: 'number', default: 5, description: 'Maximum number of stars' },
      { name: 'precision', type: 'number', default: 1, description: 'Rating precision (0.1, 0.5, or 1)' },
      { name: 'readonly', type: 'boolean', default: false, description: 'Make rating readonly' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Disable rating interaction' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'Size of stars' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'number', description: 'Emitted when rating changes' },
      { name: 'change', payload: 'number', description: 'Emitted when rating is changed' }
    ]
  },

  'color-picker': {
    component: UColorPicker,
    description: 'Color selection component with various input formats and palette options.',
    examples: {
      basic: [
        {
          title: 'Basic Color Picker',
          description: 'Simple color picker with hex input',
          code: `<UColorPicker v-model="color" label="Theme Color" />`,
          component: UColorPicker,
          props: { label: 'Theme Color', modelValue: '#3b82f6' }
        },
        {
          title: 'Color Picker Variants',
          description: 'Different color picker modes',
          code: `<div class="space-y-4">
  <UColorPicker v-model="color1" format="hex" label="Hex Color" />
  <UColorPicker v-model="color2" format="rgb" label="RGB Color" />
  <UColorPicker v-model="color3" format="hsl" label="HSL Color" />
</div>`,
          component: () => h('div', { class: 'space-y-4' }, [
            h(UColorPicker, { modelValue: '#3b82f6', format: 'hex', label: 'Hex Color' }),
            h(UColorPicker, { modelValue: 'rgb(59, 130, 246)', format: 'rgb', label: 'RGB Color' }),
            h(UColorPicker, { modelValue: 'hsl(217, 91%, 60%)', format: 'hsl', label: 'HSL Color' })
          ])
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'string', default: "'#000000'", description: 'Color value' },
      { name: 'format', type: "'hex' | 'rgb' | 'hsl'", default: "'hex'", description: 'Color format' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Color picker label' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Disable color picker' },
      { name: 'palette', type: 'Array<string>', default: 'undefined', description: 'Predefined color palette' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'string', description: 'Emitted when color changes' },
      { name: 'change', payload: 'string', description: 'Emitted when color is changed' }
    ]
  },

  'file-input': {
    component: UFileInput,
    description: 'File upload component with drag-and-drop support and file validation.',
    examples: {
      basic: [
        {
          title: 'Basic File Input',
          description: 'Simple file upload component',
          code: `<UFileInput label="Upload File" accept=".pdf,.doc,.docx" />`,
          component: UFileInput,
          props: { label: 'Upload File', accept: '.pdf,.doc,.docx' }
        },
        {
          title: 'Multiple File Upload',
          description: 'File input allowing multiple files with drag-and-drop',
          code: `<UFileInput 
  label="Upload Images" 
  accept="image/*" 
  multiple 
  drag-drop 
  :max-files="5"
/>`,
          component: UFileInput,
          props: { label: 'Upload Images', accept: 'image/*', multiple: true, dragDrop: true, maxFiles: 5 }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'File | File[]', default: 'undefined', description: 'Selected file(s)' },
      { name: 'accept', type: 'string', default: 'undefined', description: 'Accepted file types' },
      { name: 'multiple', type: 'boolean', default: false, description: 'Allow multiple files' },
      { name: 'dragDrop', type: 'boolean', default: false, description: 'Enable drag and drop' },
      { name: 'maxFiles', type: 'number', default: 'undefined', description: 'Maximum number of files' },
      { name: 'maxSize', type: 'number', default: 'undefined', description: 'Maximum file size in bytes' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Disable file input' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'File | File[]', description: 'Emitted when files change' },
      { name: 'change', payload: 'File | File[]', description: 'Emitted when files are selected' },
      { name: 'error', payload: 'string', description: 'Emitted when validation error occurs' }
    ]
  },

  'data-table': {
    component: UDataTable,
    description: 'Advanced data table with sorting, filtering, pagination, and selection capabilities.',
    examples: {
      basic: [
        {
          title: 'Basic Data Table',
          description: 'Simple table with columns and data',
          code: `<UDataTable 
  :columns="[
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' }
  ]"
  :data="[
    { name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'User' }
  ]"
/>`,
          component: UDataTable,
          props: {
            columns: [
              { key: 'name', label: 'Name', sortable: true },
              { key: 'email', label: 'Email' },
              { key: 'role', label: 'Role' }
            ],
            data: [
              { name: 'John Doe', email: 'john@example.com', role: 'Admin' },
              { name: 'Jane Smith', email: 'jane@example.com', role: 'User' }
            ]
          }
        }
      ]
    },
    props: [
      { name: 'columns', type: 'Array<Column>', default: '[]', description: 'Table column definitions' },
      { name: 'data', type: 'Array<any>', default: '[]', description: 'Table data rows' },
      { name: 'sortBy', type: 'string', default: 'undefined', description: 'Default sort column' },
      { name: 'sortDirection', type: "'asc' | 'desc'", default: "'asc'", description: 'Default sort direction' },
      { name: 'selectable', type: 'boolean', default: false, description: 'Enable row selection' },
      { name: 'loading', type: 'boolean', default: false, description: 'Show loading state' },
      { name: 'emptyText', type: 'string', default: "'No data available'", description: 'Text shown when no data' }
    ],
    events: [
      { name: 'sort', payload: '{ column: string, direction: "asc" | "desc" }', description: 'Emitted when column is sorted' },
      { name: 'select', payload: 'any[]', description: 'Emitted when rows are selected' },
      { name: 'row-click', payload: 'any', description: 'Emitted when row is clicked' }
    ],
    slots: [
      { name: 'header', props: '{ column }', description: 'Custom header cell' },
      { name: 'cell', props: '{ row, column, value }', description: 'Custom table cell' },
      { name: 'empty', description: 'Custom empty state' }
    ]
  },

  'command-palette': {
    component: UCommandPalette,
    description: 'Quick command interface for keyboard-driven navigation and actions.',
    examples: {
      basic: [
        {
          title: 'Basic Command Palette',
          description: 'Command palette with searchable actions',
          code: `<UCommandPalette 
  v-model="showPalette"
  :commands="[
    { id: 'new-file', label: 'New File', icon: 'plus', action: () => {} },
    { id: 'open-file', label: 'Open File', icon: 'folder', action: () => {} },
    { id: 'save', label: 'Save', icon: 'save', shortcut: 'Cmd+S' }
  ]"
/>`,
          component: UCommandPalette,
          props: {
            modelValue: false,
            commands: [
              { id: 'new-file', label: 'New File', icon: 'plus', action: () => {} },
              { id: 'open-file', label: 'Open File', icon: 'folder', action: () => {} },
              { id: 'save', label: 'Save', icon: 'save', shortcut: 'Cmd+S' }
            ]
          }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'boolean', default: false, description: 'Whether palette is open' },
      { name: 'commands', type: 'Array<Command>', default: '[]', description: 'Available commands' },
      { name: 'placeholder', type: 'string', default: "'Type a command...'", description: 'Search placeholder' },
      { name: 'emptyText', type: 'string', default: "'No commands found'", description: 'Text when no results' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'boolean', description: 'Emitted when palette state changes' },
      { name: 'select', payload: 'Command', description: 'Emitted when command is selected' }
    ],
    slots: [
      { name: 'command', props: '{ command }', description: 'Custom command template' },
      { name: 'empty', description: 'Custom empty state' }
    ]
  },

  tree: {
    component: UTree,
    description: 'Hierarchical tree component for displaying nested data structures.',
    examples: {
      basic: [
        {
          title: 'Basic Tree',
          description: 'Simple tree with expandable nodes',
          code: `<UTree :data="[
  {
    id: '1',
    label: 'Root',
    children: [
      { id: '1-1', label: 'Child 1' },
      { id: '1-2', label: 'Child 2', children: [
        { id: '1-2-1', label: 'Grandchild 1' }
      ]}
    ]
  }
]" />`,
          component: UTree,
          props: {
            data: [
              {
                id: '1',
                label: 'Root',
                children: [
                  { id: '1-1', label: 'Child 1' },
                  { id: '1-2', label: 'Child 2', children: [
                    { id: '1-2-1', label: 'Grandchild 1' }
                  ]}
                ]
              }
            ]
          }
        }
      ]
    },
    props: [
      { name: 'data', type: 'Array<TreeNode>', default: '[]', description: 'Tree data structure' },
      { name: 'selectable', type: 'boolean', default: false, description: 'Enable node selection' },
      { name: 'checkable', type: 'boolean', default: false, description: 'Enable node checkboxes' },
      { name: 'expandedKeys', type: 'Array<string>', default: '[]', description: 'Expanded node keys' },
      { name: 'selectedKeys', type: 'Array<string>', default: '[]', description: 'Selected node keys' },
      { name: 'checkedKeys', type: 'Array<string>', default: '[]', description: 'Checked node keys' }
    ],
    events: [
      { name: 'expand', payload: 'string[]', description: 'Emitted when nodes are expanded/collapsed' },
      { name: 'select', payload: 'string[]', description: 'Emitted when nodes are selected' },
      { name: 'check', payload: 'string[]', description: 'Emitted when nodes are checked' },
      { name: 'node-click', payload: 'TreeNode', description: 'Emitted when node is clicked' }
    ],
    slots: [
      { name: 'title', props: '{ node }', description: 'Custom node title' },
      { name: 'icon', props: '{ node }', description: 'Custom node icon' }
    ]
  },

  autocompletes: {
    component: UAutocomplete,
    description: 'A smart search input component with autocomplete functionality, supporting both simple and complex data structures.',
    examples: {
      basic: [
        {
          title: 'Basic Autocomplete',
          description: 'Simple autocomplete with string options',
          code: `<UAutocomplete 
  v-model="value"
  label="Programming Language" 
  placeholder="Search languages..."
  :options="['JavaScript', 'TypeScript', 'Python', 'Java']"
/>`,
          component: UAutocomplete,
          props: { 
            label: 'Programming Language', 
            placeholder: 'Search languages...',
            options: ['JavaScript', 'TypeScript', 'Python', 'Java'],
            modelValue: ''
          }
        }
      ],
      advanced: [
        {
          title: 'Object Options',
          description: 'Autocomplete with object-based options',
          code: `<UAutocomplete 
  v-model="value"
  label="Country" 
  :options="countries"
  option-label="name"
  option-value="code"
/>`,
          component: UAutocomplete,
          props: { 
            label: 'Country',
            options: [
              { name: 'United States', code: 'US' },
              { name: 'United Kingdom', code: 'UK' },
              { name: 'Canada', code: 'CA' }
            ],
            optionLabel: 'name',
            optionValue: 'code',
            modelValue: ''
          }
        },
        {
          title: 'Multiple Selection',
          description: 'Allow multiple values to be selected',
          code: `<UAutocomplete 
  v-model="values"
  label="Skills"
  :options="skills"
  multiple
/>`,
          component: UAutocomplete,
          props: { 
            label: 'Skills',
            options: ['Vue.js', 'React', 'Angular', 'Node.js'],
            multiple: true,
            modelValue: []
          }
        }
      ]
    },
    props: [
      { name: 'modelValue', type: 'any | any[]', default: 'undefined', description: 'The selected value(s)' },
      { name: 'options', type: 'Array<any>', default: '[]', description: 'List of options to search through' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Label text for the autocomplete' },
      { name: 'placeholder', type: 'string', default: 'undefined', description: 'Placeholder text' },
      { name: 'multiple', type: 'boolean', default: false, description: 'Allow multiple selections' },
      { name: 'searchable', type: 'boolean', default: true, description: 'Enable search functionality' },
      { name: 'clearable', type: 'boolean', default: false, description: 'Show clear button' },
      { name: 'disabled', type: 'boolean', default: false, description: 'Whether autocomplete is disabled' },
      { name: 'loading', type: 'boolean', default: false, description: 'Show loading state' },
      { name: 'optionLabel', type: 'string', default: 'undefined', description: 'Property name for option labels' },
      { name: 'optionValue', type: 'string', default: 'undefined', description: 'Property name for option values' },
      { name: 'filterFunction', type: 'Function', default: 'undefined', description: 'Custom filter function' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Input size' },
      { name: 'variant', type: "'default' | 'success' | 'warning' | 'error'", default: "'default'", description: 'Visual variant' }
    ],
    events: [
      { name: 'update:modelValue', payload: 'any | any[]', description: 'Emitted when selection changes' },
      { name: 'search', payload: 'string', description: 'Emitted when user types in search' },
      { name: 'select', payload: 'any', description: 'Emitted when option is selected' },
      { name: 'clear', payload: 'void', description: 'Emitted when selection is cleared' }
    ],
    slots: [
      { name: 'option', props: '{ option, index }', description: 'Custom option template' },
      { name: 'empty', description: 'Content when no options match search' },
      { name: 'loading', description: 'Content shown during loading state' }
    ]
  }

  // Add more components here... This is a starting template
}

// Helper function to get component data
export function getComponentData(componentId: string) {
  return comprehensiveComponentData[componentId]
}

// Export all component IDs
export const allComponentIds = Object.keys(comprehensiveComponentData)