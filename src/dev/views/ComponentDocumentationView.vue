<template>
  <ComponentDocumentationLayoutCentered
    v-if="componentConfig"
    :component-name="componentConfig.name || 'Unknown Component'"
    :component-description="componentConfig.description || 'Component documentation is loading or not found.'"
    :status="componentConfig.status || 'experimental'"
    :version="componentConfig.version || '0.1.0'"
    :props="componentConfig.props || []"
    :events="componentConfig.events || []"
    :slots="componentConfig.slots || []"
    :accessibility-features="componentConfig.accessibilityFeatures || []"
    :best-practices="componentConfig.bestPractices || { dos: [], donts: [] }"
  >
    <template #usage>
      <component v-if="componentConfig.examples.usage" :is="componentConfig.examples.usage" />
    </template>

    <template #sizes>
      <component v-if="componentConfig.examples.sizes" :is="componentConfig.examples.sizes" />
    </template>

    <template #variants>
      <component v-if="componentConfig.examples.variants" :is="componentConfig.examples.variants" />
    </template>

    <template #colors>
      <component v-if="componentConfig.examples.colors" :is="componentConfig.examples.colors" />
    </template>

    <template #states>
      <component v-if="componentConfig.examples.states" :is="componentConfig.examples.states" />
    </template>

    <template #validation>
      <component v-if="componentConfig.examples.validation" :is="componentConfig.examples.validation" />
    </template>

    <template #examples>
      <component v-if="componentConfig.examples.advanced" :is="componentConfig.examples.advanced" />
    </template>
  </ComponentDocumentationLayoutCentered>
  
  <div v-else class="text-center py-12">
    <h1 class="text-2xl font-bold text-gray-900 mb-4">Component Not Found</h1>
    <p class="text-gray-600 mb-4">The component "{{ $route.params.component }}" could not be found.</p>
    <router-link to="/" class="text-blue-600 hover:text-blue-800">Return to Home</router-link>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ComponentDocumentation from '../components/ComponentDocumentation.vue'

const route = useRoute()

// Import component data
import { 
  formComponents, 
  advancedComponents, 
  layoutComponents, 
  feedbackComponents 
} from '../data/componentCategories'

const allComponents = [
  ...formComponents,
  ...advancedComponents,
  ...layoutComponents,
  ...feedbackComponents
]

const componentData = computed(() => {
  const componentId = route.params.component as string
  return allComponents.find(c => c.id === componentId)
})

function navigateToSection(componentId: string, sectionId?: string) {
  // This would handle section navigation within the component
  // For now, just scroll to the section
  if (sectionId) {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}
</script>