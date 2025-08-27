<template>
  <div class="u-data-table">
    <!-- Header with actions -->
    <div v-if="showHeader" class="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h3 v-if="title" class="text-lg font-semibold text-gray-900 dark:text-gray-100">{{ title }}</h3>
        <p v-if="description" class="text-sm text-gray-500 dark:text-gray-400">{{ description }}</p>
      </div>
      
      <div class="flex items-center gap-2">
        <!-- Search -->
        <div v-if="searchable" class="relative">
          <UInput
            v-model="searchQuery"
            placeholder="Search..."
            class="w-64"
            :icon="SearchIcon"
            clearable
          />
        </div>
        
        <!-- Column visibility toggle -->
        <UDropdown v-if="columnToggle">
          <UButton variant="outline" size="sm">
            <ColumnsIcon class="h-4 w-4 mr-1" />
            Columns
          </UButton>
          
          <template #content>
            <div class="p-2 space-y-1">
              <label
                v-for="column in columns"
                :key="column.key"
                class="flex items-center space-x-2 px-2 py-1 hover:bg-gray-50 dark:hover:bg-gray-800 rounded cursor-pointer"
              >
                <UCheckbox
                  :modelValue="visibleColumns.includes(column.key)"
                  @update:modelValue="toggleColumn(column.key)"
                />
                <span class="text-sm">{{ column.title }}</span>
              </label>
            </div>
          </template>
        </UDropdown>
        
        <!-- Export button -->
        <UButton v-if="exportable" variant="outline" size="sm" @click="exportData">
          <DownloadIcon class="h-4 w-4 mr-1" />
          Export
        </UButton>
      </div>
    </div>

    <!-- Table -->
    <div class="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <!-- Header -->
          <thead class="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th
                v-if="selectable"
                class="px-4 py-3 text-left"
                scope="col"
              >
                <UCheckbox
                  :modelValue="allSelected"
                  :indeterminate="someSelected"
                  @update:modelValue="toggleSelectAll"
                />
              </th>
              
              <th
                v-for="column in visibleColumnsData"
                :key="column.key"
                :class="[
                  'px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider',
                  { 'cursor-pointer select-none hover:bg-gray-100 dark:hover:bg-gray-700': column.sortable }
                ]"
                scope="col"
                @click="column.sortable && sort(column.key)"
              >
                <div class="flex items-center space-x-1">
                  <span>{{ column.title }}</span>
                  <div v-if="column.sortable" class="flex flex-col">
                    <ChevronUpIcon
                      :class="[
                        'h-3 w-3 transition-colors',
                        sortKey === column.key && sortDirection === 'asc'
                          ? 'text-primary-500'
                          : 'text-gray-300 dark:text-gray-600'
                      ]"
                    />
                    <ChevronDownIcon
                      :class="[
                        'h-3 w-3 -mt-1 transition-colors',
                        sortKey === column.key && sortDirection === 'desc'
                          ? 'text-primary-500'
                          : 'text-gray-300 dark:text-gray-600'
                      ]"
                    />
                  </div>
                </div>
              </th>
              
              <th v-if="actions && actions.length > 0" class="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          
          <!-- Body -->
          <tbody class="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
            <tr
              v-for="(item, index) in paginatedData"
              :key="getRowKey(item, index)"
              :class="[
                'hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors',
                { 'bg-primary-50 dark:bg-primary-950': selectedItems.includes(getRowKey(item, index)) }
              ]"
            >
              <td v-if="selectable" class="px-4 py-4 whitespace-nowrap">
                <UCheckbox
                  :modelValue="selectedItems.includes(getRowKey(item, index))"
                  @update:modelValue="toggleSelect(getRowKey(item, index))"
                />
              </td>
              
              <td
                v-for="column in visibleColumnsData"
                :key="column.key"
                class="px-4 py-4 whitespace-nowrap"
              >
                <slot
                  :name="`cell-${column.key}`"
                  :item="item"
                  :value="getNestedValue(item, column.key)"
                  :column="column"
                >
                  <component
                    v-if="column.component"
                    :is="column.component"
                    :item="item"
                    :value="getNestedValue(item, column.key)"
                  />
                  <span
                    v-else
                    :class="[
                      'text-sm',
                      column.key === 'status' ? getStatusClasses(getNestedValue(item, column.key)) : 'text-gray-900 dark:text-gray-100'
                    ]"
                  >
                    {{ formatCellValue(getNestedValue(item, column.key), column) }}
                  </span>
                </slot>
              </td>
              
              <td v-if="actions && actions.length > 0" class="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div class="flex items-center justify-end space-x-1">
                  <UButton
                    v-for="action in actions"
                    :key="action.key"
                    :variant="action.variant || 'ghost'"
                    :color="action.color || 'gray'"
                    size="sm"
                    @click="action.handler(item, index)"
                    :disabled="action.disabled && action.disabled(item)"
                  >
                    <component v-if="action.icon" :is="action.icon" class="h-4 w-4" />
                    {{ action.label }}
                  </UButton>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- Empty state -->
      <div
        v-if="paginatedData.length === 0"
        class="text-center py-12 bg-white dark:bg-gray-900"
      >
        <EmptyIcon class="mx-auto h-12 w-12 text-gray-400 dark:text-gray-600" />
        <h3 class="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">No data</h3>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {{ searchQuery ? 'No results match your search.' : 'No data available to display.' }}
        </p>
      </div>
    </div>

    <!-- Pagination -->
    <div
      v-if="paginate && filteredData.length > pageSize"
      class="mt-4 flex items-center justify-between"
    >
      <div class="text-sm text-gray-700 dark:text-gray-300">
        Showing {{ (currentPage - 1) * pageSize + 1 }} to {{ Math.min(currentPage * pageSize, filteredData.length) }}
        of {{ filteredData.length }} results
      </div>
      
      <UPagination
        v-model="currentPage"
        :total="Math.ceil(filteredData.length / pageSize)"
        :show-edges="true"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { UInput, UButton, UCheckbox, UDropdown, UPagination } from '@/index'

interface Column {
  key: string
  title: string
  sortable?: boolean
  component?: any
  formatter?: (value: any) => string
  width?: string
}

interface Action {
  key: string
  label: string
  icon?: any
  variant?: string
  color?: string
  handler: (item: any, index: number) => void
  disabled?: (item: any) => boolean
}

interface Props {
  data: Array<any>
  columns: Column[]
  actions?: Action[]
  title?: string
  description?: string
  searchable?: boolean
  sortable?: boolean
  selectable?: boolean
  paginate?: boolean
  pageSize?: number
  exportable?: boolean
  columnToggle?: boolean
  showHeader?: boolean
  rowKey?: string
}

const props = withDefaults(defineProps<Props>(), {
  pageSize: 10,
  searchable: true,
  sortable: true,
  selectable: false,
  paginate: true,
  exportable: false,
  columnToggle: true,
  showHeader: true,
  rowKey: 'id'
})

const emit = defineEmits<{
  select: [selectedItems: string[]]
  sort: [key: string, direction: 'asc' | 'desc']
  export: [data: any[]]
}>()

// State
const searchQuery = ref('')
const currentPage = ref(1)
const sortKey = ref('')
const sortDirection = ref<'asc' | 'desc'>('asc')
const selectedItems = ref<string[]>([])
const visibleColumns = ref<string[]>(props.columns.map(col => col.key))

// Computed
const visibleColumnsData = computed(() => 
  props.columns.filter(col => visibleColumns.value.includes(col.key))
)

const filteredData = computed(() => {
  let result = [...props.data]
  
  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(item => 
      props.columns.some(col => {
        const value = getNestedValue(item, col.key)
        return String(value).toLowerCase().includes(query)
      })
    )
  }
  
  // Sort
  if (sortKey.value) {
    result.sort((a, b) => {
      const aVal = getNestedValue(a, sortKey.value)
      const bVal = getNestedValue(b, sortKey.value)
      
      let comparison = 0
      if (aVal < bVal) comparison = -1
      if (aVal > bVal) comparison = 1
      
      return sortDirection.value === 'desc' ? -comparison : comparison
    })
  }
  
  return result
})

const paginatedData = computed(() => {
  if (!props.paginate) return filteredData.value
  
  const start = (currentPage.value - 1) * props.pageSize
  const end = start + props.pageSize
  return filteredData.value.slice(start, end)
})

const allSelected = computed(() => 
  paginatedData.value.length > 0 && 
  paginatedData.value.every(item => selectedItems.value.includes(getRowKey(item, 0)))
)

const someSelected = computed(() => 
  selectedItems.value.length > 0 && !allSelected.value
)

// Methods
function getNestedValue(obj: any, path: string) {
  return path.split('.').reduce((current, prop) => current?.[prop], obj)
}

function getRowKey(item: any, index: number): string {
  return getNestedValue(item, props.rowKey) || String(index)
}

function formatCellValue(value: any, column: Column): string {
  if (column.formatter) {
    return column.formatter(value)
  }
  
  if (value === null || value === undefined) return ''
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  if (typeof value === 'object' && value instanceof Date) {
    return value.toLocaleDateString()
  }
  
  return String(value)
}

function getStatusClasses(status: string): string {
  const statusLower = String(status).toLowerCase()
  
  const statusMap: Record<string, string> = {
    active: 'text-success-600 bg-success-50 px-2 py-1 rounded-full text-xs font-medium',
    inactive: 'text-gray-600 bg-gray-50 px-2 py-1 rounded-full text-xs font-medium',
    pending: 'text-warning-600 bg-warning-50 px-2 py-1 rounded-full text-xs font-medium',
    error: 'text-error-600 bg-error-50 px-2 py-1 rounded-full text-xs font-medium',
    success: 'text-success-600 bg-success-50 px-2 py-1 rounded-full text-xs font-medium'
  }
  
  return statusMap[statusLower] || 'text-gray-900 dark:text-gray-100'
}

function sort(key: string) {
  if (sortKey.value === key) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortDirection.value = 'asc'
  }
  
  emit('sort', key, sortDirection.value)
}

function toggleSelect(itemKey: string) {
  const index = selectedItems.value.indexOf(itemKey)
  if (index > -1) {
    selectedItems.value.splice(index, 1)
  } else {
    selectedItems.value.push(itemKey)
  }
  
  emit('select', selectedItems.value)
}

function toggleSelectAll() {
  if (allSelected.value) {
    // Deselect all visible items
    paginatedData.value.forEach(item => {
      const key = getRowKey(item, 0)
      const index = selectedItems.value.indexOf(key)
      if (index > -1) {
        selectedItems.value.splice(index, 1)
      }
    })
  } else {
    // Select all visible items
    paginatedData.value.forEach(item => {
      const key = getRowKey(item, 0)
      if (!selectedItems.value.includes(key)) {
        selectedItems.value.push(key)
      }
    })
  }
  
  emit('select', selectedItems.value)
}

function toggleColumn(columnKey: string) {
  const index = visibleColumns.value.indexOf(columnKey)
  if (index > -1) {
    visibleColumns.value.splice(index, 1)
  } else {
    visibleColumns.value.push(columnKey)
  }
}

function exportData() {
  emit('export', filteredData.value)
}

// Watch for data changes to reset pagination
watch(() => props.data, () => {
  currentPage.value = 1
  selectedItems.value = []
})

watch(searchQuery, () => {
  currentPage.value = 1
})

// Icons
const SearchIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>`
}

const ColumnsIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" /></svg>`
}

const DownloadIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`
}

const ChevronUpIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" /></svg>`
}

const ChevronDownIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>`
}

const EmptyIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`
}
</script>

<style scoped>
.u-data-table {
  @apply w-full;
}
</style>