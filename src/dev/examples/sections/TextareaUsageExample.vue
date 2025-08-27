<template>
  <div class="space-y-8">
    <!-- Basic Usage -->
    <ComponentExample
      title="Basic Usage"
      description="Simple textarea with different configurations"
      :code="basicCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Basic Textarea</label>
          <UTextarea
            v-model="basicValue"
            placeholder="Enter your message..."
            :rows="4"
          />
          <p class="text-sm text-gray-600 mt-2">Characters: <code class="bg-gray-100 px-2 py-1 rounded">{{ basicValue?.length || 0 }}</code></p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">With Character Counter</label>
          <UTextarea
            v-model="counterValue"
            placeholder="Type something..."
            :rows="4"
            :max-length="200"
            show-counter
          />
          <p class="text-sm text-gray-600 mt-2">Content: <code class="bg-gray-100 px-2 py-1 rounded">{{ counterValue || 'empty' }}</code></p>
        </div>
      </div>
    </ComponentExample>

    <!-- Interactive Demo -->
    <ComponentExample
      title="Interactive Demo"
      description="Explore different textarea configurations"
      :code="interactiveCode"
    >
      <div class="space-y-6">
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">{{ demoLabel }}</label>
              <UTextarea
                v-model="demoValue"
                :placeholder="demoPlaceholder"
                :size="selectedSize"
                :disabled="isDisabled"
                :readonly="isReadonly"
                :auto-resize="isAutoResize"
                :rows="selectedRows"
                :min-rows="minRows"
                :max-rows="maxRows"
                :max-length="hasMaxLength ? maxLengthValue : undefined"
                :show-counter="showCounter"
                :error="showError ? 'This field has an error' : ''"
                :hint="showHint ? 'This is a helpful hint' : ''"
              />
            </div>
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Size</label>
                  <select v-model="selectedSize" class="w-full border border-gray-300 rounded-md px-3 py-2">
                    <option value="xs">XS</option>
                    <option value="sm">SM</option>
                    <option value="md">MD</option>
                    <option value="lg">LG</option>
                    <option value="xl">XL</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Rows</label>
                  <select v-model="selectedRows" class="w-full border border-gray-300 rounded-md px-3 py-2">
                    <option :value="2">2</option>
                    <option :value="3">3</option>
                    <option :value="4">4</option>
                    <option :value="5">5</option>
                    <option :value="6">6</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Min Rows</label>
                  <input v-model.number="minRows" type="number" min="1" max="10" class="w-full border border-gray-300 rounded-md px-3 py-2">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Max Rows</label>
                  <input v-model.number="maxRows" type="number" min="1" max="20" class="w-full border border-gray-300 rounded-md px-3 py-2">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Max Length</label>
                  <input v-model.number="maxLengthValue" :disabled="!hasMaxLength" type="number" min="10" max="1000" class="w-full border border-gray-300 rounded-md px-3 py-2">
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <label class="flex items-center">
                  <input type="checkbox" v-model="isDisabled" class="mr-2">
                  <span class="text-sm">Disabled</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isReadonly" class="mr-2">
                  <span class="text-sm">Readonly</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isAutoResize" class="mr-2">
                  <span class="text-sm">Auto Resize</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="hasMaxLength" class="mr-2">
                  <span class="text-sm">Max Length</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showCounter" class="mr-2">
                  <span class="text-sm">Show Counter</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showError" class="mr-2">
                  <span class="text-sm">Show Error</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showHint" class="mr-2">
                  <span class="text-sm">Show Hint</span>
                </label>
              </div>
            </div>
          </div>
          <div class="mt-4 p-4 bg-gray-50 rounded-lg">
            <p class="text-sm font-medium text-gray-700 mb-2">Current State:</p>
            <div class="grid grid-cols-3 gap-4 text-sm">
              <div>Length: <code class="bg-white px-2 py-1 rounded">{{ demoValue?.length || 0 }}</code></div>
              <div>Size: <code class="bg-white px-2 py-1 rounded">{{ selectedSize }}</code></div>
              <div>Auto Resize: <code class="bg-white px-2 py-1 rounded">{{ isAutoResize }}</code></div>
            </div>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Real-world Examples -->
    <ComponentExample
      title="Real-world Examples"
      description="Common textarea patterns and use cases"
      :code="realWorldCode"
    >
      <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <!-- Feedback Form -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Feedback Form</h4>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                What did you think about our service?
                <span class="text-red-500">*</span>
              </label>
              <UTextarea
                v-model="feedbackMessage"
                placeholder="Share your thoughts and experiences..."
                :rows="4"
                :max-length="500"
                show-counter
                :error="feedbackError"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Suggestions for improvement (optional)
              </label>
              <UTextarea
                v-model="suggestionMessage"
                placeholder="Any suggestions to help us improve?"
                :rows="3"
                :max-length="300"
                show-counter
                hint="Help us serve you better"
              />
            </div>
            <button 
              @click="submitFeedback"
              :disabled="!feedbackMessage.trim()"
              class="w-full px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Submit Feedback
            </button>
            <p v-if="feedbackStatus" class="text-sm text-green-600">{{ feedbackStatus }}</p>
          </div>
        </div>

        <!-- Code Editor -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Code Snippet Editor</h4>
          <div class="space-y-4">
            <div class="flex items-center space-x-4">
              <label class="flex items-center">
                <input type="radio" v-model="codeLanguage" value="javascript" class="mr-2">
                <span class="text-sm">JavaScript</span>
              </label>
              <label class="flex items-center">
                <input type="radio" v-model="codeLanguage" value="python" class="mr-2">
                <span class="text-sm">Python</span>
              </label>
              <label class="flex items-center">
                <input type="radio" v-model="codeLanguage" value="css" class="mr-2">
                <span class="text-sm">CSS</span>
              </label>
            </div>
            <UTextarea
              v-model="codeContent"
              :placeholder="codePlaceholder"
              :rows="8"
              auto-resize
              :min-rows="6"
              :max-rows="15"
              show-counter
              class="font-mono"
            />
            <div class="flex items-center justify-between">
              <button 
                @click="formatCode"
                class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
              >
                Format Code
              </button>
              <button 
                @click="copyCode"
                class="px-3 py-1 text-sm bg-primary-100 text-primary-700 rounded hover:bg-primary-200 transition-colors"
              >
                Copy Code
              </button>
            </div>
            <p v-if="codeMessage" class="text-sm text-primary-600">{{ codeMessage }}</p>
          </div>
        </div>

        <!-- Comment System -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Comment Thread</h4>
          <div class="space-y-4">
            <!-- Existing Comments -->
            <div class="space-y-3">
              <div v-for="comment in comments" :key="comment.id" class="border-l-4 border-gray-200 pl-4">
                <div class="flex items-center space-x-2 mb-1">
                  <span class="text-sm font-medium text-gray-900">{{ comment.author }}</span>
                  <span class="text-xs text-gray-500">{{ comment.time }}</span>
                </div>
                <p class="text-sm text-gray-700">{{ comment.content }}</p>
              </div>
            </div>
            
            <!-- Add Comment -->
            <div class="border-t pt-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Add a comment
              </label>
              <UTextarea
                v-model="newComment"
                placeholder="Write your comment..."
                :rows="3"
                auto-resize
                :min-rows="2"
                :max-rows="6"
                :max-length="1000"
                show-counter
              />
              <div class="flex items-center justify-between mt-2">
                <div class="flex items-center space-x-2">
                  <label class="flex items-center">
                    <input type="checkbox" v-model="isAnonymous" class="mr-2">
                    <span class="text-sm text-gray-600">Post anonymously</span>
                  </label>
                </div>
                <button 
                  @click="addComment"
                  :disabled="!newComment.trim()"
                  class="px-4 py-2 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Post Comment
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Message Composer -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Message Composer</h4>
          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">To</label>
                <input 
                  v-model="messageTo"
                  placeholder="recipient@example.com" 
                  class="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                >
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input 
                  v-model="messageSubject"
                  placeholder="Message subject" 
                  class="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                >
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <UTextarea
                v-model="messageBody"
                placeholder="Type your message here..."
                :rows="6"
                auto-resize
                :min-rows="4"
                :max-rows="12"
                :max-length="2000"
                show-counter
              />
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <label class="flex items-center">
                  <input type="checkbox" v-model="isUrgent" class="mr-2">
                  <span class="text-sm text-gray-600">Mark as urgent</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="requestReceipt" class="mr-2">
                  <span class="text-sm text-gray-600">Request read receipt</span>
                </label>
              </div>
              <div class="flex space-x-2">
                <button 
                  @click="saveDraft"
                  class="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors"
                >
                  Save Draft
                </button>
                <button 
                  @click="sendMessage"
                  :disabled="!messageBody.trim() || !messageTo.trim()"
                  class="px-4 py-2 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Send Message
                </button>
              </div>
            </div>
            <p v-if="messageStatus" :class="['text-sm', messageStatus.includes('Error') ? 'text-red-600' : 'text-green-600']">{{ messageStatus }}</p>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Size Variations -->
    <ComponentExample
      title="Size Variations"
      description="Different textarea sizes for various use cases"
      :code="sizeCode"
    >
      <div class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Extra Small (XS)</label>
            <UTextarea
              v-model="xsValue"
              size="xs"
              placeholder="XS textarea..."
              :rows="2"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Small (SM)</label>
            <UTextarea
              v-model="smValue"
              size="sm"
              placeholder="Small textarea..."
              :rows="3"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Medium (MD)</label>
            <UTextarea
              v-model="mdValue"
              size="md"
              placeholder="Medium textarea..."
              :rows="3"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Large (LG)</label>
            <UTextarea
              v-model="lgValue"
              size="lg"
              placeholder="Large textarea..."
              :rows="4"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Extra Large (XL)</label>
            <UTextarea
              v-model="xlValue"
              size="xl"
              placeholder="XL textarea..."
              :rows="4"
            />
          </div>
        </div>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UTextarea } from '@/index'

// Basic examples
const basicValue = ref('')
const counterValue = ref('')

// Interactive demo
const demoValue = ref('')
const selectedSize = ref('md')
const selectedRows = ref(4)
const minRows = ref(2)
const maxRows = ref(8)
const maxLengthValue = ref(200)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isAutoResize = ref(false)
const hasMaxLength = ref(false)
const showCounter = ref(false)
const showError = ref(false)
const showHint = ref(true)

const demoLabel = computed(() => `${selectedSize.value.toUpperCase()} Textarea Demo`)
const demoPlaceholder = computed(() => `Type something in this ${selectedSize.value} textarea...`)

// Real-world examples
const feedbackMessage = ref('')
const suggestionMessage = ref('')
const feedbackError = ref('')
const feedbackStatus = ref('')

const codeLanguage = ref('javascript')
const codeContent = ref('')
const codeMessage = ref('')

const newComment = ref('')
const isAnonymous = ref(false)
const comments = ref([
  { id: 1, author: 'John Doe', content: 'This looks great! Really appreciate the attention to detail.', time: '2 hours ago' },
  { id: 2, author: 'Jane Smith', content: 'Could we consider adding a darker color scheme option?', time: '1 hour ago' },
  { id: 3, author: 'Bob Johnson', content: 'The auto-resize feature works perfectly. Nice work!', time: '30 minutes ago' }
])

const messageTo = ref('')
const messageSubject = ref('')
const messageBody = ref('')
const isUrgent = ref(false)
const requestReceipt = ref(false)
const messageStatus = ref('')

// Size variations
const xsValue = ref('')
const smValue = ref('')
const mdValue = ref('')
const lgValue = ref('')
const xlValue = ref('')

const codePlaceholder = computed(() => {
  const placeholders = {
    javascript: 'function example() {\n  console.log("Hello, World!");\n}',
    python: 'def example():\n    print("Hello, World!")',
    css: '.example {\n  color: #333;\n  font-size: 16px;\n}'
  }
  return placeholders[codeLanguage.value] || 'Enter your code here...'
})

function submitFeedback() {
  if (!feedbackMessage.value.trim()) {
    feedbackError.value = 'Feedback is required'
    return
  }
  
  feedbackError.value = ''
  feedbackStatus.value = 'Feedback submitted successfully! Thank you.'
  
  // Reset after success
  setTimeout(() => {
    feedbackMessage.value = ''
    suggestionMessage.value = ''
    feedbackStatus.value = ''
  }, 3000)
}

function formatCode() {
  // Simple formatting simulation
  if (codeContent.value) {
    codeMessage.value = 'Code formatted!'
    setTimeout(() => {
      codeMessage.value = ''
    }, 2000)
  }
}

function copyCode() {
  if (codeContent.value) {
    navigator.clipboard.writeText(codeContent.value).then(() => {
      codeMessage.value = 'Code copied to clipboard!'
      setTimeout(() => {
        codeMessage.value = ''
      }, 2000)
    })
  }
}

function addComment() {
  if (newComment.value.trim()) {
    const author = isAnonymous.value ? 'Anonymous' : 'You'
    comments.value.push({
      id: Date.now(),
      author,
      content: newComment.value.trim(),
      time: 'Just now'
    })
    newComment.value = ''
    isAnonymous.value = false
  }
}

function saveDraft() {
  messageStatus.value = 'Draft saved successfully'
  setTimeout(() => {
    messageStatus.value = ''
  }, 2000)
}

function sendMessage() {
  if (!messageBody.value.trim() || !messageTo.value.trim()) {
    messageStatus.value = 'Error: Please fill in required fields'
    return
  }
  
  messageStatus.value = 'Message sent successfully!'
  
  // Reset form
  setTimeout(() => {
    messageTo.value = ''
    messageSubject.value = ''
    messageBody.value = ''
    isUrgent.value = false
    requestReceipt.value = false
    messageStatus.value = ''
  }, 3000)
}

// Code examples
const basicCode = `<UTextarea
  v-model="message"
  placeholder="Enter your message..."
  :rows="4"
/>

<UTextarea
  v-model="content"
  placeholder="Type something..."
  :max-length="200"
  show-counter
/>`

const interactiveCode = `<UTextarea
  v-model="value"
  :placeholder="placeholder"
  :size="size"
  :disabled="disabled"
  :readonly="readonly"
  :auto-resize="autoResize"
  :rows="rows"
  :min-rows="minRows"
  :max-rows="maxRows"
  :max-length="maxLength"
  :show-counter="showCounter"
  :error="error"
  :hint="hint"
/>`

const realWorldCode = `<!-- Feedback Form -->
<UTextarea
  v-model="feedback"
  placeholder="Share your thoughts..."
  :rows="4"
  :max-length="500"
  show-counter
  :error="error"
/>

<!-- Auto-resizing Code Editor -->
<UTextarea
  v-model="code"
  placeholder="Enter your code..."
  auto-resize
  :min-rows="6"
  :max-rows="15"
  show-counter
  class="font-mono"
/>

<!-- Comment System -->
<UTextarea
  v-model="comment"
  placeholder="Write your comment..."
  auto-resize
  :min-rows="2"
  :max-rows="6"
  :max-length="1000"
  show-counter
/>

<!-- Message Composer -->
<UTextarea
  v-model="message"
  placeholder="Type your message..."
  :rows="6"
  auto-resize
  :min-rows="4"
  :max-rows="12"
  :max-length="2000"
  show-counter
/>`

const sizeCode = `<UTextarea size="xs" placeholder="Extra small..." :rows="2" />
<UTextarea size="sm" placeholder="Small..." :rows="3" />
<UTextarea size="md" placeholder="Medium..." :rows="3" />
<UTextarea size="lg" placeholder="Large..." :rows="4" />
<UTextarea size="xl" placeholder="Extra large..." :rows="4" />`
</script>