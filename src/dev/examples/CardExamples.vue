<template>
  <div class="space-y-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Card Examples</h1>
      <p class="text-lg text-gray-600">
        Versatile container component for organizing and displaying related content.
      </p>
    </div>

    <!-- Basic Card -->
    <ComponentExample 
      title="Basic Card" 
      description="Simple card with header, content, and footer"
      :code="basicCode"
    >
      <div class="max-w-md">
        <UCard>
          <template #header>
            <h3 class="text-lg font-semibold">Card Title</h3>
          </template>
          
          <p class="text-gray-600">
            This is the main content area of the card. You can place any content here including text, images, buttons, and other components.
          </p>
          
          <template #footer>
            <div class="flex justify-end space-x-2">
              <UButton variant="outline" size="sm">Cancel</UButton>
              <UButton size="sm">Save</UButton>
            </div>
          </template>
        </UCard>
      </div>
    </ComponentExample>

    <!-- Card Variants -->
    <ComponentExample 
      title="Card Variants" 
      description="Different visual styles including elevated, outlined, and flat"
      :code="variantsCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <UCard elevated>
          <template #header>
            <h3 class="text-lg font-semibold">Elevated Card</h3>
          </template>
          <p>This card has a shadow elevation effect for better visual depth.</p>
        </UCard>

        <UCard outlined>
          <template #header>
            <h3 class="text-lg font-semibold">Outlined Card</h3>
          </template>
          <p>This card has a clear border outline for definition.</p>
        </UCard>

        <UCard flat>
          <template #header>
            <h3 class="text-lg font-semibold">Flat Card</h3>
          </template>
          <p>This card has no shadow or border for a minimal appearance.</p>
        </UCard>
      </div>
    </ComponentExample>

    <!-- Header Alignment -->
    <ComponentExample 
      title="Header Alignment" 
      description="Different header alignments for various layouts"
      :code="alignmentCode"
    >
      <div class="space-y-4 max-w-2xl">
        <UCard headerAlign="left">
          <template #header>
            <h3 class="text-lg font-semibold">Left Aligned Header</h3>
          </template>
          <p>This card header is aligned to the left (default behavior).</p>
        </UCard>

        <UCard headerAlign="center">
          <template #header>
            <h3 class="text-lg font-semibold">Center Aligned Header</h3>
          </template>
          <p>This card header is center-aligned for balanced presentation.</p>
        </UCard>

        <UCard headerAlign="right">
          <template #header>
            <h3 class="text-lg font-semibold">Right Aligned Header</h3>
          </template>
          <p>This card header is right-aligned for unique layouts.</p>
        </UCard>
      </div>
    </ComponentExample>

    <!-- Content Cards -->
    <ComponentExample 
      title="Content Cards" 
      description="Cards with different types of content"
      :code="contentCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Profile Card -->
        <UCard>
          <template #header>
            <div class="flex items-center space-x-3">
              <UAvatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
              <div>
                <h3 class="font-semibold">John Doe</h3>
                <p class="text-sm text-gray-500">Software Engineer</p>
              </div>
            </div>
          </template>
          
          <div class="space-y-3">
            <p class="text-gray-600">
              Passionate about creating beautiful user interfaces and solving complex problems.
            </p>
            <div class="flex items-center space-x-4 text-sm text-gray-500">
              <span>📧 john@example.com</span>
              <span>📍 San Francisco</span>
            </div>
          </div>
          
          <template #footer>
            <div class="flex space-x-2">
              <UButton variant="outline" size="sm">Message</UButton>
              <UButton size="sm">Connect</UButton>
            </div>
          </template>
        </UCard>

        <!-- Stats Card -->
        <UCard elevated>
          <template #header>
            <h3 class="text-lg font-semibold">Monthly Statistics</h3>
          </template>
          
          <div class="space-y-4">
            <div class="flex justify-between items-center">
              <span class="text-gray-600">Total Users</span>
              <span class="text-2xl font-bold text-green-600">12,543</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-600">Revenue</span>
              <span class="text-2xl font-bold text-blue-600">$45,210</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-600">Orders</span>
              <span class="text-2xl font-bold text-purple-600">1,234</span>
            </div>
          </div>
        </UCard>

        <!-- Feature Card -->
        <UCard outlined>
          <div class="text-center space-y-4">
            <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold">Fast Performance</h3>
            <p class="text-gray-600">
              Optimized for speed and efficiency with minimal resource usage.
            </p>
          </div>
          
          <template #footer>
            <div class="text-center">
              <UButton variant="outline" size="sm">Learn More</UButton>
            </div>
          </template>
        </UCard>

        <!-- Notification Card -->
        <UCard>
          <div class="space-y-3">
            <div class="flex items-start space-x-3">
              <div class="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 class="font-medium">System Update Available</h4>
                <p class="text-sm text-gray-600">A new system update is ready to install.</p>
                <p class="text-xs text-gray-500 mt-1">2 minutes ago</p>
              </div>
            </div>
          </div>
          
          <template #footer>
            <div class="flex justify-end space-x-2">
              <UButton variant="ghost" size="sm">Dismiss</UButton>
              <UButton size="sm">Update Now</UButton>
            </div>
          </template>
        </UCard>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { UCard, UButton, UAvatar } from '@/index'
import ComponentExample from '../components/ComponentExample.vue'

// Code examples
const basicCode = `<UCard>
  <template #header>
    <h3 class="text-lg font-semibold">Card Title</h3>
  </template>
  
  <p>This is the main content area of the card.</p>
  
  <template #footer>
    <div class="flex justify-end space-x-2">
      <UButton variant="outline" size="sm">Cancel</UButton>
      <UButton size="sm">Save</UButton>
    </div>
  </template>
</UCard>`

const variantsCode = `<div class="grid grid-cols-3 gap-4">
  <UCard elevated>
    <template #header>
      <h3>Elevated Card</h3>
    </template>
    <p>Shadow elevation effect</p>
  </UCard>

  <UCard outlined>
    <template #header>
      <h3>Outlined Card</h3>
    </template>
    <p>Clear border outline</p>
  </UCard>

  <UCard flat>
    <template #header>
      <h3>Flat Card</h3>
    </template>
    <p>No shadow or border</p>
  </UCard>
</div>`

const alignmentCode = `<div class="space-y-4">
  <UCard headerAlign="left">
    <template #header>
      <h3>Left Aligned Header</h3>
    </template>
    <p>Left aligned header content.</p>
  </UCard>

  <UCard headerAlign="center">
    <template #header>
      <h3>Center Aligned Header</h3>
    </template>
    <p>Center aligned header content.</p>
  </UCard>

  <UCard headerAlign="right">
    <template #header>
      <h3>Right Aligned Header</h3>
    </template>
    <p>Right aligned header content.</p>
  </UCard>
</div>`

const contentCode = `<!-- Profile Card -->
<UCard>
  <template #header>
    <div class="flex items-center space-x-3">
      <UAvatar src="avatar.jpg" />
      <div>
        <h3 class="font-semibold">John Doe</h3>
        <p class="text-sm text-gray-500">Software Engineer</p>
      </div>
    </div>
  </template>
  
  <p>Passionate about creating beautiful user interfaces.</p>
  
  <template #footer>
    <div class="flex space-x-2">
      <UButton variant="outline" size="sm">Message</UButton>
      <UButton size="sm">Connect</UButton>
    </div>
  </template>
</UCard>`
</script>