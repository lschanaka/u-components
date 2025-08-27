<template>
  <div class="bg-white border-b border-gray-200 sticky top-0 z-30">
    <div class="max-w-5xl mx-auto px-8 py-3">
      <div class="flex items-center justify-between">
        <!-- Left - Component Name -->
        <div class="flex items-center">
          <h1 class="text-lg font-semibold text-gray-900 mr-6">{{ componentName }}</h1>
          <UBadge :color="statusColor" variant="soft" size="sm">{{ status }}</UBadge>
        </div>
        
        <!-- Center - Quick Links -->
        <nav class="hidden md:flex items-center space-x-1">
          <a
            v-for="section in quickSections"
            :key="section.id"
            :href="`#${section.id}`"
            @click.prevent="scrollToSection(section.id)"
            :class="[
              'px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200',
              activeSection === section.id
                ? 'bg-primary-100 text-primary-700'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            ]"
          >
            {{ section.title }}
          </a>
        </nav>
        
        <!-- Right - Actions -->
        <div class="flex items-center space-x-2">
          <button 
            @click="copyImportStatement"
            class="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100 transition-colors"
            title="Copy import statement"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
            </svg>
          </button>
          <button 
            @click="openPlayground"
            class="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100 transition-colors"
            title="Open playground"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-10 8V6a2 2 0 012-2h8a2 2 0 012 2v16l-5-3-5 3z"/>
            </svg>
          </button>
          
          <!-- Mobile menu button -->
          <button 
            @click="toggleMobileMenu"
            class="md:hidden p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100 transition-colors"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>
      
      <!-- Mobile Navigation -->
      <div v-if="showMobileMenu" class="md:hidden mt-3 pt-3 border-t border-gray-200">
        <nav class="flex flex-wrap gap-2">
          <a
            v-for="section in quickSections"
            :key="section.id"
            :href="`#${section.id}`"
            @click.prevent="scrollToSection(section.id); showMobileMenu = false"
            :class="[
              'px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200',
              activeSection === section.id
                ? 'bg-primary-100 text-primary-700'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            ]"
          >
            {{ section.title }}
          </a>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import UBadge from '@/components/UBadge.vue'

interface Props {
  componentName: string
  status?: 'stable' | 'beta' | 'experimental' | 'deprecated'
  activeSection: string
}

const props = withDefaults(defineProps<Props>(), {
  status: 'stable'
})

const emit = defineEmits<{
  scrollToSection: [sectionId: string]
}>()

const router = useRouter()
const showMobileMenu = ref(false)

const quickSections = [
  { id: 'usage', title: 'Usage' },
  { id: 'variants', title: 'Variants' },
  { id: 'api', title: 'API' },
  { id: 'props', title: 'Props' },
  { id: 'examples', title: 'Examples' }
]

const statusColor = computed(() => {
  switch (props.status) {
    case 'stable': return 'success'
    case 'beta': return 'warning' 
    case 'experimental': return 'error'
    case 'deprecated': return 'gray'
    default: return 'primary'
  }
})

function scrollToSection(sectionId: string) {
  emit('scrollToSection', sectionId)
}

function toggleMobileMenu() {
  showMobileMenu.value = !showMobileMenu.value
}

function copyImportStatement() {
  const importStatement = `import { ${props.componentName} } from '@/components'`
  navigator.clipboard.writeText(importStatement).then(() => {
    // You can implement a proper toast notification here
    console.log('Import statement copied to clipboard!')
  })
}

function openPlayground() {
  // Navigate to playground
  router.push(`/playground/${props.componentName.toLowerCase()}`)
}
</script>