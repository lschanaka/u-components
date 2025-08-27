<template>
  <div class="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
    <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-semibold text-gray-900">{{ title }}</h3>
        <div class="flex items-center space-x-2">
          <button
            @click="showCode = !showCode"
            class="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
          >
            {{ showCode ? 'Hide Code' : 'Show Code' }}
          </button>
          <button
            v-if="copyCode"
            @click="copyToClipboard"
            class="px-3 py-1 text-sm bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-md transition-colors"
          >
            Copy
          </button>
        </div>
      </div>
      <p v-if="description" class="text-sm text-gray-600 mt-2">{{ description }}</p>
    </div>
    
    <div class="p-6">
      <div class="mb-4">
        <slot name="example" />
      </div>
      
      <div v-if="showCode" class="border-t border-gray-200 pt-4">
        <CodeBlock :code="code" :language="language" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CodeBlock from './CodeBlock.vue'

interface Props {
  title: string
  description?: string
  code: string
  language?: string
  copyCode?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  language: 'vue',
  copyCode: true
})

const showCode = ref(false)

async function copyToClipboard() {
  try {
    await navigator.clipboard.writeText(props.code)
  } catch (err) {
    console.error('Failed to copy code:', err)
  }
}
</script>