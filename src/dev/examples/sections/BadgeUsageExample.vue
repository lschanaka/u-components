<template>
  <div class="space-y-8">
    <!-- Basic Usage -->
    <ComponentExample
      title="Basic Usage"
      description="Simple badges for status, labels, and notifications"
      :code="basicCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="space-y-3">
          <h5 class="text-sm font-medium text-gray-700">Status Badges</h5>
          <div class="flex flex-wrap gap-2">
            <UBadge color="success">Active</UBadge>
            <UBadge color="warning">Pending</UBadge>
            <UBadge color="error">Inactive</UBadge>
            <UBadge color="gray">Draft</UBadge>
          </div>
        </div>
        <div class="space-y-3">
          <h5 class="text-sm font-medium text-gray-700">Notification Badges</h5>
          <div class="flex flex-wrap gap-2">
            <div class="relative inline-block">
              <span class="text-gray-700">Messages</span>
              <UBadge size="xs" color="error" class="absolute -top-2 -right-2">3</UBadge>
            </div>
            <div class="relative inline-block">
              <span class="text-gray-700">Notifications</span>
              <UBadge size="xs" color="primary" class="absolute -top-2 -right-2">12</UBadge>
            </div>
            <div class="relative inline-block">
              <span class="text-gray-700">Updates</span>
              <UBadge size="xs" dot color="success" class="absolute -top-1 -right-1"></UBadge>
            </div>
          </div>
        </div>
        <div class="space-y-3">
          <h5 class="text-sm font-medium text-gray-700">Category Tags</h5>
          <div class="flex flex-wrap gap-2">
            <UBadge variant="soft" color="primary">Frontend</UBadge>
            <UBadge variant="soft" color="success">Backend</UBadge>
            <UBadge variant="soft" color="warning">Design</UBadge>
            <UBadge variant="soft" color="gray">Documentation</UBadge>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Interactive Demo -->
    <ComponentExample
      title="Interactive Demo"
      description="Explore different badge configurations"
      :code="interactiveCode"
    >
      <div class="space-y-6">
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="flex items-center justify-center p-8 border-2 border-dashed border-gray-200 rounded-lg">
              <UBadge
                :color="selectedColor"
                :variant="selectedVariant"
                :size="selectedSize"
                :pill="isPill"
                :dot="isDot"
              >
                <template v-if="!isDot">{{ badgeText }}</template>
              </UBadge>
            </div>
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Color</label>
                  <select v-model="selectedColor" class="w-full border border-gray-300 rounded-md px-3 py-2">
                    <option value="primary">Primary</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                    <option value="error">Error</option>
                    <option value="gray">Gray</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Variant</label>
                  <select v-model="selectedVariant" class="w-full border border-gray-300 rounded-md px-3 py-2">
                    <option value="solid">Solid</option>
                    <option value="outline">Outline</option>
                    <option value="soft">Soft</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Size</label>
                  <select v-model="selectedSize" class="w-full border border-gray-300 rounded-md px-3 py-2">
                    <option value="xs">XS</option>
                    <option value="sm">SM</option>
                    <option value="md">MD</option>
                    <option value="lg">LG</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Text</label>
                  <input 
                    v-model="badgeText" 
                    :disabled="isDot"
                    class="w-full border border-gray-300 rounded-md px-3 py-2" 
                    placeholder="Badge text"
                  >
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <label class="flex items-center">
                  <input type="checkbox" v-model="isPill" class="mr-2">
                  <span class="text-sm">Pill Shape</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="isDot" class="mr-2">
                  <span class="text-sm">Dot Only</span>
                </label>
              </div>
            </div>
          </div>
          <div class="mt-4 p-4 bg-gray-50 rounded-lg">
            <p class="text-sm font-medium text-gray-700 mb-2">Current Configuration:</p>
            <div class="grid grid-cols-3 gap-4 text-sm">
              <div>Color: <code class="bg-white px-2 py-1 rounded">{{ selectedColor }}</code></div>
              <div>Variant: <code class="bg-white px-2 py-1 rounded">{{ selectedVariant }}</code></div>
              <div>Size: <code class="bg-white px-2 py-1 rounded">{{ selectedSize }}</code></div>
            </div>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Real-world Examples -->
    <ComponentExample
      title="Real-world Examples"
      description="Common badge patterns and use cases"
      :code="realWorldCode"
    >
      <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <!-- User Profile -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">User Profile</h4>
          <div class="space-y-4">
            <div class="flex items-center space-x-4">
              <div class="relative">
                <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span class="text-lg font-medium text-primary-600">JD</span>
                </div>
                <UBadge size="xs" dot color="success" class="absolute -bottom-1 -right-1"></UBadge>
              </div>
              <div>
                <div class="flex items-center space-x-2">
                  <h5 class="font-medium text-gray-900">John Doe</h5>
                  <UBadge size="xs" color="primary">Pro</UBadge>
                </div>
                <p class="text-sm text-gray-600">Product Designer</p>
                <div class="flex items-center space-x-1 mt-1">
                  <UBadge variant="soft" size="xs" color="success">Verified</UBadge>
                  <UBadge variant="soft" size="xs" color="gray">Team Lead</UBadge>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Project Dashboard -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Project Dashboard</h4>
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium">Website Redesign</span>
              <div class="flex items-center space-x-2">
                <UBadge size="sm" color="success">In Progress</UBadge>
                <UBadge size="sm" variant="outline" color="primary">High Priority</UBadge>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium">Mobile App</span>
              <div class="flex items-center space-x-2">
                <UBadge size="sm" color="warning">Review</UBadge>
                <UBadge size="sm" variant="outline" color="gray">Medium Priority</UBadge>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium">API Integration</span>
              <div class="flex items-center space-x-2">
                <UBadge size="sm" color="success">Completed</UBadge>
                <UBadge size="sm" variant="outline" color="success">Low Priority</UBadge>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium">Database Migration</span>
              <div class="flex items-center space-x-2">
                <UBadge size="sm" color="error">Blocked</UBadge>
                <UBadge size="sm" variant="outline" color="error">Critical</UBadge>
              </div>
            </div>
          </div>
        </div>

        <!-- E-commerce Product -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Product Listing</h4>
          <div class="space-y-4">
            <div class="border border-gray-200 rounded-lg p-4">
              <div class="flex items-start justify-between">
                <div>
                  <h5 class="font-medium text-gray-900">MacBook Pro 16"</h5>
                  <p class="text-sm text-gray-600">Apple M2 Pro chip</p>
                  <p class="font-semibold text-lg text-gray-900 mt-1">$2,499</p>
                </div>
                <div class="flex flex-col items-end space-y-1">
                  <UBadge size="sm" color="success">In Stock</UBadge>
                  <UBadge size="sm" variant="soft" color="warning">Hot</UBadge>
                </div>
              </div>
              <div class="flex flex-wrap gap-1 mt-2">
                <UBadge size="xs" variant="outline" color="gray">Laptop</UBadge>
                <UBadge size="xs" variant="outline" color="gray">Apple</UBadge>
                <UBadge size="xs" variant="outline" color="gray">Professional</UBadge>
              </div>
            </div>
            <div class="border border-gray-200 rounded-lg p-4">
              <div class="flex items-start justify-between">
                <div>
                  <h5 class="font-medium text-gray-900">iPhone 15 Pro</h5>
                  <p class="text-sm text-gray-600">256GB, Blue Titanium</p>
                  <p class="font-semibold text-lg text-gray-900 mt-1">$999</p>
                </div>
                <div class="flex flex-col items-end space-y-1">
                  <UBadge size="sm" color="error">Out of Stock</UBadge>
                  <UBadge size="sm" variant="soft" color="primary">New</UBadge>
                </div>
              </div>
              <div class="flex flex-wrap gap-1 mt-2">
                <UBadge size="xs" variant="outline" color="gray">Smartphone</UBadge>
                <UBadge size="xs" variant="outline" color="gray">Apple</UBadge>
                <UBadge size="xs" variant="outline" color="gray">5G</UBadge>
              </div>
            </div>
          </div>
        </div>

        <!-- Notification Center -->
        <div class="bg-white border border-gray-200 rounded-lg p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Notification Center</h4>
          <div class="space-y-3">
            <div class="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <div class="flex-shrink-0">
                <UBadge size="xs" dot color="primary"></UBadge>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900">System Update Available</p>
                <p class="text-sm text-gray-600">Version 2.1.0 is ready to install</p>
                <div class="flex items-center space-x-1 mt-1">
                  <UBadge size="xs" variant="soft" color="primary">System</UBadge>
                  <span class="text-xs text-gray-500">2 min ago</span>
                </div>
              </div>
            </div>
            <div class="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
              <div class="flex-shrink-0">
                <UBadge size="xs" dot color="success"></UBadge>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900">Payment Received</p>
                <p class="text-sm text-gray-600">$299.00 from John Smith</p>
                <div class="flex items-center space-x-1 mt-1">
                  <UBadge size="xs" variant="soft" color="success">Payment</UBadge>
                  <span class="text-xs text-gray-500">5 min ago</span>
                </div>
              </div>
            </div>
            <div class="flex items-start space-x-3 p-3 bg-red-50 rounded-lg">
              <div class="flex-shrink-0">
                <UBadge size="xs" dot color="error"></UBadge>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900">Server Error</p>
                <p class="text-sm text-gray-600">API endpoint responding slowly</p>
                <div class="flex items-center space-x-1 mt-1">
                  <UBadge size="xs" variant="soft" color="error">Critical</UBadge>
                  <span class="text-xs text-gray-500">10 min ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Size and Variant Showcase -->
    <ComponentExample
      title="Size and Variant Showcase"
      description="All available sizes and variants at a glance"
      :code="showcaseCode"
    >
      <div class="space-y-6">
        <!-- Sizes -->
        <div>
          <h5 class="text-sm font-medium text-gray-700 mb-3">Sizes</h5>
          <div class="flex items-center space-x-4">
            <div class="text-center">
              <UBadge size="xs" color="primary">XS</UBadge>
              <p class="text-xs text-gray-500 mt-1">Extra Small</p>
            </div>
            <div class="text-center">
              <UBadge size="sm" color="primary">SM</UBadge>
              <p class="text-xs text-gray-500 mt-1">Small</p>
            </div>
            <div class="text-center">
              <UBadge size="md" color="primary">MD</UBadge>
              <p class="text-xs text-gray-500 mt-1">Medium</p>
            </div>
            <div class="text-center">
              <UBadge size="lg" color="primary">LG</UBadge>
              <p class="text-xs text-gray-500 mt-1">Large</p>
            </div>
          </div>
        </div>

        <!-- Colors -->
        <div>
          <h5 class="text-sm font-medium text-gray-700 mb-3">Colors</h5>
          <div class="flex flex-wrap gap-2">
            <UBadge color="primary">Primary</UBadge>
            <UBadge color="success">Success</UBadge>
            <UBadge color="warning">Warning</UBadge>
            <UBadge color="error">Error</UBadge>
            <UBadge color="gray">Gray</UBadge>
          </div>
        </div>

        <!-- Variants -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h5 class="text-sm font-medium text-gray-700 mb-3">Solid</h5>
            <div class="flex flex-wrap gap-2">
              <UBadge variant="solid" color="primary">Primary</UBadge>
              <UBadge variant="solid" color="success">Success</UBadge>
              <UBadge variant="solid" color="warning">Warning</UBadge>
              <UBadge variant="solid" color="error">Error</UBadge>
              <UBadge variant="solid" color="gray">Gray</UBadge>
            </div>
          </div>
          <div>
            <h5 class="text-sm font-medium text-gray-700 mb-3">Outline</h5>
            <div class="flex flex-wrap gap-2">
              <UBadge variant="outline" color="primary">Primary</UBadge>
              <UBadge variant="outline" color="success">Success</UBadge>
              <UBadge variant="outline" color="warning">Warning</UBadge>
              <UBadge variant="outline" color="error">Error</UBadge>
              <UBadge variant="outline" color="gray">Gray</UBadge>
            </div>
          </div>
          <div>
            <h5 class="text-sm font-medium text-gray-700 mb-3">Soft</h5>
            <div class="flex flex-wrap gap-2">
              <UBadge variant="soft" color="primary">Primary</UBadge>
              <UBadge variant="soft" color="success">Success</UBadge>
              <UBadge variant="soft" color="warning">Warning</UBadge>
              <UBadge variant="soft" color="error">Error</UBadge>
              <UBadge variant="soft" color="gray">Gray</UBadge>
            </div>
          </div>
        </div>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UBadge } from '@/index'

// Interactive demo
const selectedColor = ref('primary')
const selectedVariant = ref('solid')
const selectedSize = ref('md')
const badgeText = ref('Badge')
const isPill = ref(false)
const isDot = ref(false)

// Code examples
const basicCode = `<!-- Status Badges -->
<UBadge color="success">Active</UBadge>
<UBadge color="warning">Pending</UBadge>
<UBadge color="error">Inactive</UBadge>
<UBadge color="gray">Draft</UBadge>

<!-- Notification Badges -->
<div class="relative inline-block">
  <span>Messages</span>
  <UBadge size="xs" color="error" class="absolute -top-2 -right-2">3</UBadge>
</div>

<!-- Category Tags -->
<UBadge variant="soft" color="primary">Frontend</UBadge>
<UBadge variant="soft" color="success">Backend</UBadge>`

const interactiveCode = `<UBadge
  :color="color"
  :variant="variant"
  :size="size"
  :pill="pill"
  :dot="dot"
>
  {{ text }}
</UBadge>`

const realWorldCode = `<!-- User Profile with Status -->
<div class="relative">
  <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
    <span class="text-lg font-medium text-primary-600">JD</span>
  </div>
  <UBadge size="xs" dot color="success" class="absolute -bottom-1 -right-1"></UBadge>
</div>

<!-- Product with Multiple Badges -->
<div class="flex items-center justify-between">
  <h5>MacBook Pro 16"</h5>
  <div class="flex items-center space-x-2">
    <UBadge size="sm" color="success">In Stock</UBadge>
    <UBadge size="sm" variant="soft" color="warning">Hot</UBadge>
  </div>
</div>

<!-- Notification with Category -->
<div class="flex items-start space-x-3">
  <UBadge size="xs" dot color="primary"></UBadge>
  <div>
    <p class="font-medium">System Update Available</p>
    <UBadge size="xs" variant="soft" color="primary">System</UBadge>
  </div>
</div>`

const showcaseCode = `<!-- Different Sizes -->
<UBadge size="xs">XS</UBadge>
<UBadge size="sm">SM</UBadge>
<UBadge size="md">MD</UBadge>
<UBadge size="lg">LG</UBadge>

<!-- Different Colors -->
<UBadge color="primary">Primary</UBadge>
<UBadge color="success">Success</UBadge>
<UBadge color="warning">Warning</UBadge>
<UBadge color="error">Error</UBadge>
<UBadge color="gray">Gray</UBadge>

<!-- Different Variants -->
<UBadge variant="solid">Solid</UBadge>
<UBadge variant="outline">Outline</UBadge>
<UBadge variant="soft">Soft</UBadge>

<!-- Special Shapes -->
<UBadge pill>Pill Badge</UBadge>
<UBadge dot></UBadge>`
</script>