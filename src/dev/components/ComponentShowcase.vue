<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-8">
    <!-- Header -->
    <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-gray-900">{{ title }}</h3>
          <p v-if="description" class="text-sm text-gray-600 mt-1">{{ description }}</p>
        </div>
        <div class="flex items-center space-x-2">
          <button
            @click="activeTab = 'preview'"
            :class="[
              'px-3 py-1 text-sm font-medium rounded-md transition-colors',
              activeTab === 'preview'
                ? 'bg-primary-100 text-primary-700'
                : 'text-gray-500 hover:text-gray-700'
            ]"
          >
            Preview
          </button>
          <button
            @click="activeTab = 'code'"
            :class="[
              'px-3 py-1 text-sm font-medium rounded-md transition-colors',
              activeTab === 'code'
                ? 'bg-primary-100 text-primary-700'
                : 'text-gray-500 hover:text-gray-700'
            ]"
          >
            Code
          </button>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="p-6">
      <!-- Preview Tab -->
      <div v-show="activeTab === 'preview'" class="space-y-4">
        <slot name="preview" />
      </div>

      <!-- Code Tab -->
      <div v-show="activeTab === 'code'">
        <slot name="code" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  title: string
  description?: string
}

defineProps<Props>()

const activeTab = ref<'preview' | 'code'>('preview')
</script>

<style scoped>
/* Additional styles if needed */
</style>