<template>
  <div class="space-y-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Button Examples</h1>
      <p class="text-lg text-gray-600">
        Comprehensive examples showcasing the Button component's variants, sizes, and features.
      </p>
    </div>

    <!-- Basic Variants -->
    <ComponentExample 
      title="Button Variants" 
      description="Different visual styles for various use cases"
      :code="variantsCode"
    >
      <div class="flex flex-wrap gap-3">
        <UButton variant="solid">Solid</UButton>
        <UButton variant="outline">Outline</UButton>
        <UButton variant="ghost">Ghost</UButton>
        <UButton variant="soft">Soft</UButton>
      </div>

    </ComponentExample>

    <!-- Colors -->
    <ComponentExample 
      title="Button Colors" 
      description="Available color schemes"
      :code="colorsCode"
    >
      <div class="flex flex-wrap gap-3">
        <UButton color="primary">Primary</UButton>
        <UButton color="success">Success</UButton>
        <UButton color="warning">Warning</UButton>
        <UButton color="error">Error</UButton>
        <UButton color="gray">Gray</UButton>
      </div>
    </ComponentExample>

    <!-- Sizes -->
    <ComponentExample 
      title="Button Sizes" 
      description="Different sizes for various contexts"
      :code="sizesCode"
    >
      <div class="flex flex-wrap items-center gap-3">
        <UButton size="xs">Extra Small</UButton>
        <UButton size="sm">Small</UButton>
        <UButton size="md">Medium</UButton>
        <UButton size="lg">Large</UButton>
        <UButton size="xl">Extra Large</UButton>
      </div>
    </ComponentExample>

    <!-- States -->
    <ComponentExample 
      title="Button States" 
      description="Loading, disabled, and active states"
      :code="statesCode"
    >
      <div class="flex flex-wrap gap-3">
        <UButton>Normal</UButton>
        <UButton loading>Loading</UButton>
        <UButton disabled>Disabled</UButton>
        <UButton block class="w-full">Block Button</UButton>
      </div>
    </ComponentExample>

    <!-- Icon Buttons -->
    <ComponentExample 
      title="Icon Buttons" 
      description="Buttons with icons and icon-only variants"
      :code="iconsCode"
    >
      <div class="flex flex-wrap gap-3">
        <UButton icon size="sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </UButton>
        <UButton icon>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </UButton>
        <UButton pill>
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          Like
        </UButton>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { UButton } from '@/index'
import ComponentExample from '../components/ComponentExample.vue'

const variantsCode = `<div class="flex gap-3">
  <UButton variant="solid">Solid</UButton>
  <UButton variant="outline">Outline</UButton>
  <UButton variant="ghost">Ghost</UButton>
  <UButton variant="soft">Soft</UButton>
</div>`

const colorsCode = `<div class="flex gap-3">
  <UButton color="primary">Primary</UButton>
  <UButton color="success">Success</UButton>
  <UButton color="warning">Warning</UButton>
  <UButton color="error">Error</UButton>
  <UButton color="gray">Gray</UButton>
</div>`

const sizesCode = `<div class="flex items-center gap-3">
  <UButton size="xs">Extra Small</UButton>
  <UButton size="sm">Small</UButton>
  <UButton size="md">Medium</UButton>
  <UButton size="lg">Large</UButton>
  <UButton size="xl">Extra Large</UButton>
</div>`

const statesCode = `<div class="flex gap-3">
  <UButton>Normal</UButton>
  <UButton loading>Loading</UButton>
  <UButton disabled>Disabled</UButton>
  <UButton block class="w-full">Block Button</UButton>
</div>`

const iconsCode = `<div class="flex gap-3">
  <UButton icon size="sm">
    <PlusIcon class="w-4 h-4" />
  </UButton>
  <UButton icon>
    <XIcon class="w-5 h-5" />
  </UButton>
  <UButton pill>
    <HeartIcon class="w-4 h-4 mr-2" />
    Like
  </UButton>
</div>`
</script>