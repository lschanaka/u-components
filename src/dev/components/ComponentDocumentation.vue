<template>
  <div class="component-documentation">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">{{ component.name }}</h1>
      <p v-if="componentData?.description" class="text-lg text-gray-600 mb-6">
        {{ componentData.description }}
      </p>
      
      <!-- Table of Contents -->
      <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 not-prose">
        <h3 class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">On This Page</h3>
        <nav class="space-y-1">
          <a href="#usage" class="block text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200">Basic Usage</a>
          <a v-if="componentData?.examples?.advanced" href="#advanced" class="block text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200">Advanced Usage</a>
          <a href="#playground" class="block text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200">Interactive Playground</a>
          <a href="#props" class="block text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200">Props</a>
          <a v-if="componentData?.events?.length" href="#events" class="block text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200">Events</a>
          <a v-if="componentData?.slots?.length" href="#slots" class="block text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200">Slots</a>
          <a v-if="componentData?.accessibility" href="#accessibility" class="block text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200">Accessibility</a>
        </nav>
      </div>
    </div>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold text-gray-900 mb-6">Basic Usage</h2>
      
      <ComponentExample
        v-for="(example, index) in componentData?.examples?.basic || []"
        :key="`basic-${index}`"
        :title="example.title"
        :description="example.description"
        :code="example.code"
      >
        <component :is="example.component" v-bind="example.props">
          <template v-if="example.slots?.default">{{ example.slots.default }}</template>
        </component>
      </ComponentExample>
    </section>

    <!-- Advanced Usage -->
    <section v-if="componentData?.examples?.advanced" id="advanced" class="mb-12">
      <h2 class="text-2xl font-semibold text-gray-900 mb-6">Advanced Usage</h2>
      
      <ComponentExample
        v-for="(example, index) in componentData.examples.advanced"
        :key="`advanced-${index}`"
        :title="example.title"
        :description="example.description"
        :code="example.code"
      >
        <component :is="example.component" v-bind="example.props">
          <template v-if="example.slots?.default">{{ example.slots.default }}</template>
        </component>
      </ComponentExample>
    </section>

    <!-- Interactive Playground -->
    <section id="playground" class="mb-12">
      <h2 class="text-2xl font-semibold text-gray-900 mb-6">Interactive Playground</h2>
      
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Controls -->
          <div class="space-y-4">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-gray-900">Configuration</h3>
              <UButton size="sm" variant="outline" @click="resetPlayground">Reset</UButton>
            </div>
            
            <div v-for="prop in componentData?.props || []" :key="prop.name" class="space-y-2">
              <label class="text-sm font-medium text-gray-700">{{ prop.name }}</label>
              
              <!-- String/Text Props -->
              <UInput
                v-if="prop.type === 'string'"
                v-model="playgroundProps[prop.name]"
                :placeholder="prop.default || `Enter ${prop.name}`"
                size="sm"
              />
              
              <!-- Number Props -->
              <UInput
                v-else-if="prop.type === 'number'"
                v-model.number="playgroundProps[prop.name]"
                type="number"
                :placeholder="prop.default?.toString() || '0'"
                size="sm"
              />
              
              <!-- Boolean Props -->
              <USwitch
                v-else-if="prop.type === 'boolean'"
                v-model="playgroundProps[prop.name]"
                :label="prop.description"
              />
              
              <!-- Enum/Select Props -->
              <USelect
                v-else-if="prop.options || prop.type.includes('|')"
                v-model="playgroundProps[prop.name]"
                :options="getSelectOptions(prop)"
                placeholder="Select option"
                size="sm"
              />
              
              <!-- Color Props -->
              <UColorPicker
                v-else-if="prop.name.includes('color') || prop.name.includes('Color') || prop.type.includes('color')"
                v-model="playgroundProps[prop.name]"
                size="sm"
              />
              
              <!-- Array Props -->
              <UTextarea
                v-else-if="prop.type.includes('Array') || prop.type.includes('[]')"
                v-model="arrayPropsInput[prop.name]"
                @input="updateArrayProp(prop.name)"
                :placeholder="JSON.stringify(prop.default || [])"
                size="sm"
                :rows="3"
              />
              
              <p v-if="prop.description" class="text-xs text-gray-500 mt-1">
                {{ prop.description }}
              </p>
            </div>
          </div>
          
          <!-- Preview -->
          <div class="space-y-4">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
            
            <div class="border-2 border-dashed border-gray-200 rounded-lg p-6 bg-gray-50">
              <component 
                :is="getPlaygroundComponent()"
                v-bind="cleanProps(playgroundProps)"
              >
                <template v-if="getPlaygroundSlots()?.default">
                  {{ getPlaygroundSlots().default }}
                </template>
              </component>
            </div>
            
            <!-- Generated Code -->
            <div class="mt-6">
              <h4 class="text-sm font-semibold text-gray-700 mb-2">Generated Code</h4>
              <CodeBlock :code="generateCode()" language="vue" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Props Documentation -->
    <section id="props" class="mb-12">
      <h2 class="text-2xl font-semibold text-gray-900 mb-6">Props</h2>
      
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table class="min-w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Default</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="prop in componentData?.props || []" :key="prop.name">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                {{ prop.name }}
                <UBadge v-if="prop.required" size="xs" color="error" class="ml-2">Required</UBadge>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                <code class="bg-gray-100 px-2 py-1 rounded text-xs">{{ prop.type }}</code>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                <code v-if="prop.default" class="bg-gray-100 px-2 py-1 rounded text-xs">{{ prop.default }}</code>
                <span v-else class="text-gray-400">-</span>
              </td>
              <td class="px-6 py-4 text-sm text-gray-600">{{ prop.description }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Events Documentation -->
    <section v-if="componentData?.events?.length" id="events" class="mb-12">
      <h2 class="text-2xl font-semibold text-gray-900 mb-6">Events</h2>
      
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table class="min-w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payload</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="event in componentData.events" :key="event.name">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">@{{ event.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                <code class="bg-gray-100 px-2 py-1 rounded text-xs">{{ event.payload || 'void' }}</code>
              </td>
              <td class="px-6 py-4 text-sm text-gray-600">{{ event.description }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Slots Documentation -->
    <section v-if="componentData?.slots?.length" id="slots" class="mb-12">
      <h2 class="text-2xl font-semibold text-gray-900 mb-6">Slots</h2>
      
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table class="min-w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slot</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Props</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="slot in componentData.slots" :key="slot.name">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">{{ slot.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                <code v-if="slot.props" class="bg-gray-100 px-2 py-1 rounded text-xs">{{ slot.props }}</code>
                <span v-else class="text-gray-400">-</span>
              </td>
              <td class="px-6 py-4 text-sm text-gray-600">{{ slot.description }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Accessibility -->
    <section v-if="componentData?.accessibility" id="accessibility" class="mb-12">
      <h2 class="text-2xl font-semibold text-gray-900 mb-6">Accessibility</h2>
      
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div class="prose max-w-none">
          <div v-html="componentData.accessibility"></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { UInput, USelect, USwitch, UColorPicker, UBadge, UTextarea, UButton } from '@/index'
import ComponentExample from './ComponentExample.vue'
import CodeBlock from './CodeBlock.vue'
import { componentDocumentationData } from '../data/componentData'
import { comprehensiveComponentData } from '../data/comprehensiveComponentData'

interface Props {
  component: {
    id: string
    name: string
  }
}

const props = defineProps<Props>()

// State
const playgroundProps = ref<Record<string, any>>({})
const arrayPropsInput = ref<Record<string, string>>({})

// Computed
const componentData = computed(() => {
  // First try comprehensive data, fallback to basic data
  return comprehensiveComponentData[props.component.id] || componentDocumentationData[props.component.id]
})

// Function to initialize playground props
function initializePlaygroundProps() {
  if (componentData.value?.props) {
    componentData.value.props.forEach(prop => {
      let defaultValue = prop.default
      
      // Parse string representations properly
      if (typeof defaultValue === 'string') {
        // Handle array representations
        if (defaultValue === '[]') {
          defaultValue = []
        } 
        // Handle object representations
        else if (defaultValue === '{}') {
          defaultValue = {}
        }
        // Handle quoted string values like "'primary'" -> "primary"
        else if (defaultValue.startsWith("'") && defaultValue.endsWith("'")) {
          defaultValue = defaultValue.slice(1, -1)
        }
        // Handle quoted string values like '"primary"' -> "primary"  
        else if (defaultValue.startsWith('"') && defaultValue.endsWith('"')) {
          defaultValue = defaultValue.slice(1, -1)
        }
        // Handle undefined string
        else if (defaultValue === 'undefined') {
          defaultValue = getDefaultValue(prop.type)
        }
        // Handle empty string defaults
        else if (defaultValue === "''") {
          defaultValue = ''
        }
      } 
      // If no default value, use type-based default
      else if (defaultValue === undefined || defaultValue === null) {
        defaultValue = getDefaultValue(prop.type)
      }
      
      playgroundProps.value[prop.name] = defaultValue
      
      // Initialize array prop inputs
      if (prop.type.includes('Array') || prop.type.includes('[]')) {
        arrayPropsInput.value[prop.name] = JSON.stringify(defaultValue, null, 2)
      }
    })
  }
}

// Initialize on mount and when component changes
initializePlaygroundProps()
watch(() => props.component.id, () => {
  initializePlaygroundProps()
})

// Methods
function getDefaultValue(type: string) {
  if (type.includes('Array') || type.includes('[]')) {
    return []
  }
  
  switch (type) {
    case 'string': return ''
    case 'number': return 0
    case 'boolean': return false
    // Handle enum types like "'primary' | 'secondary'" - use first option
    default: 
      if (type.includes('|')) {
        const options = type.split('|').map(opt => opt.trim())
        const firstOption = options[0]
        // Remove quotes from first option
        if (firstOption.startsWith("'") && firstOption.endsWith("'")) {
          return firstOption.slice(1, -1)
        }
        if (firstOption.startsWith('"') && firstOption.endsWith('"')) {
          return firstOption.slice(1, -1)
        }
        return firstOption
      }
      return undefined
  }
}

function getPlaygroundComponent() {
  return componentData.value?.component || 'div'
}

function getSelectOptions(prop: any) {
  // If options are explicitly provided
  if (prop.options && Array.isArray(prop.options)) {
    return prop.options.map(opt => ({ label: opt, value: opt }))
  }
  
  // If it's an enum type like "'primary' | 'secondary' | 'tertiary'"
  if (prop.type.includes('|')) {
    const options = prop.type.split('|').map(opt => opt.trim())
    return options.map(opt => {
      // Remove quotes from options
      let cleanOpt = opt
      if (opt.startsWith("'") && opt.endsWith("'")) {
        cleanOpt = opt.slice(1, -1)
      } else if (opt.startsWith('"') && opt.endsWith('"')) {
        cleanOpt = opt.slice(1, -1)
      }
      return { label: cleanOpt, value: cleanOpt }
    })
  }
  
  return []
}

function getPlaygroundSlots() {
  return componentData.value?.examples?.basic?.[0]?.slots || {}
}

function updateArrayProp(propName: string) {
  try {
    const parsed = JSON.parse(arrayPropsInput.value[propName] || '[]')
    playgroundProps.value[propName] = parsed
  } catch {
    // Invalid JSON, keep original value
  }
}

function resetPlayground() {
  if (componentData.value?.props) {
    componentData.value.props.forEach(prop => {
      let defaultValue = prop.default
      
      // Parse string representations properly (same logic as initialization)
      if (typeof defaultValue === 'string') {
        // Handle array representations
        if (defaultValue === '[]') {
          defaultValue = []
        } 
        // Handle object representations
        else if (defaultValue === '{}') {
          defaultValue = {}
        }
        // Handle quoted string values like "'primary'" -> "primary"
        else if (defaultValue.startsWith("'") && defaultValue.endsWith("'")) {
          defaultValue = defaultValue.slice(1, -1)
        }
        // Handle quoted string values like '"primary"' -> "primary"  
        else if (defaultValue.startsWith('"') && defaultValue.endsWith('"')) {
          defaultValue = defaultValue.slice(1, -1)
        }
        // Handle undefined string
        else if (defaultValue === 'undefined') {
          defaultValue = getDefaultValue(prop.type)
        }
        // Handle empty string defaults
        else if (defaultValue === "''") {
          defaultValue = ''
        }
      } 
      // If no default value, use type-based default
      else if (defaultValue === undefined || defaultValue === null) {
        defaultValue = getDefaultValue(prop.type)
      }
      
      playgroundProps.value[prop.name] = defaultValue
      
      // Reset array prop inputs
      if (prop.type.includes('Array') || prop.type.includes('[]')) {
        arrayPropsInput.value[prop.name] = JSON.stringify(defaultValue, null, 2)
      }
    })
  }
}

function cleanProps(props: Record<string, any>) {
  const cleaned: Record<string, any> = {}
  Object.entries(props).forEach(([key, value]) => {
    if (value !== undefined && value !== '' && value !== null) {
      cleaned[key] = value
    }
  })
  return cleaned
}

function generateCode() {
  const cleanedProps = cleanProps(playgroundProps.value)
  const componentName = componentData.value?.component?.name || componentData.value?.component || 'UComponent'
  const slots = getPlaygroundSlots()
  
  let propsString = ''
  Object.entries(cleanedProps).forEach(([key, value]) => {
    if (typeof value === 'string') {
      propsString += ` ${key}="${value}"`
    } else if (typeof value === 'boolean') {
      propsString += value ? ` ${key}` : ''
    } else {
      propsString += ` :${key}="${JSON.stringify(value)}"`
    }
  })
  
  const hasSlots = slots.default
  
  if (hasSlots) {
    return `<template>
  <${componentName}${propsString}>
    ${slots.default}
  </${componentName}>
</template>`
  } else {
    return `<template>
  <${componentName}${propsString} />
</template>`
  }
}
</script>

<style scoped>
.component-documentation {
  @apply max-w-none;
}

.prose {
  @apply text-gray-700;
}

.prose h1 {
  @apply text-3xl font-bold text-gray-900 mb-6;
}

.prose h2 {
  @apply text-2xl font-semibold text-gray-900 mt-8 mb-4;
}

.prose h3 {
  @apply text-xl font-semibold text-gray-900 mt-6 mb-3;
}

.prose p {
  @apply mb-4 leading-relaxed;
}
</style>