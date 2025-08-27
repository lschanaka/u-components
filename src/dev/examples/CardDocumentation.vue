<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
    <!-- Component Header -->
    <div id="overview" class="mb-8">
      <h1 class="text-4xl font-bold mb-4">Card</h1>
      <p class="text-gray-600 text-lg leading-relaxed">
        A flexible container component that groups related content and actions in a clear, 
        organized layout with support for headers, footers, and various styling options.
      </p>
    </div>

    <!-- Installation -->
    <section id="installation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Installation</h2>
      <div class="bg-gray-900 text-white p-4 rounded-lg">
        <pre><code>import { UCard } from '@/components'</code></pre>
      </div>
    </section>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Basic Usage</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Simple card with content</h3>
        <div class="max-w-md">
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">Card Title</h3>
            </template>
            
            <p class="text-gray-600">
              This is the main content of the card. It can contain any type of content including text, 
              images, forms, or other components.
            </p>

            <template #footer>
              <div class="flex justify-end space-x-2">
                <button class="px-4 py-2 text-sm text-gray-600 hover:text-gray-800">Cancel</button>
                <button class="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">Save</button>
              </div>
            </template>
          </UCard>
        </div>
      </div>
    </section>

    <!-- Variants -->
    <section id="variants" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Variants</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different visual styles</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <UCard variant="elevated">
            <template #header>
              <h4 class="font-medium">Elevated Card</h4>
            </template>
            <p class="text-sm text-gray-600">Card with shadow elevation</p>
          </UCard>
          
          <UCard variant="outlined">
            <template #header>
              <h4 class="font-medium">Outlined Card</h4>
            </template>
            <p class="text-sm text-gray-600">Card with border outline</p>
          </UCard>
          
          <UCard variant="flat">
            <template #header>
              <h4 class="font-medium">Flat Card</h4>
            </template>
            <p class="text-sm text-gray-600">Card without shadow or border</p>
          </UCard>
          
          <UCard variant="filled">
            <template #header>
              <h4 class="font-medium">Filled Card</h4>
            </template>
            <p class="text-sm text-gray-600">Card with background fill</p>
          </UCard>
        </div>
      </div>
    </section>

    <!-- Colors -->
    <section id="colors" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Colors</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different color themes</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <UCard color="default">
            <template #header>
              <h4 class="font-medium">Default</h4>
            </template>
            <p class="text-sm text-gray-600">Standard card styling</p>
          </UCard>
          
          <UCard color="primary">
            <template #header>
              <h4 class="font-medium text-white">Primary</h4>
            </template>
            <p class="text-sm text-blue-100">Primary themed card</p>
          </UCard>
          
          <UCard color="success">
            <template #header>
              <h4 class="font-medium text-white">Success</h4>
            </template>
            <p class="text-sm text-green-100">Success themed card</p>
          </UCard>
          
          <UCard color="warning">
            <template #header>
              <h4 class="font-medium text-white">Warning</h4>
            </template>
            <p class="text-sm text-yellow-100">Warning themed card</p>
          </UCard>
          
          <UCard color="error">
            <template #header>
              <h4 class="font-medium text-white">Error</h4>
            </template>
            <p class="text-sm text-red-100">Error themed card</p>
          </UCard>
          
          <UCard color="gray">
            <template #header>
              <h4 class="font-medium">Gray</h4>
            </template>
            <p class="text-sm text-gray-600">Gray themed card</p>
          </UCard>
        </div>
      </div>
    </section>

    <!-- Sizes -->
    <section id="sizes" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Sizes</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Different padding sizes</h3>
        <div class="space-y-4">
          <UCard size="xs">
            <template #header>
              <h4 class="font-medium">Extra Small</h4>
            </template>
            <p class="text-sm text-gray-600">Card with extra small padding</p>
          </UCard>
          
          <UCard size="sm">
            <template #header>
              <h4 class="font-medium">Small</h4>
            </template>
            <p class="text-sm text-gray-600">Card with small padding</p>
          </UCard>
          
          <UCard size="md">
            <template #header>
              <h4 class="font-medium">Medium (Default)</h4>
            </template>
            <p class="text-sm text-gray-600">Card with medium padding</p>
          </UCard>
          
          <UCard size="lg">
            <template #header>
              <h4 class="font-medium">Large</h4>
            </template>
            <p class="text-sm text-gray-600">Card with large padding</p>
          </UCard>
          
          <UCard size="xl">
            <template #header>
              <h4 class="font-medium">Extra Large</h4>
            </template>
            <p class="text-sm text-gray-600">Card with extra large padding</p>
          </UCard>
        </div>
      </div>
    </section>

    <!-- States -->
    <section id="states" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">States</h2>
      <div class="border rounded-lg p-6">
        <h3 class="font-medium mb-4">Interactive and disabled states</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <UCard>
            <template #header>
              <h4 class="font-medium">Default State</h4>
            </template>
            <p class="text-sm text-gray-600">Normal card with default styling</p>
          </UCard>
          
          <UCard hoverable>
            <template #header>
              <h4 class="font-medium">Hoverable</h4>
            </template>
            <p class="text-sm text-gray-600">Card with hover effect</p>
          </UCard>
          
          <UCard clickable @click="handleCardClick">
            <template #header>
              <h4 class="font-medium">Clickable</h4>
            </template>
            <p class="text-sm text-gray-600">Card responds to click events</p>
          </UCard>
          
          <UCard disabled>
            <template #header>
              <h4 class="font-medium text-gray-400">Disabled</h4>
            </template>
            <p class="text-sm text-gray-400">Card is disabled and non-interactive</p>
          </UCard>
        </div>
        <div v-if="clickCount > 0" class="mt-4 text-sm text-blue-600">
          Clickable card clicked {{ clickCount }} times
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
                <td class="border border-gray-300 px-4 py-2">elevated | outlined | flat | filled</td>
                <td class="border border-gray-300 px-4 py-2">elevated</td>
                <td class="border border-gray-300 px-4 py-2">Visual style variant</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">color</td>
                <td class="border border-gray-300 px-4 py-2">default | primary | success | warning | error | gray</td>
                <td class="border border-gray-300 px-4 py-2">default</td>
                <td class="border border-gray-300 px-4 py-2">Color theme</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">size</td>
                <td class="border border-gray-300 px-4 py-2">xs | sm | md | lg | xl</td>
                <td class="border border-gray-300 px-4 py-2">md</td>
                <td class="border border-gray-300 px-4 py-2">Padding size</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">hoverable</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Enable hover effects</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">clickable</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Enable click interactions</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-mono">disabled</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Disable the card</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-mono">loading</td>
                <td class="border border-gray-300 px-4 py-2">boolean</td>
                <td class="border border-gray-300 px-4 py-2">false</td>
                <td class="border border-gray-300 px-4 py-2">Show loading state</td>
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
              <td class="border border-gray-300 px-4 py-2 font-mono">click</td>
              <td class="border border-gray-300 px-4 py-2">MouseEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when card is clicked (requires clickable)</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">mouseenter</td>
              <td class="border border-gray-300 px-4 py-2">MouseEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when mouse enters card</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">mouseleave</td>
              <td class="border border-gray-300 px-4 py-2">MouseEvent</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when mouse leaves card</td>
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
              <td class="border border-gray-300 px-4 py-2">Main card content</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">header</td>
              <td class="border border-gray-300 px-4 py-2">Card header content</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">footer</td>
              <td class="border border-gray-300 px-4 py-2">Card footer content</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">actions</td>
              <td class="border border-gray-300 px-4 py-2">Card action buttons area</td>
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
          <h3 class="font-medium mb-4">Profile Card</h3>
          <p class="text-gray-600 mb-4">Card with image, title, and actions</p>
          <div class="max-w-sm">
            <UCard>
              <div class="text-center">
                <div class="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mx-auto mb-4"></div>
                <h3 class="text-lg font-semibold mb-1">John Doe</h3>
                <p class="text-gray-600 text-sm mb-4">Frontend Developer</p>
                <div class="flex justify-center space-x-2">
                  <button class="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                    Follow
                  </button>
                  <button class="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50">
                    Message
                  </button>
                </div>
              </div>
            </UCard>
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Statistics Card</h3>
          <p class="text-gray-600 mb-4">Card displaying key metrics</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <UCard variant="filled" color="primary">
              <div class="text-center">
                <div class="text-2xl font-bold text-white mb-1">1,234</div>
                <div class="text-blue-100 text-sm">Total Users</div>
              </div>
            </UCard>
            
            <UCard variant="filled" color="success">
              <div class="text-center">
                <div class="text-2xl font-bold text-white mb-1">567</div>
                <div class="text-green-100 text-sm">Active Sessions</div>
              </div>
            </UCard>
            
            <UCard variant="filled" color="warning">
              <div class="text-center">
                <div class="text-2xl font-bold text-white mb-1">89%</div>
                <div class="text-yellow-100 text-sm">Performance</div>
              </div>
            </UCard>
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Loading Card</h3>
          <p class="text-gray-600 mb-4">Card with loading state</p>
          <div class="max-w-md">
            <UCard loading>
              <template #header>
                <h4 class="font-medium">Loading Content...</h4>
              </template>
              <p class="text-gray-600">
                This card is in a loading state. The content will appear once loading completes.
              </p>
            </UCard>
          </div>
        </div>
      </div>
    </section>

    <!-- Accessibility -->
    <section id="accessibility" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Accessibility</h2>
      <div class="prose prose-gray max-w-none">
        <ul class="space-y-2">
          <li><strong>Semantic Structure:</strong> Uses proper HTML structure for screen readers</li>
          <li><strong>Focus Management:</strong> Clickable cards are keyboard accessible</li>
          <li><strong>ARIA Attributes:</strong> Includes appropriate ARIA roles and labels</li>
          <li><strong>Color Contrast:</strong> All text meets WCAG contrast requirements</li>
          <li><strong>Screen Reader:</strong> Headers and content are properly announced</li>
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
              <li>Group related content logically</li>
              <li>Use consistent card sizes in layouts</li>
              <li>Provide clear visual hierarchy</li>
              <li>Use appropriate colors for context</li>
              <li>Include meaningful header titles</li>
              <li>Consider loading states for dynamic content</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-red-700 mb-2">✗ Don't</h4>
            <ul class="space-y-1 text-sm">
              <li>Overcrowd cards with too much content</li>
              <li>Use cards for single pieces of information</li>
              <li>Make all cards clickable without purpose</li>
              <li>Use conflicting color meanings</li>
              <li>Forget about mobile responsiveness</li>
              <li>Ignore accessibility requirements</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UCard } from '@/index'

const clickCount = ref(0)

function handleCardClick() {
  clickCount.value++
}
</script>