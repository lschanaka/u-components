<template>
  <div class="overflow-hidden bg-white rounded-lg border border-gray-200">
    <div class="px-6 py-4 bg-gray-50 border-b border-gray-200">
      <h3 class="text-lg font-semibold text-gray-900">{{ title }}</h3>
      <p v-if="description" class="text-sm text-gray-600 mt-1">{{ description }}</p>
    </div>
    
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th 
              v-for="column in columns" 
              :key="column.key"
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              {{ column.label }}
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="(item, index) in items" :key="index" class="hover:bg-gray-50">
            <td 
              v-for="column in columns" 
              :key="column.key"
              class="px-6 py-4 whitespace-nowrap text-sm"
              :class="getCellClass(column, item)"
            >
              <template v-if="column.key === 'name'">
                <code class="px-2 py-1 bg-gray-100 rounded text-xs font-mono text-gray-800">
                  {{ item[column.key] }}
                </code>
              </template>
              
              <template v-else-if="column.key === 'type'">
                <span class="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-mono">
                  {{ item[column.key] }}
                </span>
              </template>
              
              <template v-else-if="column.key === 'default'">
                <code v-if="item[column.key] !== undefined" class="text-xs text-gray-600">
                  {{ formatDefault(item[column.key]) }}
                </code>
                <span v-else class="text-gray-400 text-xs">—</span>
              </template>
              
              <template v-else-if="column.key === 'required'">
                <span 
                  :class="item[column.key] ? 'text-red-600' : 'text-gray-400'"
                  class="text-xs font-medium"
                >
                  {{ item[column.key] ? 'Yes' : 'No' }}
                </span>
              </template>
              
              <template v-else>
                <span class="text-gray-900">{{ item[column.key] }}</span>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Column {
  key: string
  label: string
}

interface Props {
  title: string
  description?: string
  columns: Column[]
  items: Record<string, any>[]
}

defineProps<Props>()

function getCellClass(column: Column, item: Record<string, any>) {
  if (column.key === 'description') {
    return 'text-gray-600'
  }
  return 'text-gray-900'
}

function formatDefault(value: any) {
  if (typeof value === 'string') {
    return `"${value}"`
  }
  if (value === null) {
    return 'null'
  }
  if (value === undefined) {
    return 'undefined'
  }
  return String(value)
}
</script>