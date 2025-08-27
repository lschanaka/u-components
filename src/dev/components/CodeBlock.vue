<template>
  <div class="code-block">
    <div class="code-header">
      <div class="flex items-center space-x-2">
        <div class="flex space-x-1">
          <div class="w-3 h-3 bg-red-400 rounded-full"></div>
          <div class="w-3 h-3 bg-yellow-400 rounded-full"></div>
          <div class="w-3 h-3 bg-green-400 rounded-full"></div>
        </div>
        <span class="text-xs text-gray-500 font-mono">{{ language }}</span>
      </div>
      
      <UButton size="xs" variant="ghost" @click="copyCode" class="text-gray-400 hover:text-gray-600">
        <CopyIcon class="h-4 w-4" />
      </UButton>
    </div>
    
    <div class="code-content">
      <pre class="language-javascript"><code v-html="highlightedCode"></code></pre>
    </div>

    <!-- Copy notification -->
    <Transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="showCopiedNotification"
        class="absolute top-2 right-2 bg-gray-900 text-white text-xs px-2 py-1 rounded"
      >
        Copied!
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { UButton } from '@/index'

interface Props {
  code: string
  language?: string
}

const props = withDefaults(defineProps<Props>(), {
  language: 'javascript'
})

// State
const showCopiedNotification = ref(false)

// Simple syntax highlighting (basic implementation)
const highlightedCode = computed(() => {
  let highlighted = props.code
  
  // Keywords
  const keywords = ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'class', 'extends', 'import', 'export', 'from', 'default', 'template', 'script', 'setup', 'ref', 'reactive', 'computed', 'watch']
  keywords.forEach(keyword => {
    highlighted = highlighted.replace(
      new RegExp(`\\b${keyword}\\b`, 'g'),
      `<span class="text-blue-600 font-semibold">${keyword}</span>`
    )
  })
  
  // Strings
  highlighted = highlighted.replace(
    /(["'`])((?:\\.|(?!\1)[^\\])*?)\1/g,
    '<span class="text-green-600">$1$2$1</span>'
  )
  
  // Comments
  highlighted = highlighted.replace(
    /\/\*[\s\S]*?\*\/|\/\/.*$/gm,
    '<span class="text-gray-500 italic">$&</span>'
  )
  
  // HTML tags
  highlighted = highlighted.replace(
    /(&lt;\/?)([a-zA-Z-]+)([^&]*?)(&gt;)/g,
    '<span class="text-red-600">$1</span><span class="text-red-800 font-semibold">$2</span><span class="text-blue-600">$3</span><span class="text-red-600">$4</span>'
  )
  
  // Vue directives
  highlighted = highlighted.replace(
    /\b(v-[a-zA-Z-]+|@[a-zA-Z-]+|:[a-zA-Z-]+)/g,
    '<span class="text-purple-600 font-semibold">$1</span>'
  )
  
  return highlighted
})

// Methods
async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code)
    showCopiedNotification.value = true
    setTimeout(() => {
      showCopiedNotification.value = false
    }, 1000)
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
</script>

<style scoped>
.code-block {
  @apply relative bg-gray-900 rounded-lg overflow-hidden;
}

.code-header {
  @apply flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700;
}

.code-content {
  @apply p-4 overflow-x-auto;
}

.code-content pre {
  @apply text-sm text-gray-100 font-mono leading-relaxed;
  tab-size: 2;
}

.code-content code {
  @apply block whitespace-pre;
}
</style>