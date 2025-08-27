import { markRaw } from 'vue'

// Import example components dynamically
import InputUsageExample from '../examples/sections/InputUsageExample.vue'
import InputSizesExample from '../examples/sections/InputSizesExample.vue'
import InputVariantsExample from '../examples/sections/InputVariantsExample.vue'
import InputColorsExample from '../examples/sections/InputColorsExample.vue'
import InputStatesExample from '../examples/sections/InputStatesExample.vue'
import InputValidationExample from '../examples/sections/InputValidationExample.vue'
import InputAdvancedExample from '../examples/sections/InputAdvancedExample.vue'

import AutocompleteUsageExample from '../examples/sections/AutocompleteUsageExample.vue'
import AutocompleteSizesExample from '../examples/sections/AutocompleteSizesExample.vue'
import AutocompleteVariantsExample from '../examples/sections/AutocompleteVariantsExample.vue'
import AutocompleteColorsExample from '../examples/sections/AutocompleteColorsExample.vue'
import AutocompleteStatesExample from '../examples/sections/AutocompleteStatesExample.vue'
import AutocompleteValidationExample from '../examples/sections/AutocompleteValidationExample.vue'
import AutocompleteAdvancedExample from '../examples/sections/AutocompleteAdvancedExample.vue'

import ButtonUsageExample from '../examples/sections/ButtonUsageExample.vue'
import SelectUsageExample from '../examples/sections/SelectUsageExample.vue'
import BadgeUsageExample from '../examples/sections/BadgeUsageExample.vue'
import TextareaUsageExample from '../examples/sections/TextareaUsageExample.vue'
import CardUsageExample from '../examples/sections/CardUsageExample.vue'
import ModalUsageExample from '../examples/sections/ModalUsageExample.vue'

export interface ComponentConfig {
  name: string
  description: string
  status: 'stable' | 'beta' | 'experimental' | 'deprecated'
  version: string
  props: Array<{
    name: string
    type: string
    default?: string
    required?: boolean
    description: string
  }>
  exampleCount?: number
  events: Array<{
    name: string
    payload: string
    description: string
  }>
  slots: Array<{
    name: string
    props: string[]
    description: string
  }>
  accessibilityFeatures: string[]
  bestPractices: {
    dos: string[]
    donts: string[]
  }
  examples: {
    usage?: any
    sizes?: any
    variants?: any
    colors?: any
    states?: any
    validation?: any
    advanced?: any
  }
}

export const componentConfigurations: Record<string, ComponentConfig> = {
  input: {
    name: 'UInput',
    description: 'A flexible and customizable input component with validation, variants, and accessibility features',
    status: 'stable',
    version: '1.0.0',
    exampleCount: 8,
    props: [
      {
        name: 'modelValue',
        type: 'string | number',
        default: '""',
        description: 'The input value (v-model)'
      },
      {
        name: 'label',
        type: 'string',
        description: 'Input label text'
      },
      {
        name: 'placeholder',
        type: 'string',
        description: 'Placeholder text'
      },
      {
        name: 'type',
        type: 'string',
        default: 'text',
        description: 'HTML input type'
      },
      {
        name: 'size',
        type: 'xs | sm | md | lg | xl',
        default: 'md',
        description: 'Input size'
      },
      {
        name: 'color',
        type: 'primary | success | warning | error | gray',
        default: 'primary',
        description: 'Focus color theme'
      },
      {
        name: 'variant',
        type: 'outline | filled | soft | ghost | solid | text',
        default: 'outline',
        description: 'Visual style variant'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Disable the input'
      },
      {
        name: 'readonly',
        type: 'boolean',
        default: 'false',
        description: 'Make input read-only'
      },
      {
        name: 'clearable',
        type: 'boolean',
        default: 'false',
        description: 'Show clear button'
      },
      {
        name: 'error',
        type: 'string',
        description: 'Error message'
      },
      {
        name: 'hint',
        type: 'string',
        description: 'Helper text'
      }
    ],
    events: [
      {
        name: 'update:modelValue',
        payload: 'string | number',
        description: 'Emitted when value changes'
      },
      {
        name: 'focus',
        payload: 'FocusEvent',
        description: 'Emitted on focus'
      },
      {
        name: 'blur',
        payload: 'FocusEvent',
        description: 'Emitted on blur'
      }
    ],
    slots: [
      {
        name: 'leading',
        props: [],
        description: 'Content before input'
      },
      {
        name: 'trailing',
        props: [],
        description: 'Content after input'
      }
    ],
    accessibilityFeatures: [
      'Proper ARIA labels',
      'Keyboard navigation',
      'Screen reader support',
      'Focus management',
      'Error announcements'
    ],
    bestPractices: {
      dos: [
        'Use descriptive labels',
        'Provide helpful placeholders',
        'Show clear error messages',
        'Use appropriate input types'
      ],
      donts: [
        'Use placeholder as label',
        'Make errors too technical',
        'Disable validation feedback',
        'Override focus styles'
      ]
    },
    examples: {
      usage: markRaw(InputUsageExample),
      sizes: markRaw(InputSizesExample),
      variants: markRaw(InputVariantsExample),
      colors: markRaw(InputColorsExample),
      states: markRaw(InputStatesExample),
      validation: markRaw(InputValidationExample),
      advanced: markRaw(InputUsageExample)
    }
  },

  autocomplete: {
    name: 'UAutocomplete',
    description: 'An intelligent autocomplete component with search, filtering, and multiple selection',
    status: 'stable',
    version: '1.0.0',
    exampleCount: 6,
    props: [
      {
        name: 'modelValue',
        type: 'any | any[]',
        description: 'Selected value(s)'
      },
      {
        name: 'options',
        type: 'any[]',
        default: '[]',
        description: 'Array of options'
      },
      {
        name: 'multiple',
        type: 'boolean',
        default: 'false',
        description: 'Allow multiple selections'
      },
      {
        name: 'searchable',
        type: 'boolean',
        default: 'true',
        description: 'Enable search'
      },
      {
        name: 'chips',
        type: 'boolean',
        default: 'false',
        description: 'Show selections as chips'
      },
      {
        name: 'size',
        type: 'xs | sm | md | lg | xl',
        default: 'md',
        description: 'Component size'
      },
      {
        name: 'color',
        type: 'primary | success | warning | error | gray',
        default: 'primary',
        description: 'Color theme'
      },
      {
        name: 'variant',
        type: 'outline | filled | soft | ghost | solid | text',
        default: 'outline',
        description: 'Visual variant'
      }
    ],
    events: [
      {
        name: 'update:modelValue',
        payload: 'any | any[]',
        description: 'Selection change'
      },
      {
        name: 'search',
        payload: 'string',
        description: 'Search query change'
      },
      {
        name: 'select',
        payload: 'any',
        description: 'Option selected'
      }
    ],
    slots: [
      {
        name: 'option',
        props: ['option', 'index', 'selected'],
        description: 'Custom option template'
      },
      {
        name: 'chip',
        props: ['option', 'index'],
        description: 'Custom chip template'
      },
      {
        name: 'no-results',
        props: [],
        description: 'No results message'
      }
    ],
    accessibilityFeatures: [
      'ARIA combobox',
      'Keyboard navigation',
      'Screen reader support',
      'Focus management'
    ],
    bestPractices: {
      dos: [
        'Use descriptive labels',
        'Implement loading states',
        'Handle empty states',
        'Test keyboard navigation'
      ],
      donts: [
        'Load too many options',
        'Make search too restrictive',
        'Override accessibility',
        'Forget error handling'
      ]
    },
    examples: {
      usage: markRaw(AutocompleteUsageExample),
      sizes: markRaw(AutocompleteSizesExample),
      variants: markRaw(AutocompleteVariantsExample),
      colors: markRaw(AutocompleteColorsExample),
      states: markRaw(AutocompleteStatesExample),
      validation: markRaw(AutocompleteValidationExample),
      advanced: markRaw(AutocompleteUsageExample)
    }
  },

  button: {
    name: 'UButton',
    description: 'A versatile button component with multiple variants, sizes, and states',
    status: 'stable',
    version: '1.0.0',
    exampleCount: 5,
    props: [
      {
        name: 'variant',
        type: 'solid | outline | ghost | soft | text',
        default: 'solid',
        description: 'Button style variant'
      },
      {
        name: 'color',
        type: 'primary | success | warning | error | gray',
        default: 'primary',
        description: 'Button color'
      },
      {
        name: 'size',
        type: 'xs | sm | md | lg | xl',
        default: 'md',
        description: 'Button size'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Disable button'
      },
      {
        name: 'loading',
        type: 'boolean',
        default: 'false',
        description: 'Show loading state'
      },
      {
        name: 'block',
        type: 'boolean',
        default: 'false',
        description: 'Full width button'
      },
      {
        name: 'pill',
        type: 'boolean',
        default: 'false',
        description: 'Pill-shaped button'
      },
      {
        name: 'icon',
        type: 'boolean',
        default: 'false',
        description: 'Icon-only button'
      }
    ],
    events: [
      {
        name: 'click',
        payload: 'MouseEvent',
        description: 'Button click event'
      }
    ],
    slots: [
      {
        name: 'default',
        props: [],
        description: 'Button content'
      },
      {
        name: 'leading',
        props: [],
        description: 'Content before text'
      },
      {
        name: 'trailing',
        props: [],
        description: 'Content after text'
      }
    ],
    accessibilityFeatures: [
      'Keyboard interaction',
      'ARIA attributes',
      'Focus management',
      'Loading announcements'
    ],
    bestPractices: {
      dos: [
        'Use appropriate variants',
        'Provide loading feedback',
        'Use consistent sizing',
        'Handle disabled states'
      ],
      donts: [
        'Disable without reason',
        'Use wrong semantic element',
        'Override focus styles',
        'Forget loading states'
      ]
    },
    examples: {
      advanced: markRaw(ButtonUsageExample)
    }
  },

  select: {
    name: 'USelect',
    description: 'A customizable select component with search and multiple selection',
    status: 'stable',
    version: '1.0.0',
    exampleCount: 4,
    props: [
      {
        name: 'modelValue',
        type: 'any | any[]',
        description: 'Selected value(s)'
      },
      {
        name: 'options',
        type: 'SelectOption[] | string[] | number[]',
        default: '[]',
        description: 'Available options'
      },
      {
        name: 'multiple',
        type: 'boolean',
        default: 'false',
        description: 'Allow multiple selection'
      },
      {
        name: 'searchable',
        type: 'boolean',
        default: 'false',
        description: 'Enable search'
      },
      {
        name: 'size',
        type: 'xs | sm | md | lg | xl',
        default: 'md',
        description: 'Component size'
      },
      {
        name: 'color',
        type: 'primary | success | warning | error | gray',
        default: 'primary',
        description: 'Color theme'
      },
      {
        name: 'variant',
        type: 'outline | filled | soft | ghost | solid | text',
        default: 'outline',
        description: 'Visual variant'
      }
    ],
    events: [
      {
        name: 'update:modelValue',
        payload: 'any | any[]',
        description: 'Value change'
      },
      {
        name: 'change',
        payload: 'any | any[]',
        description: 'Selection change'
      }
    ],
    slots: [
      {
        name: 'option',
        props: ['option', 'selected'],
        description: 'Custom option'
      },
      {
        name: 'prepend',
        props: [],
        description: 'Prepend content'
      },
      {
        name: 'append',
        props: [],
        description: 'Append content'
      }
    ],
    accessibilityFeatures: [
      'ARIA listbox',
      'Keyboard navigation',
      'Screen reader support'
    ],
    bestPractices: {
      dos: [
        'Use clear labels',
        'Group related options',
        'Provide search for long lists',
        'Handle empty states'
      ],
      donts: [
        'Have too many options',
        'Use for binary choices',
        'Forget keyboard support',
        'Override native behavior'
      ]
    },
    examples: {
      advanced: markRaw(SelectUsageExample)
    }
  },

  card: {
    name: 'UCard',
    description: 'A flexible container component with header, content, and footer sections',
    status: 'stable',
    version: '1.0.0',
    exampleCount: 3,
    props: [
      {
        name: 'elevated',
        type: 'boolean',
        default: 'false',
        description: 'Add elevation shadow'
      },
      {
        name: 'outlined',
        type: 'boolean',
        default: 'false',
        description: 'Add border outline'
      },
      {
        name: 'flat',
        type: 'boolean',
        default: 'false',
        description: 'Remove shadows and borders'
      }
    ],
    events: [],
    slots: [
      {
        name: 'header',
        props: [],
        description: 'Card header content'
      },
      {
        name: 'default',
        props: [],
        description: 'Main card content'
      },
      {
        name: 'footer',
        props: [],
        description: 'Card footer content'
      }
    ],
    accessibilityFeatures: [
      'Semantic HTML',
      'Proper heading hierarchy',
      'Focus management'
    ],
    bestPractices: {
      dos: [
        'Use for grouping content',
        'Maintain consistent spacing',
        'Use appropriate variants',
        'Include relevant actions'
      ],
      donts: [
        'Nest cards unnecessarily',
        'Overuse elevation',
        'Mix card styles',
        'Forget responsive design'
      ]
    },
    examples: {
      advanced: markRaw(CardUsageExample)
    }
  },

  modal: {
    name: 'UModal',
    description: 'A modal dialog component for focused user interactions',
    status: 'stable',
    version: '1.0.0',
    props: [
      {
        name: 'modelValue',
        type: 'boolean',
        default: 'false',
        description: 'Show/hide modal'
      },
      {
        name: 'size',
        type: 'sm | md | lg | xl | full',
        default: 'md',
        description: 'Modal size'
      },
      {
        name: 'persistent',
        type: 'boolean',
        default: 'false',
        description: 'Prevent closing on outside click'
      },
      {
        name: 'scrollable',
        type: 'boolean',
        default: 'false',
        description: 'Make content scrollable'
      }
    ],
    events: [
      {
        name: 'update:modelValue',
        payload: 'boolean',
        description: 'Modal visibility change'
      },
      {
        name: 'close',
        payload: 'void',
        description: 'Modal close event'
      }
    ],
    slots: [
      {
        name: 'header',
        props: [],
        description: 'Modal header'
      },
      {
        name: 'default',
        props: [],
        description: 'Modal content'
      },
      {
        name: 'footer',
        props: [],
        description: 'Modal footer'
      }
    ],
    accessibilityFeatures: [
      'Focus trap',
      'Escape key handling',
      'ARIA attributes',
      'Screen reader support'
    ],
    bestPractices: {
      dos: [
        'Use for important actions',
        'Provide clear actions',
        'Handle escape key',
        'Maintain focus trap'
      ],
      donts: [
        'Nest modals',
        'Use for simple messages',
        'Forget backdrop',
        'Disable accessibility'
      ]
    },
    examples: {
      advanced: markRaw(ModalUsageExample)
    }
  },

  checkbox: {
    name: 'UCheckbox',
    description: 'A checkbox input component with label and validation support',
    status: 'stable',
    version: '1.0.0',
    props: [
      {
        name: 'modelValue',
        type: 'boolean | array',
        default: 'false',
        description: 'Checked state'
      },
      {
        name: 'value',
        type: 'any',
        description: 'Value when checked'
      },
      {
        name: 'label',
        type: 'string',
        description: 'Checkbox label'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Disable checkbox'
      },
      {
        name: 'indeterminate',
        type: 'boolean',
        default: 'false',
        description: 'Indeterminate state'
      }
    ],
    events: [
      {
        name: 'update:modelValue',
        payload: 'boolean | array',
        description: 'Value change'
      }
    ],
    slots: [
      {
        name: 'label',
        props: [],
        description: 'Custom label'
      }
    ],
    accessibilityFeatures: [
      'Keyboard support',
      'ARIA attributes',
      'Label association'
    ],
    bestPractices: {
      dos: [
        'Use clear labels',
        'Group related options',
        'Handle indeterminate state',
        'Provide visual feedback'
      ],
      donts: [
        'Use for single choice',
        'Hide labels',
        'Disable without reason',
        'Forget validation'
      ]
    },
    examples: {}
  },

  radio: {
    name: 'URadio',
    description: 'A radio button component for single selection from multiple options',
    status: 'stable',
    version: '1.0.0',
    props: [
      {
        name: 'modelValue',
        type: 'any',
        description: 'Selected value'
      },
      {
        name: 'value',
        type: 'any',
        description: 'Radio value'
      },
      {
        name: 'label',
        type: 'string',
        description: 'Radio label'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Disable radio'
      }
    ],
    events: [
      {
        name: 'update:modelValue',
        payload: 'any',
        description: 'Value change'
      }
    ],
    slots: [
      {
        name: 'label',
        props: [],
        description: 'Custom label'
      }
    ],
    accessibilityFeatures: [
      'Keyboard navigation',
      'ARIA attributes',
      'Group management'
    ],
    bestPractices: {
      dos: [
        'Group related options',
        'Use for single choice',
        'Provide clear labels',
        'Set default selection'
      ],
      donts: [
        'Use for multiple choice',
        'Mix with checkboxes',
        'Have too many options',
        'Forget group name'
      ]
    },
    examples: {}
  },

  toggle: {
    name: 'UToggle',
    description: 'A toggle switch component for binary choices',
    status: 'stable',
    version: '1.0.0',
    props: [
      {
        name: 'modelValue',
        type: 'boolean',
        default: 'false',
        description: 'Toggle state'
      },
      {
        name: 'label',
        type: 'string',
        description: 'Toggle label'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Disable toggle'
      },
      {
        name: 'size',
        type: 'sm | md | lg',
        default: 'md',
        description: 'Toggle size'
      }
    ],
    events: [
      {
        name: 'update:modelValue',
        payload: 'boolean',
        description: 'State change'
      }
    ],
    slots: [],
    accessibilityFeatures: [
      'ARIA switch role',
      'Keyboard support',
      'State announcements'
    ],
    bestPractices: {
      dos: [
        'Use for on/off states',
        'Provide immediate feedback',
        'Use clear labels',
        'Show current state'
      ],
      donts: [
        'Use for multiple options',
        'Hide state',
        'Use ambiguous labels',
        'Delay feedback'
      ]
    },
    examples: {}
  },

  badge: {
    name: 'UBadge',
    description: 'A badge component for displaying status, counts, or labels',
    status: 'stable',
    version: '1.0.0',
    props: [
      {
        name: 'color',
        type: 'primary | success | warning | error | gray',
        default: 'primary',
        description: 'Badge color'
      },
      {
        name: 'variant',
        type: 'solid | outline | soft',
        default: 'solid',
        description: 'Badge variant'
      },
      {
        name: 'size',
        type: 'xs | sm | md | lg',
        default: 'md',
        description: 'Badge size'
      },
      {
        name: 'pill',
        type: 'boolean',
        default: 'false',
        description: 'Pill-shaped badge'
      },
      {
        name: 'dot',
        type: 'boolean',
        default: 'false',
        description: 'Show as dot only'
      }
    ],
    events: [],
    slots: [
      {
        name: 'default',
        props: [],
        description: 'Badge content'
      }
    ],
    accessibilityFeatures: [
      'Semantic HTML',
      'Color contrast',
      'Screen reader support'
    ],
    bestPractices: {
      dos: [
        'Use appropriate colors',
        'Keep text concise',
        'Use for status indication',
        'Maintain consistency'
      ],
      donts: [
        'Use too many badges',
        'Make interactive',
        'Use long text',
        'Mix styles'
      ]
    },
    examples: {
      advanced: markRaw(BadgeUsageExample)
    }
  },

  textarea: {
    name: 'UTextarea',
    description: 'A flexible textarea component with auto-resize, character counting, and validation',
    status: 'stable',
    version: '1.0.0',
    exampleCount: 4,
    props: [
      {
        name: 'modelValue',
        type: 'string',
        default: '""',
        description: 'The textarea value (v-model)'
      },
      {
        name: 'placeholder',
        type: 'string',
        description: 'Placeholder text'
      },
      {
        name: 'size',
        type: 'xs | sm | md | lg | xl',
        default: 'md',
        description: 'Textarea size'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Disable the textarea'
      },
      {
        name: 'readonly',
        type: 'boolean',
        default: 'false',
        description: 'Make textarea read-only'
      },
      {
        name: 'autoResize',
        type: 'boolean',
        default: 'false',
        description: 'Auto-resize based on content'
      },
      {
        name: 'rows',
        type: 'number',
        default: '3',
        description: 'Number of rows'
      },
      {
        name: 'minRows',
        type: 'number',
        default: '3',
        description: 'Minimum rows when auto-resizing'
      },
      {
        name: 'maxRows',
        type: 'number',
        default: '10',
        description: 'Maximum rows when auto-resizing'
      },
      {
        name: 'maxLength',
        type: 'number',
        description: 'Maximum character length'
      },
      {
        name: 'showCounter',
        type: 'boolean',
        default: 'false',
        description: 'Show character counter'
      },
      {
        name: 'error',
        type: 'string',
        description: 'Error message'
      },
      {
        name: 'hint',
        type: 'string',
        description: 'Helper text'
      }
    ],
    events: [
      {
        name: 'update:modelValue',
        payload: 'string',
        description: 'Emitted when value changes'
      },
      {
        name: 'focus',
        payload: 'FocusEvent',
        description: 'Emitted on focus'
      },
      {
        name: 'blur',
        payload: 'FocusEvent',
        description: 'Emitted on blur'
      }
    ],
    slots: [],
    accessibilityFeatures: [
      'Proper ARIA labels',
      'Keyboard navigation',
      'Screen reader support',
      'Focus management',
      'Character limit announcements'
    ],
    bestPractices: {
      dos: [
        'Use auto-resize for dynamic content',
        'Provide character limits for user guidance',
        'Show helpful placeholder text',
        'Use appropriate sizing for context'
      ],
      donts: [
        'Make textareas too small for expected content',
        'Forget to validate long text inputs',
        'Hide character counters when needed',
        'Use textareas for single-line input'
      ]
    },
    examples: {
      advanced: markRaw(TextareaUsageExample)
    }
  },

  // Default configuration for unknown components
  default: {
    name: 'Component',
    description: 'Component documentation',
    status: 'experimental',
    version: '0.1.0',
    props: [],
    events: [],
    slots: [],
    accessibilityFeatures: [],
    bestPractices: {
      dos: [],
      donts: []
    },
    examples: {}
  }
}