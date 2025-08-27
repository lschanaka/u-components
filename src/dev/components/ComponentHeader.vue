<template>
  <div class="mb-8 border-b border-gray-200 pb-6">
    <div class="flex items-center justify-between mb-4">
      <h1 class="text-3xl font-bold text-gray-900">{{ title }}</h1>
      <div class="flex items-center space-x-2">
        <span v-if="version" class="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
          v{{ version }}
        </span>
        <span v-if="status" :class="statusClasses" class="px-2 py-1 text-xs font-medium rounded-full">
          {{ status }}
        </span>
      </div>
    </div>
    
    <p class="text-lg text-gray-600 mb-4">{{ description }}</p>
    
    <div class="flex flex-wrap gap-2">
      <span 
        v-for="tag in tags" 
        :key="tag" 
        class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full"
      >
        {{ tag }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title: string
  description: string
  version?: string
  status?: 'stable' | 'beta' | 'alpha' | 'deprecated'
  tags?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  tags: () => []
})

const statusClasses = computed(() => {
  const classes = {
    stable: 'bg-green-100 text-green-800',
    beta: 'bg-yellow-100 text-yellow-800', 
    alpha: 'bg-orange-100 text-orange-800',
    deprecated: 'bg-red-100 text-red-800'
  }
  return classes[props.status || 'stable']
})
</script>