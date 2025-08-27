<template>
  <div class="max-w-5xl mx-auto px-8 pt-6 pb-12">
        <!-- Component Header -->
        <header class="mb-12">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h1 class="text-4xl font-bold text-gray-900">Button</h1>
              <p class="text-lg text-gray-600 mt-2">Clickable button component for actions and navigation</p>
            </div>
          </div>
          
          <!-- Quick Stats -->
          <div class="grid grid-cols-4 gap-4 mt-6">
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Props</div>
              <div class="text-2xl font-semibold text-gray-900">8</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Events</div>
              <div class="text-2xl font-semibold text-gray-900">2</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Slots</div>
              <div class="text-2xl font-semibold text-gray-900">3</div>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-3">
              <div class="text-xs text-gray-500">Examples</div>
              <div class="text-2xl font-semibold text-gray-900">6</div>
            </div>
          </div>
        </header>

        <!-- Installation Section -->
        <section id="installation" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              📦
            </span>
            Installation
          </h2>
          <div class="bg-gray-900 rounded-lg p-4">
            <code class="text-green-400 text-sm font-mono">
              import { UButton } from '@/components'
            </code>
          </div>
        </section>

        <!-- Basic Usage Section -->
        <section id="basic-usage" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              🚀
            </span>
            Basic Usage
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="mb-4">
              <h3 class="text-lg font-medium text-gray-900 mb-3">Default Button</h3>
              <div class="flex items-center space-x-4 p-4 bg-gray-50 rounded-md">
                <UButton>Default</UButton>
                <UButton color="primary">Primary</UButton>
                <UButton color="secondary">Secondary</UButton>
              </div>
            </div>
          </div>
        </section>

        <!-- Variants Section -->
        <section id="variants" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              🎨
            </span>
            Variants
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="mb-6">
              <h3 class="text-lg font-medium text-gray-900 mb-3">Solid Variants</h3>
              <div class="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-md">
                <UButton variant="solid" color="primary">Primary</UButton>
                <UButton variant="solid" color="secondary">Secondary</UButton>
                <UButton variant="solid" color="success">Success</UButton>
                <UButton variant="solid" color="warning">Warning</UButton>
                <UButton variant="solid" color="error">Error</UButton>
              </div>
            </div>
            
            <div class="mb-6">
              <h3 class="text-lg font-medium text-gray-900 mb-3">Outline Variants</h3>
              <div class="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-md">
                <UButton variant="outline" color="primary">Primary</UButton>
                <UButton variant="outline" color="secondary">Secondary</UButton>
                <UButton variant="outline" color="success">Success</UButton>
                <UButton variant="outline" color="warning">Warning</UButton>
                <UButton variant="outline" color="error">Error</UButton>
              </div>
            </div>
            
            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-3">Ghost Variants</h3>
              <div class="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-md">
                <UButton variant="ghost" color="primary">Primary</UButton>
                <UButton variant="ghost" color="secondary">Secondary</UButton>
                <UButton variant="ghost" color="success">Success</UButton>
                <UButton variant="ghost" color="warning">Warning</UButton>
                <UButton variant="ghost" color="error">Error</UButton>
              </div>
            </div>
          </div>
        </section>

        <!-- Sizes Section -->
        <section id="sizes" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              📏
            </span>
            Sizes
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-md">
              <UButton size="xs">Extra Small</UButton>
              <UButton size="sm">Small</UButton>
              <UButton size="md">Medium</UButton>
              <UButton size="lg">Large</UButton>
              <UButton size="xl">Extra Large</UButton>
            </div>
          </div>
        </section>

        <!-- States Section -->
        <section id="states" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              ⚡
            </span>
            States
          </h2>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="mb-6">
              <h3 class="text-lg font-medium text-gray-900 mb-3">Interactive States</h3>
              <div class="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-md">
                <UButton>Normal</UButton>
                <UButton disabled>Disabled</UButton>
                <UButton loading>Loading</UButton>
              </div>
            </div>
          </div>
        </section>

        <!-- Props Section -->
        <section id="props" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              ⚙️
            </span>
            Props
          </h2>
          
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Default</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">variant</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">'solid' | 'outline' | 'ghost'</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">'solid'</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Visual style variant</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">color</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">string</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">'primary'</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Color theme</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">size</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">'xs' | 'sm' | 'md' | 'lg' | 'xl'</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">'md'</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Button size</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">disabled</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">boolean</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">false</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Disable button interaction</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">loading</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="gray">boolean</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm font-mono text-gray-600">false</td>
                  <td class="px-4 py-3 text-sm text-gray-600">Show loading state</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Events Section -->
        <section id="events" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              📡
            </span>
            Events
          </h2>
          
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payload</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">@click</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="blue">MouseEvent</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">Fired when button is clicked</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-3 text-sm font-mono text-gray-900">@focus</td>
                  <td class="px-4 py-3 text-sm">
                    <UBadge variant="outline" size="sm" color="blue">FocusEvent</UBadge>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">Fired when button gains focus</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Examples Section -->
        <section id="examples" class="mb-16 scroll-mt-20">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <span class="w-8 h-8 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mr-3">
              💡
            </span>
            Examples
          </h2>
          
          <div class="space-y-8">
            <div class="bg-white border border-gray-200 rounded-lg p-6">
              <h3 class="text-lg font-medium text-gray-900 mb-4">Icon Buttons</h3>
              <div class="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-md">
                <UButton>
                  <template #prepend>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                    </svg>
                  </template>
                  Add Item
                </UButton>
                <UButton variant="outline">
                  <template #append>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                    </svg>
                  </template>
                  Next
                </UButton>
              </div>
            </div>
          </div>
        </section>
  </div>
</template>

<script setup lang="ts">
import { UButton, UBadge } from '@/index'
</script>

