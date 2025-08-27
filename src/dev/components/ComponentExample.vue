<template>
  <div class="component-example">
    <!-- Header Section -->
    <div class="example-header">
      <div class="flex flex-col space-y-2">
        <h3 class="text-lg font-semibold text-gray-900 leading-tight">{{ title }}</h3>
        <p v-if="description" class="text-gray-600 text-sm leading-relaxed">{{ description }}</p>
      </div>
    </div>

    <!-- Preview -->
    <div class="preview-container">
      <div class="preview-header">
        <div class="flex items-center space-x-2">
          <span class="text-sm font-medium text-gray-700">Preview</span>
        </div>
        <div class="flex items-center space-x-1">
          <UTooltip text="Copy code">
            <UButton size="xs" variant="ghost" @click="copyCode">
              <CopyIcon class="h-4 w-4" />
            </UButton>
          </UTooltip>
          <UTooltip text="View full screen">
            <UButton size="xs" variant="ghost" @click="toggleFullscreen">
              <ExpandIcon class="h-4 w-4" />
            </UButton>
          </UTooltip>
        </div>
      </div>
      
      <div class="preview-content">
        <div class="preview-wrapper">
          <slot />
        </div>
      </div>
    </div>

    <!-- Code -->
    <div v-if="showCode" class="code-container">
      <div class="code-header">
        <div class="flex items-center space-x-2">
          <span class="text-sm font-medium text-gray-700">Code</span>
          <UBadge size="xs" color="gray">{{ language }}</UBadge>
        </div>
        <UButton size="xs" variant="ghost" @click="toggleCode">
          <ChevronUpIcon v-if="showCode" class="h-4 w-4" />
          <ChevronDownIcon v-else class="h-4 w-4" />
        </UButton>
      </div>
      
      <CodeBlock :language="language" :code="code" />
    </div>

    <!-- Show Code Button -->
    <div v-else class="flex justify-center pt-4 border-t border-gray-200">
      <UButton size="sm" variant="outline" @click="toggleCode">
        <CodeIcon class="h-4 w-4 mr-2" />
        Show Code
      </UButton>
    </div>

    <!-- Fullscreen Modal -->
    <UModal v-model="fullscreenModal" title="Preview" fullscreen>
      <div class="p-8">
        <slot />
      </div>
    </UModal>

    <!-- Success notification -->
    <Transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-2 opacity-0"
    >
      <div
        v-if="showCopiedNotification"
        class="fixed bottom-4 right-4 bg-success-600 text-white px-4 py-2 rounded-lg shadow-lg z-50"
      >
        Code copied to clipboard!
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UButton, UBadge, UTooltip, UModal } from '@/index'
import CodeBlock from './CodeBlock.vue'

interface Props {
  title: string
  description?: string
  code: string
  language?: string
}

const props = withDefaults(defineProps<Props>(), {
  language: 'vue'
})

// State
const showCode = ref(false)
const fullscreenModal = ref(false)
const showCopiedNotification = ref(false)

// Methods
function toggleCode() {
  showCode.value = !showCode.value
}

function toggleFullscreen() {
  fullscreenModal.value = true
}

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code)
    showCopiedNotification.value = true
    setTimeout(() => {
      showCopiedNotification.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy code:', err)
  }
}

// Icons
const CopyIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  `
}

const ExpandIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
    </svg>
  `
}

const CodeIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m-4 4l-4-4-4 4m14-4l4 4-4 4" />
    </svg>
  `
}

const ChevronUpIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
    </svg>
  `
}

const ChevronDownIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  `
}
</script>

<style scoped>
.component-example {
  @apply mb-8 bg-white rounded-lg border border-gray-200 overflow-hidden;
  @apply flex flex-col; /* Ensure flex column for consistent alignment */
  @apply min-h-[16rem]; /* Further expanded overall height for maximum content display */
}

/* Header section */
.example-header {
  @apply px-6 py-4 border-b border-gray-200;
  @apply flex items-start; /* Align items to start for better text alignment */
}

/* Preview section */
.preview-container {
  @apply border-b border-gray-200;
  @apply flex flex-col; /* Flex column for consistent spacing */
}

.preview-header {
  @apply flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200;
  @apply min-h-[3rem]; /* Consistent header height */
}

.preview-content {
  @apply p-6;
  @apply flex-1; /* Take available space */
  @apply min-h-[6rem]; /* Further expanded minimum height for even more content space */
}

.preview-wrapper {
  @apply items-start justify-center; /* Better content alignment with vertical centering */
  @apply w-full h-full; /* Ensure full width and height */
  @apply min-h-[10rem]; /* Expanded minimum height for better content display */
}

/* Code section */
.code-container {
  @apply bg-gray-50;
  @apply flex flex-col; /* Flex column for better structure */
}

.code-header {
  @apply flex items-center justify-between px-4 py-3 border-b border-gray-200;
  @apply min-h-[3rem]; /* Consistent with preview header */
}

.code-wrapper {
  @apply flex-1; /* Take remaining space */
}

/* Show code button */
.show-code-section {
  @apply flex justify-center items-center py-4 border-t border-gray-200;
  @apply bg-gray-50/50; /* Subtle background */
}

.show-code-button {
  @apply transition-all duration-200;
  @apply hover:scale-105; /* Subtle hover effect */
}

/* Responsive height adjustments */
@media (max-width: 768px) {
  .component-example {
    @apply min-h-[24rem]; /* Expanded for tablets */
  }
  
  .preview-content {
    @apply min-h-[8rem]; /* More content space on tablets */
  }
  
  .preview-wrapper {
    @apply min-h-[3rem]; /* Better wrapper height on tablets */
  }
}

@media (max-width: 640px) {
  .component-example {
    @apply min-h-[20rem]; /* Expanded on mobile */
  }
  
  .preview-content {
    @apply min-h-[6rem] p-4; /* More content space on mobile */
  }
  
  .preview-wrapper {
    @apply min-h-[4rem]; /* Better wrapper on mobile */
  }
}

/* Large screen enhancements */
@media (min-width: 1024px) {
  .component-example {
    @apply min-h-[16rem]; /* Maximum space on large screens */
  }
  
  .preview-content {
    @apply min-h-[6rem]; /* Very generous content space */
  }
  
  .preview-wrapper {
    @apply min-h-[4rem]; /* Large wrapper for complex components */
  }
}
</style>