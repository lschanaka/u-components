<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
    <!-- Component Header -->
    <div id="overview" class="mb-8">
      <h1 class="text-4xl font-bold mb-4">Badge</h1>
      <p class="text-gray-600 text-lg leading-relaxed">
        A versatile badge component for displaying status, notifications, labels, and counts
        with customizable colors, sizes, and positioning options.
      </p>
    </div>

    <!-- Installation -->
    <section id="installation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Installation</h2>
      <div class="bg-gray-900 text-white p-4 rounded-lg">
        <pre><code>import { UBadge } from '@/components'</code></pre>
      </div>
    </section>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Basic Usage</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Simple badges with different content</h3>
        <div class="flex flex-wrap gap-4">
          <UBadge>Default</UBadge>
          <UBadge>New</UBadge>
          <UBadge>Beta</UBadge>
          <UBadge>5</UBadge>
          <UBadge>99+</UBadge>
        </div>
      </div>
    </section>

    <!-- Variants -->
    <section id="variants" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Variants</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different visual styles</h3>
        <div class="space-y-4">
          <div>
            <h4 class="text-sm font-medium mb-2">Solid (Default)</h4>
            <div class="flex flex-wrap gap-2">
              <UBadge variant="solid">Solid</UBadge>
              <UBadge variant="solid" color="primary">Primary</UBadge>
              <UBadge variant="solid" color="success">Success</UBadge>
              <UBadge variant="solid" color="warning">Warning</UBadge>
              <UBadge variant="solid" color="error">Error</UBadge>
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Soft</h4>
            <div class="flex flex-wrap gap-2">
              <UBadge variant="soft">Soft</UBadge>
              <UBadge variant="soft" color="primary">Primary</UBadge>
              <UBadge variant="soft" color="success">Success</UBadge>
              <UBadge variant="soft" color="warning">Warning</UBadge>
              <UBadge variant="soft" color="error">Error</UBadge>
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Outline</h4>
            <div class="flex flex-wrap gap-2">
              <UBadge variant="outline">Outline</UBadge>
              <UBadge variant="outline" color="primary">Primary</UBadge>
              <UBadge variant="outline" color="success">Success</UBadge>
              <UBadge variant="outline" color="warning">Warning</UBadge>
              <UBadge variant="outline" color="error">Error</UBadge>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Colors -->
    <section id="colors" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Colors</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Available color themes</h3>
        <div class="flex flex-wrap gap-2">
          <UBadge color="default">Default</UBadge>
          <UBadge color="primary">Primary</UBadge>
          <UBadge color="secondary">Secondary</UBadge>
          <UBadge color="success">Success</UBadge>
          <UBadge color="warning">Warning</UBadge>
          <UBadge color="error">Error</UBadge>
          <UBadge color="gray">Gray</UBadge>
          <UBadge color="blue">Blue</UBadge>
          <UBadge color="green">Green</UBadge>
          <UBadge color="yellow">Yellow</UBadge>
          <UBadge color="red">Red</UBadge>
          <UBadge color="purple">Purple</UBadge>
          <UBadge color="pink">Pink</UBadge>
          <UBadge color="indigo">Indigo</UBadge>
        </div>
      </div>
    </section>

    <!-- Sizes -->
    <section id="sizes" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Sizes</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different badge sizes</h3>
        <div class="flex flex-wrap items-center gap-4">
          <UBadge size="xs">Extra Small</UBadge>
          <UBadge size="sm">Small</UBadge>
          <UBadge size="md">Medium</UBadge>
          <UBadge size="lg">Large</UBadge>
          <UBadge size="xl">Extra Large</UBadge>
        </div>
      </div>
    </section>

    <!-- Shapes -->
    <section id="shapes" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Shapes</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different badge shapes</h3>
        <div class="space-y-4">
          <div>
            <h4 class="text-sm font-medium mb-2">Rounded (Default)</h4>
            <div class="flex flex-wrap gap-2">
              <UBadge shape="rounded">Rounded</UBadge>
              <UBadge shape="rounded" color="primary">Primary</UBadge>
              <UBadge shape="rounded" color="success">Success</UBadge>
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Pill</h4>
            <div class="flex flex-wrap gap-2">
              <UBadge shape="pill">Pill Shape</UBadge>
              <UBadge shape="pill" color="primary">Primary</UBadge>
              <UBadge shape="pill" color="success">Success</UBadge>
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Square</h4>
            <div class="flex flex-wrap gap-2">
              <UBadge shape="square">Square</UBadge>
              <UBadge shape="square" color="primary">Primary</UBadge>
              <UBadge shape="square" color="success">Success</UBadge>
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Circle</h4>
            <div class="flex flex-wrap gap-2">
              <UBadge shape="circle">5</UBadge>
              <UBadge shape="circle" color="primary">12</UBadge>
              <UBadge shape="circle" color="error">99+</UBadge>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- With Icons -->
    <section id="icons" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">With Icons</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Badges with icons and dots</h3>
        <div class="space-y-4">
          <div>
            <h4 class="text-sm font-medium mb-2">With Leading Icons</h4>
            <div class="flex flex-wrap gap-2">
              <UBadge color="success">
                <template #prepend>
                  <span class="w-2 h-2 bg-white rounded-full"></span>
                </template>
                Online
              </UBadge>
              <UBadge color="error">
                <template #prepend>
                  <span class="w-2 h-2 bg-white rounded-full"></span>
                </template>
                Offline
              </UBadge>
              <UBadge color="warning">
                <template #prepend>
                  <span class="w-2 h-2 bg-white rounded-full"></span>
                </template>
                Away
              </UBadge>
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-2">Dot Indicators</h4>
            <div class="flex flex-wrap gap-2">
              <UBadge variant="soft" color="success" shape="pill">
                <template #prepend>
                  <span class="w-2 h-2 bg-green-500 rounded-full"></span>
                </template>
                Active
              </UBadge>
              <UBadge variant="soft" color="warning" shape="pill">
                <template #prepend>
                  <span class="w-2 h-2 bg-yellow-500 rounded-full"></span>
                </template>
                Pending
              </UBadge>
              <UBadge variant="soft" color="error" shape="pill">
                <template #prepend>
                  <span class="w-2 h-2 bg-red-500 rounded-full"></span>
                </template>
                Failed
              </UBadge>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Positioning -->
    <section id="positioning" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Badge Positioning</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Badges positioned relative to other elements</h3>
        <div class="space-y-6">
          <div>
            <h4 class="text-sm font-medium mb-3">Button with Badge</h4>
            <div class="flex flex-wrap gap-4">
              <div class="relative">
                <button class="px-4 py-2 bg-gray-100 rounded-lg">Inbox</button>
                <UBadge color="error" size="sm" class="absolute -top-1 -right-1">3</UBadge>
              </div>
              <div class="relative">
                <button class="px-4 py-2 bg-blue-500 text-white rounded-lg">Messages</button>
                <UBadge color="error" size="sm" shape="circle" class="absolute -top-1 -right-1">12</UBadge>
              </div>
              <div class="relative">
                <button class="px-4 py-2 bg-green-500 text-white rounded-lg">Notifications</button>
                <UBadge color="error" size="sm" shape="circle" class="absolute -top-1 -right-1">99+</UBadge>
              </div>
            </div>
          </div>
          
          <div>
            <h4 class="text-sm font-medium mb-3">Avatar with Status</h4>
            <div class="flex flex-wrap gap-4">
              <div class="relative">
                <div class="w-12 h-12 bg-gray-300 rounded-full"></div>
                <UBadge color="success" shape="circle" size="xs" class="absolute bottom-0 right-0"></UBadge>
              </div>
              <div class="relative">
                <div class="w-12 h-12 bg-blue-300 rounded-full"></div>
                <UBadge color="warning" shape="circle" size="xs" class="absolute bottom-0 right-0"></UBadge>
              </div>
              <div class="relative">
                <div class="w-12 h-12 bg-purple-300 rounded-full"></div>
                <UBadge color="error" shape="circle" size="xs" class="absolute bottom-0 right-0"></UBadge>
              </div>
            </div>
          </div>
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
                <td class="border border-gray-300 px-4 py-2 font-mono">variant</td>
                <td class="border border-gray-300 px-4 py-2">solid | soft | outline</td>
                <td class="border border-gray-300 px-4 py-2">solid</td>
                <td class="border border-gray-300 px-4 py-2">Visual style variant</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">color</td>
                <td class="border border-gray-300 px-4 py-2">default | primary | secondary | success | warning | error | gray | blue | green | yellow | red | purple | pink | indigo</td>
                <td class="border border-gray-300 px-4 py-2">default</td>
                <td class="border border-gray-300 px-4 py-2">Color theme</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">size</td>
                <td class="border border-gray-300 px-4 py-2">xs | sm | md | lg | xl</td>
                <td class="border border-gray-300 px-4 py-2">md</td>
                <td class="border border-gray-300 px-4 py-2">Badge size</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">shape</td>
                <td class="border border-gray-300 px-4 py-2">rounded | pill | square | circle</td>
                <td class="border border-gray-300 px-4 py-2">rounded</td>
                <td class="border border-gray-300 px-4 py-2">Badge shape</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">closable</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Show close button</td>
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
              <td class="border border-gray-300 px-4 py-2 font-mono">close</td>
              <td class="border border-gray-300 px-4 py-2">MouseEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when close button is clicked</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">click</td>
              <td class="border border-gray-300 px-4 py-2">MouseEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when badge is clicked</td>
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
              <td class="border border-gray-300 px-4 py-2 font-mono">default</td>
              <td class="border border-gray-300 px-4 py-2">Badge content</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">prepend</td>
              <td class="border border-gray-300 px-4 py-2">Content before badge text</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">append</td>
              <td class="border border-gray-300 px-4 py-2">Content after badge text</td>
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
          <h3 class="font-medium mb-4">Status Indicators</h3>
          <p class="text-gray-600 mb-4">Different status representations</p>
          <div class="space-y-3">
            <div class="flex items-center space-x-2">
              <UBadge color="success" variant="soft" shape="pill" size="sm">
                <template #prepend>
                  <span class="w-2 h-2 bg-green-500 rounded-full"></span>
                </template>
                Available
              </UBadge>
              <span class="text-gray-600">User is online and available</span>
            </div>
            <div class="flex items-center space-x-2">
              <UBadge color="warning" variant="soft" shape="pill" size="sm">
                <template #prepend>
                  <span class="w-2 h-2 bg-yellow-500 rounded-full"></span>
                </template>
                Away
              </UBadge>
              <span class="text-gray-600">User is away from keyboard</span>
            </div>
            <div class="flex items-center space-x-2">
              <UBadge color="error" variant="soft" shape="pill" size="sm">
                <template #prepend>
                  <span class="w-2 h-2 bg-red-500 rounded-full"></span>
                </template>
                Busy
              </UBadge>
              <span class="text-gray-600">User is busy, do not disturb</span>
            </div>
            <div class="flex items-center space-x-2">
              <UBadge color="gray" variant="soft" shape="pill" size="sm">
                <template #prepend>
                  <span class="w-2 h-2 bg-gray-500 rounded-full"></span>
                </template>
                Offline
              </UBadge>
              <span class="text-gray-600">User is offline</span>
            </div>
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Closable Tags</h3>
          <p class="text-gray-600 mb-4">Tags that can be removed</p>
          <div class="flex flex-wrap gap-2">
            <UBadge 
              v-for="tag in closableTags" 
              :key="tag.id"
              :color="tag.color" 
              variant="soft" 
              shape="pill"
              closable
              @close="removeTag(tag.id)"
            >
              {{ tag.label }}
            </UBadge>
          </div>
          <button 
            @click="resetTags" 
            class="mt-3 text-sm text-blue-600 hover:text-blue-700"
          >
            Reset Tags
          </button>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Notification Badges</h3>
          <p class="text-gray-600 mb-4">Count and notification indicators</p>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="relative">
              <button class="w-full p-3 bg-gray-100 rounded-lg text-left">
                <div class="font-medium">Messages</div>
                <div class="text-sm text-gray-500">New messages</div>
              </button>
              <UBadge color="error" size="sm" shape="circle" class="absolute -top-1 -right-1">
                {{ messageCount }}
              </UBadge>
            </div>
            <div class="relative">
              <button class="w-full p-3 bg-gray-100 rounded-lg text-left">
                <div class="font-medium">Notifications</div>
                <div class="text-sm text-gray-500">Unread notifications</div>
              </button>
              <UBadge color="primary" size="sm" shape="circle" class="absolute -top-1 -right-1">
                {{ notificationCount }}
              </UBadge>
            </div>
          </div>
          <div class="mt-4 space-x-2">
            <button @click="messageCount++" class="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded">
              Add Message
            </button>
            <button @click="notificationCount++" class="text-sm px-3 py-1 bg-green-100 text-green-700 rounded">
              Add Notification
            </button>
            <button @click="messageCount = 0; notificationCount = 0" class="text-sm px-3 py-1 bg-gray-100 text-gray-700 rounded">
              Clear All
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Accessibility -->
    <section id="accessibility" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Accessibility</h2>
      <div class="prose prose-gray max-w-none">
        <ul class="space-y-2">
          <li><strong>Screen Reader:</strong> Badge content is announced properly</li>
          <li><strong>Color Independence:</strong> Information not conveyed by color alone</li>
          <li><strong>Focus Management:</strong> Closable badges are keyboard accessible</li>
          <li><strong>ARIA Labels:</strong> Additional context provided when needed</li>
          <li><strong>Semantic HTML:</strong> Uses appropriate HTML elements</li>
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
              <li>Use badges sparingly for important information</li>
              <li>Choose appropriate colors for context</li>
              <li>Keep badge text concise and clear</li>
              <li>Use consistent sizing within interfaces</li>
              <li>Consider mobile touch targets for interactive badges</li>
              <li>Provide alternative text for icon-only badges</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-red-700 mb-2">✗ Don't</h4>
            <ul class="space-y-1 text-sm">
              <li>Overuse badges, causing visual clutter</li>
              <li>Use badges as the primary navigation</li>
              <li>Make badge text too long</li>
              <li>Rely solely on color to convey meaning</li>
              <li>Use badges for decorative purposes only</li>
              <li>Make interactive badges too small</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UBadge } from '@/index'

const messageCount = ref(3)
const notificationCount = ref(7)

const closableTags = ref([
  { id: 1, label: 'JavaScript', color: 'blue' },
  { id: 2, label: 'Vue.js', color: 'green' },
  { id: 3, label: 'TypeScript', color: 'indigo' },
  { id: 4, label: 'Tailwind CSS', color: 'cyan' },
  { id: 5, label: 'Node.js', color: 'green' },
])

const originalTags = [
  { id: 1, label: 'JavaScript', color: 'blue' },
  { id: 2, label: 'Vue.js', color: 'green' },
  { id: 3, label: 'TypeScript', color: 'indigo' },
  { id: 4, label: 'Tailwind CSS', color: 'cyan' },
  { id: 5, label: 'Node.js', color: 'green' },
]

function removeTag(tagId: number) {
  const index = closableTags.value.findIndex(tag => tag.id === tagId)
  if (index > -1) {
    closableTags.value.splice(index, 1)
  }
}

function resetTags() {
  closableTags.value = [...originalTags]
}
</script>