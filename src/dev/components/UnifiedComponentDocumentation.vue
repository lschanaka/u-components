<template>
  <ComponentDocumentationLayoutWithRightSidebar
    :component-name="componentConfig.name || 'Unknown Component'"
    :component-description="componentConfig.description || 'Component documentation is loading or not found.'"
    :status="componentConfig.status || 'experimental'"
    :version="componentConfig.version || '0.1.0'"
    :props="componentConfig.props || []"
    :events="componentConfig.events || []"
    :slots="componentConfig.slots || []"
    :accessibility-features="componentConfig.accessibilityFeatures || []"
    :best-practices="componentConfig.bestPractices || { dos: [], donts: [] }"
    :example-count="getExampleCount(componentConfig.examples)"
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
  </ComponentDocumentationLayoutWithRightSidebar>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ComponentDocumentationLayoutWithRightSidebar from './ComponentDocumentationLayoutWithRightSidebar.vue'
import { componentConfigurations, type ComponentConfig } from '../data/componentConfigs'

const route = useRoute()

// Get component name from route
const componentName = computed(() => {
  const name = route.params.component as string
  const normalizedName = name ? name.toLowerCase() : ''
  
  // Debug: Log route information
  if (process.env.NODE_ENV === 'development') {
    console.log('Full route path:', route.path)
    console.log('Route params:', route.params)
    console.log('Extracted component name:', normalizedName)
  }
  
  return normalizedName
})

// Get component configuration
const componentConfig = computed<ComponentConfig>(() => {
  const config = componentConfigurations[componentName.value]
  
  // Debug: Log to help identify the issue
  if (process.env.NODE_ENV === 'development') {
    console.log('Route component name:', componentName.value)
    console.log('Available configurations:', Object.keys(componentConfigurations))
    console.log('Found config:', config ? config.name : 'Not found, using default')
  }
  
  // If config found, return it
  if (config) {
    return config
  }
  
  // If no config found but we have a component name, create a basic one
  if (componentName.value) {
    const capitalizedName = componentName.value.charAt(0).toUpperCase() + componentName.value.slice(1)
    return {
      ...componentConfigurations.default,
      name: `U${capitalizedName}`,
      description: `${capitalizedName} component documentation is being developed. Check back soon for comprehensive examples and API documentation.`
    }
  }
  
  return componentConfigurations.default
})

// Get example count from configuration
const getExampleCount = (examples: any) => {
  if (!examples) return 0
  return Object.keys(examples).filter(key => examples[key]).length
}
</script>