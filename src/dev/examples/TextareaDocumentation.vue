<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
    <!-- Component Header -->
    <div id="overview" class="mb-8">
      <h1 class="text-4xl font-bold mb-4">Textarea</h1>
      <p class="text-gray-600 text-lg leading-relaxed">
        A flexible textarea component for multi-line text input with auto-resize, character counting,
        validation states, and comprehensive styling options.
      </p>
    </div>

    <!-- Installation -->
    <section id="installation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Installation</h2>
      <div class="bg-gray-900 text-white p-4 rounded-lg">
        <pre><code>import { UTextarea } from '@/components'</code></pre>
      </div>
    </section>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Basic Usage</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Simple textarea with label and placeholder</h3>
        <div class="max-w-md">
          <UTextarea
            v-model="basicValue"
            label="Message"
            placeholder="Enter your message here..."
            rows="4"
          />
        </div>
        <div class="mt-3 text-sm text-gray-500">
          Character count: {{ basicValue.length }}
        </div>
      </div>
    </section>

    <!-- Variants -->
    <section id="variants" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Variants</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different visual styles</h3>
        <div class="space-y-6">
          <div>
            <h4 class="text-sm font-medium mb-2">Outline (Default)</h4>
            <UTextarea
              v-model="outlineValue"
              label="Outline Textarea"
              variant="outline"
              placeholder="This is an outline textarea..."
              rows="3"
            />
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Filled</h4>
            <UTextarea
              v-model="filledValue"
              label="Filled Textarea"
              variant="filled"
              placeholder="This is a filled textarea..."
              rows="3"
            />
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Underlined</h4>
            <UTextarea
              v-model="underlinedValue"
              label="Underlined Textarea"
              variant="underlined"
              placeholder="This is an underlined textarea..."
              rows="3"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Sizes -->
    <section id="sizes" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Sizes</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different textarea sizes</h3>
        <div class="space-y-4">
          <div>
            <h4 class="text-sm font-medium mb-2">Small</h4>
            <UTextarea
              v-model="smallValue"
              size="sm"
              label="Small Textarea"
              placeholder="Small size textarea..."
              rows="2"
            />
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Medium (Default)</h4>
            <UTextarea
              v-model="mediumValue"
              size="md"
              label="Medium Textarea"
              placeholder="Medium size textarea..."
              rows="3"
            />
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Large</h4>
            <UTextarea
              v-model="largeValue"
              size="lg"
              label="Large Textarea"
              placeholder="Large size textarea..."
              rows="4"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Colors -->
    <section id="colors" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Colors</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different color themes for focus states</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <UTextarea
              v-model="primaryColor"
              color="primary"
              label="Primary Color"
              placeholder="Primary themed textarea..."
              rows="3"
            />
          </div>
          
          <div>
            <UTextarea
              v-model="secondaryColor"
              color="secondary"
              label="Secondary Color"
              placeholder="Secondary themed textarea..."
              rows="3"
            />
          </div>
          
          <div>
            <UTextarea
              v-model="successColor"
              color="success"
              label="Success Color"
              placeholder="Success themed textarea..."
              rows="3"
            />
          </div>
          
          <div>
            <UTextarea
              v-model="warningColor"
              color="warning"
              label="Warning Color"
              placeholder="Warning themed textarea..."
              rows="3"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- States -->
    <section id="states" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">States</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different textarea states</h3>
        <div class="space-y-4">
          <div>
            <h4 class="text-sm font-medium mb-2">Normal State</h4>
            <UTextarea
              v-model="normalState"
              label="Normal Textarea"
              placeholder="Normal state textarea..."
              rows="2"
            />
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Disabled State</h4>
            <UTextarea
              v-model="disabledState"
              label="Disabled Textarea"
              disabled
              placeholder="This textarea is disabled..."
              rows="2"
            />
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Readonly State</h4>
            <UTextarea
              v-model="readonlyState"
              label="Readonly Textarea"
              readonly
              rows="2"
            />
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Loading State</h4>
            <UTextarea
              v-model="loadingState"
              label="Loading Textarea"
              loading
              placeholder="Loading content..."
              rows="2"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Validation -->
    <section id="validation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Validation</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Validation states with error messages</h3>
        <div class="space-y-4">
          <div>
            <UTextarea
              v-model="requiredValue"
              label="Required Field"
              placeholder="This field is required..."
              required
              :error="!requiredValue.trim() ? 'This field is required' : ''"
              rows="3"
            />
          </div>
          
          <div>
            <UTextarea
              v-model="validValue"
              label="Valid Input"
              placeholder="This input is valid..."
              valid
              helper-text="Great! Your input looks good."
              rows="3"
            />
          </div>
          
          <div>
            <UTextarea
              v-model="errorValue"
              label="Error State"
              placeholder="This field has an error..."
              error="This field contains invalid content"
              rows="3"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Auto-resize -->
    <section id="auto-resize" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Auto-resize</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Textarea that automatically adjusts height</h3>
        <div class="max-w-md">
          <UTextarea
            v-model="autoResizeValue"
            label="Auto-resize Textarea"
            placeholder="Start typing and watch the textarea expand..."
            auto-resize
            :min-rows="3"
            :max-rows="8"
          />
        </div>
        <p class="mt-2 text-sm text-gray-500">
          Min rows: 3, Max rows: 8
        </p>
      </div>
    </section>

    <!-- Character Counter -->
    <section id="character-counter" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Character Counter</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Textarea with character counting</h3>
        <div class="max-w-md space-y-4">
          <UTextarea
            v-model="counterValue"
            label="Tweet Message"
            placeholder="What's happening?"
            :max-length="280"
            show-character-count
            rows="4"
          />
          
          <UTextarea
            v-model="shortCounterValue"
            label="Short Description"
            placeholder="Brief description..."
            :max-length="50"
            show-character-count
            rows="2"
          />
        </div>
      </div>
    </section>

    <!-- API Reference -->
    <section id="api" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">API Reference</h2>
      
      <!-- Props -->
      <div class="mb-8">
        <h3 class="text-lg font-medium mb-4">Props</h3>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse border border-gray-300">
            <thead>
              <tr class="bg-gray-50">
                <th class="border border-gray-300 px-4 py-2 text-left">Prop</th>
                <th class="border border-gray-300 px-4 py-2 text-left">Type</th>
                <th class="border border-gray-300 px-4 py-2 text-left">Default</th>
                <th class="border border-gray-300 px-4 py-2 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">modelValue</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">''</td>
                <td class="border border-gray-300 px-4 py-2">The input value (v-model)</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">label</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Input label text</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">placeholder</td>
                <td class="border border-gray-300 px-4 py-2">string</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Placeholder text</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">rows</td>
                <td class="border border-gray-300 px-4 py-2">number</td>
                <td class="border border-gray-300 px-4 py-2">3</td>
                <td class="border border-gray-300 px-4 py-2">Number of visible rows</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">variant</td>
                <td class="border border-gray-300 px-4 py-2">outline | filled | underlined</td>
                <td class="border border-gray-300 px-4 py-2">outline</td>
                <td class="border border-gray-300 px-4 py-2">Visual style variant</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">size</td>
                <td class="border border-gray-300 px-4 py-2">sm | md | lg</td>
                <td class="border border-gray-300 px-4 py-2">md</td>
                <td class="border border-gray-300 px-4 py-2">Input size</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">color</td>
                <td class="border border-gray-300 px-4 py-2">primary | secondary | success | warning | error</td>
                <td class="border border-gray-300 px-4 py-2">primary</td>
                <td class="border border-gray-300 px-4 py-2">Focus color theme</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">disabled</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Disable the textarea</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">readonly</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Make textarea readonly</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">required</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Mark as required field</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">autoResize</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Auto adjust height based on content</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">minRows</td>
                <td class="border border-gray-300 px-4 py-2">number</td>
                <td class="border border-gray-300 px-4 py-2">1</td>
                <td class="border border-gray-300 px-4 py-2">Minimum rows for auto-resize</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">maxRows</td>
                <td class="border border-gray-300 px-4 py-2">number</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Maximum rows for auto-resize</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">maxLength</td>
                <td class="border border-gray-300 px-4 py-2">number</td>
                <td class="border border-gray-300 px-4 py-2">-</td>
                <td class="border border-gray-300 px-4 py-2">Maximum character length</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">showCharacterCount</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Show character counter</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Events -->
    <section id="events" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Events</h2>
      <div class="overflow-x-auto">
        <table class="w-full border-collapse border border-gray-300">
          <thead>
            <tr class="bg-gray-50">
              <th class="border border-gray-300 px-4 py-2 text-left">Event</th>
              <th class="border border-gray-300 px-4 py-2 text-left">Payload</th>
              <th class="border border-gray-300 px-4 py-2 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">update:modelValue</td>
              <td class="border border-gray-300 px-4 py-2">string</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when input value changes</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">input</td>
              <td class="border border-gray-300 px-4 py-2">InputEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted on input event</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">focus</td>
              <td class="border border-gray-300 px-4 py-2">FocusEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when textarea receives focus</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">blur</td>
              <td class="border border-gray-300 px-4 py-2">FocusEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when textarea loses focus</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">keydown</td>
              <td class="border border-gray-300 px-4 py-2">KeyboardEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted on keydown event</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Slots -->
    <section id="slots" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Slots</h2>
      <div class="overflow-x-auto">
        <table class="w-full border-collapse border border-gray-300">
          <thead>
            <tr class="bg-gray-50">
              <th class="border border-gray-300 px-4 py-2 text-left">Slot</th>
              <th class="border border-gray-300 px-4 py-2 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">prepend</td>
              <td class="border border-gray-300 px-4 py-2">Content to prepend to the textarea</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">append</td>
              <td class="border border-gray-300 px-4 py-2">Content to append to the textarea</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">footer</td>
              <td class="border border-gray-300 px-4 py-2">Content below the textarea (e.g., help text)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Examples -->
    <section id="examples" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Advanced Examples</h2>
      <div class="space-y-8">
        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Comment Form</h3>
          <p class="text-gray-600 mb-4">Real-world comment form with validation</p>
          <div class="max-w-2xl space-y-4">
            <UTextarea
              v-model="commentForm.message"
              label="Comment"
              placeholder="Share your thoughts..."
              :max-length="500"
              show-character-count
              auto-resize
              :min-rows="3"
              :max-rows="6"
              required
              :error="commentError"
            />
            
            <div class="flex justify-between items-center">
              <div class="text-sm text-gray-500">
                {{ 500 - commentForm.message.length }} characters remaining
              </div>
              <button 
                @click="submitComment"
                :disabled="!commentForm.message.trim()"
                class="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Post Comment
              </button>
            </div>
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Rich Text Editor Style</h3>
          <p class="text-gray-600 mb-4">Textarea with formatting toolbar</p>
          <div class="max-w-2xl">
            <div class="border rounded-t-lg p-2 bg-gray-50 flex space-x-2">
              <button class="p-2 hover:bg-gray-200 rounded">B</button>
              <button class="p-2 hover:bg-gray-200 rounded italic">I</button>
              <button class="p-2 hover:bg-gray-200 rounded underline">U</button>
              <div class="border-l mx-2"></div>
              <button class="p-2 hover:bg-gray-200 rounded">•</button>
              <button class="p-2 hover:bg-gray-200 rounded">1.</button>
            </div>
            <UTextarea
              v-model="richTextValue"
              placeholder="Start writing your content..."
              variant="filled"
              auto-resize
              :min-rows="5"
              class="rounded-t-none"
            />
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Code Editor Style</h3>
          <p class="text-gray-600 mb-4">Monospace textarea for code input</p>
          <div class="max-w-2xl">
            <UTextarea
              v-model="codeValue"
              label="JavaScript Code"
              placeholder="// Enter your code here"
              variant="filled"
              rows="8"
              class="font-mono text-sm"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Accessibility -->
    <section id="accessibility" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Accessibility</h2>
      <div class="prose prose-gray max-w-none">
        <ul class="space-y-2">
          <li><strong>ARIA Support:</strong> Proper ARIA attributes and labels</li>
          <li><strong>Keyboard Navigation:</strong> Full keyboard support with Tab, Shift+Tab</li>
          <li><strong>Screen Reader:</strong> Announces label, value, and state changes</li>
          <li><strong>Focus Management:</strong> Clear focus indication</li>
          <li><strong>Label Association:</strong> Proper label-input relationships</li>
          <li><strong>Error Handling:</strong> Error states are announced to screen readers</li>
        </ul>
      </div>
    </section>

    <!-- Best Practices -->
    <section id="best-practices" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Best Practices</h2>
      <div class="prose prose-gray max-w-none">
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <h4 class="font-semibold text-green-700 mb-2">✓ Do</h4>
            <ul class="space-y-1 text-sm">
              <li>Use clear, descriptive labels</li>
              <li>Provide helpful placeholder text</li>
              <li>Use appropriate row heights</li>
              <li>Implement character limits when needed</li>
              <li>Consider auto-resize for dynamic content</li>
              <li>Provide validation feedback</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-red-700 mb-2">✗ Don't</h4>
            <ul class="space-y-1 text-sm">
              <li>Use textarea for single-line input</li>
              <li>Make textareas too small for expected content</li>
              <li>Forget to handle line breaks in processing</li>
              <li>Use vague or missing labels</li>
              <li>Ignore mobile usability</li>
              <li>Skip validation for required fields</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { UTextarea } from '@/index'

// Basic values
const basicValue = ref('This is a sample textarea content that demonstrates the basic functionality.')

// Variant values
const outlineValue = ref('')
const filledValue = ref('')
const underlinedValue = ref('')

// Size values
const smallValue = ref('')
const mediumValue = ref('')
const largeValue = ref('')

// Color values
const primaryColor = ref('')
const secondaryColor = ref('')
const successColor = ref('')
const warningColor = ref('')

// State values
const normalState = ref('')
const disabledState = ref('This content cannot be edited because the textarea is disabled.')
const readonlyState = ref('This content is readonly and cannot be modified by the user.')
const loadingState = ref('')

// Validation values
const requiredValue = ref('')
const validValue = ref('This is a valid input with proper formatting and content.')
const errorValue = ref('This content has validation errors.')

// Feature examples
const autoResizeValue = ref('This textarea will automatically resize as you type more content. Try adding several lines of text to see how it expands.')
const counterValue = ref('Writing a tweet with character counting enabled.')
const shortCounterValue = ref('Brief description')

// Advanced examples
const commentForm = reactive({
  message: ''
})

const richTextValue = ref('')
const codeValue = ref(`function greetUser(name) {
  return \`Hello, \${name}!\`;
}

console.log(greetUser('World'));`)

// Computed properties
const commentError = computed(() => {
  if (!commentForm.message.trim()) {
    return 'Comment is required'
  }
  if (commentForm.message.length > 500) {
    return 'Comment must be 500 characters or less'
  }
  return ''
})

// Methods
function submitComment() {
  if (commentForm.message.trim() && commentForm.message.length <= 500) {
    alert(`Comment submitted: ${commentForm.message}`)
    commentForm.message = ''
  }
}
</script>