<template>
  <div class="best-practices-guide prose max-w-none">
    <h1>Development Best Practices</h1>
    
    <p class="lead">
      This guide outlines the development best practices, design patterns, and architectural decisions 
      that make this UI component library robust, maintainable, and user-friendly.
    </p>

    <!-- Table of Contents -->
    <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 not-prose">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Table of Contents</h2>
      <nav class="space-y-2">
        <a v-for="section in sections" :key="section.id" :href="`#${section.id}`" class="block text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200">
          {{ section.title }}
        </a>
      </nav>
    </div>

    <!-- Architecture Patterns -->
    <section id="architecture">
      <h2>Architecture Patterns</h2>
      
      <h3>Composition API First</h3>
      <p>
        All components are built using Vue 3's Composition API with TypeScript for better type safety,
        composition, and reusability. This provides several advantages:
      </p>
      
      <ul>
        <li><strong>Better TypeScript Integration:</strong> Full type inference and IDE support</li>
        <li><strong>Logic Reusability:</strong> Composables for shared functionality</li>
        <li><strong>Performance:</strong> Better tree-shaking and smaller bundle sizes</li>
        <li><strong>Maintainability:</strong> Cleaner separation of concerns</li>
      </ul>

      <ComponentExample
        title="Composable Pattern Example"
        :code="composableExample"
        language="typescript"
      >
        <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded">
          <pre class="text-sm"><code>{{ composableExample }}</code></pre>
        </div>
      </ComponentExample>

      <h3>Variant System</h3>
      <p>
        Components use a flexible variant system that allows for consistent styling while
        maintaining customizability. The system includes:
      </p>
      
      <ul>
        <li><strong>Size variants:</strong> xs, sm, md, lg, xl</li>
        <li><strong>Color variants:</strong> primary, success, warning, error, gray</li>
        <li><strong>Style variants:</strong> solid, outline, ghost, soft</li>
        <li><strong>Dark mode support:</strong> Automatic dark mode variants</li>
      </ul>

      <ComponentExample
        title="Variant System Demo"
        :code="variantExample"
      >
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2">
            <UButton v-for="color in colors" :key="color" :color="color" size="sm">
              {{ color }}
            </UButton>
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton v-for="variant in variants" :key="variant" :variant="variant" size="sm">
              {{ variant }}
            </UButton>
          </div>
        </div>
      </ComponentExample>
    </section>

    <!-- Component Design -->
    <section id="component-design">
      <h2>Component Design Principles</h2>
      
      <h3>Prop Validation</h3>
      <p>
        All components use comprehensive TypeScript interfaces for props with sensible defaults.
        This ensures type safety and clear API documentation.
      </p>

      <ComponentExample
        title="TypeScript Prop Interface"
        :code="propExample"
        language="typescript"
      >
        <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded">
          <pre class="text-sm"><code>{{ propExample }}</code></pre>
        </div>
      </ComponentExample>

      <h3>Accessible by Default</h3>
      <p>
        Accessibility is built into every component from the ground up:
      </p>
      
      <ul>
        <li><strong>ARIA Labels:</strong> Proper labeling for screen readers</li>
        <li><strong>Keyboard Navigation:</strong> Full keyboard support</li>
        <li><strong>Focus Management:</strong> Logical focus order and indicators</li>
        <li><strong>Color Contrast:</strong> WCAG AA compliant contrast ratios</li>
        <li><strong>Semantic HTML:</strong> Proper HTML structure and roles</li>
      </ul>

      <h3>Flexible Slots</h3>
      <p>
        Components provide strategic slot placement for maximum customization while
        maintaining consistent behavior:
      </p>

      <ComponentExample
        title="Flexible Slot Usage"
        :code="slotExample"
      >
        <div class="space-y-4">
          <UButton>
            <template #leading>
              <PlusIcon class="h-4 w-4" />
            </template>
            Add Item
            <template #trailing>
              <ChevronDownIcon class="h-4 w-4" />
            </template>
          </UButton>
        </div>
      </ComponentExample>
    </section>

    <!-- Styling Approach -->
    <section id="styling">
      <h2>Styling Approach</h2>
      
      <h3>Tailwind CSS + CSS Custom Properties</h3>
      <p>
        The styling system combines Tailwind CSS for utility classes with CSS custom properties
        for dynamic theming. This approach provides:
      </p>
      
      <ul>
        <li><strong>Consistency:</strong> Unified design system across all components</li>
        <li><strong>Performance:</strong> Optimized CSS with minimal runtime overhead</li>
        <li><strong>Flexibility:</strong> Easy customization and theming</li>
        <li><strong>Dark Mode:</strong> Automatic dark mode support</li>
      </ul>

      <h3>Design Tokens</h3>
      <p>
        Design decisions are encoded as design tokens for consistency and maintainability:
      </p>

      <ComponentExample
        title="Design Tokens Example"
        :code="tokensExample"
        language="css"
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 class="font-semibold mb-2">Color Palette</h4>
            <div class="space-y-1">
              <div v-for="(color, name) in colorTokens" :key="name" class="flex items-center space-x-2">
                <div :class="['w-4 h-4 rounded border', `bg-${name}-500`]"></div>
                <span class="text-sm">{{ name }}</span>
              </div>
            </div>
          </div>
          <div>
            <h4 class="font-semibold mb-2">Spacing Scale</h4>
            <div class="space-y-1">
              <div v-for="(size, name) in spacingTokens" :key="name" class="flex items-center space-x-2">
                <div :class="['bg-primary-500 rounded', `w-${name} h-2`]"></div>
                <span class="text-sm">{{ name }} ({{ size }})</span>
              </div>
            </div>
          </div>
        </div>
      </ComponentExample>
    </section>

    <!-- Performance -->
    <section id="performance">
      <h2>Performance Optimization</h2>
      
      <h3>Tree Shaking</h3>
      <p>
        Individual component imports enable tree shaking for optimal bundle sizes:
      </p>

      <ComponentExample
        title="Tree Shaking Example"
        :code="treeShakingExample"
        language="typescript"
      >
        <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded">
          <pre class="text-sm"><code>{{ treeShakingExample }}</code></pre>
        </div>
      </ComponentExample>

      <h3>Lazy Loading</h3>
      <p>
        Complex components support lazy loading and code splitting for better performance:
      </p>

      <ul>
        <li><strong>Dynamic Imports:</strong> Load components only when needed</li>
        <li><strong>Skeleton Loading:</strong> Smooth loading states</li>
        <li><strong>Virtual Scrolling:</strong> Efficient rendering of large lists</li>
        <li><strong>Debounced Events:</strong> Optimized event handling</li>
      </ul>

      <h3>Memory Management</h3>
      <p>
        Proper cleanup and memory management prevent memory leaks:
      </p>

      <ComponentExample
        title="Cleanup Pattern"
        :code="cleanupExample"
        language="typescript"
      >
        <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded">
          <pre class="text-sm"><code>{{ cleanupExample }}</code></pre>
        </div>
      </ComponentExample>
    </section>

    <!-- Testing -->
    <section id="testing">
      <h2>Testing Strategy</h2>
      
      <h3>Unit Testing</h3>
      <p>
        Every component includes comprehensive unit tests covering:
      </p>
      
      <ul>
        <li><strong>Props:</strong> All prop combinations and edge cases</li>
        <li><strong>Events:</strong> User interactions and event emissions</li>
        <li><strong>Slots:</strong> Slot content rendering and fallbacks</li>
        <li><strong>Accessibility:</strong> ARIA attributes and keyboard navigation</li>
      </ul>

      <h3>Integration Testing</h3>
      <p>
        Integration tests ensure components work together seamlessly:
      </p>

      <ul>
        <li><strong>Component Composition:</strong> Complex component interactions</li>
        <li><strong>Theme Integration:</strong> Consistent theming across components</li>
        <li><strong>Form Integration:</strong> Form validation and submission</li>
      </ul>

      <h3>Visual Regression Testing</h3>
      <p>
        Automated visual testing catches design regressions:
      </p>

      <ul>
        <li><strong>Component Screenshots:</strong> Visual diff testing</li>
        <li><strong>Responsive Testing:</strong> Multiple viewport sizes</li>
        <li><strong>Theme Testing:</strong> Light and dark mode variants</li>
      </ul>
    </section>

    <!-- Documentation -->
    <section id="documentation">
      <h2>Documentation Best Practices</h2>
      
      <h3>Interactive Examples</h3>
      <p>
        All components include interactive examples with editable code:
      </p>

      <ul>
        <li><strong>Live Preview:</strong> Real-time component rendering</li>
        <li><strong>Code Examples:</strong> Copy-paste ready code snippets</li>
        <li><strong>Prop Playground:</strong> Interactive prop exploration</li>
        <li><strong>API Reference:</strong> Complete prop, event, and slot documentation</li>
      </ul>

      <h3>Accessibility Documentation</h3>
      <p>
        Each component includes accessibility guidelines and implementation notes:
      </p>

      <ul>
        <li><strong>Keyboard Shortcuts:</strong> All available keyboard interactions</li>
        <li><strong>Screen Reader Support:</strong> ARIA label recommendations</li>
        <li><strong>Focus Management:</strong> Focus behavior documentation</li>
        <li><strong>Usage Guidelines:</strong> When and how to use components</li>
      </ul>
    </section>

    <!-- Developer Experience -->
    <section id="developer-experience">
      <h2>Developer Experience</h2>
      
      <h3>TypeScript Support</h3>
      <p>
        Full TypeScript support with comprehensive type definitions:
      </p>

      <ul>
        <li><strong>Type Safety:</strong> Compile-time error checking</li>
        <li><strong>IntelliSense:</strong> Auto-completion and inline documentation</li>
        <li><strong>Generic Components:</strong> Type-safe prop interfaces</li>
        <li><strong>Utility Types:</strong> Helper types for common patterns</li>
      </ul>

      <h3>Development Tools</h3>
      <p>
        Integrated development tools for better productivity:
      </p>

      <ul>
        <li><strong>Hot Module Replacement:</strong> Instant development feedback</li>
        <li><strong>Component Inspector:</strong> Vue devtools integration</li>
        <li><strong>Linting:</strong> ESLint and Prettier configuration</li>
        <li><strong>Build Tools:</strong> Optimized Vite configuration</li>
      </ul>

      <h3>IDE Integration</h3>
      <p>
        Excellent IDE support with proper configuration:
      </p>

      <ul>
        <li><strong>Vue Language Features:</strong> Vetur/Volar support</li>
        <li><strong>Emmet Integration:</strong> HTML expansion shortcuts</li>
        <li><strong>Path Mapping:</strong> Proper module resolution</li>
        <li><strong>Debugging:</strong> Source map support</li>
      </ul>
    </section>

    <!-- Future Considerations -->
    <section id="future">
      <h2>Future Considerations</h2>
      
      <h3>Framework Agnostic</h3>
      <p>
        Design patterns that could be adapted for other frameworks:
      </p>

      <ul>
        <li><strong>Web Components:</strong> Framework-agnostic custom elements</li>
        <li><strong>Headless Components:</strong> Logic separated from presentation</li>
        <li><strong>Design System:</strong> Consistent design language</li>
        <li><strong>Token-based Theming:</strong> Universal design tokens</li>
      </ul>

      <h3>Performance Monitoring</h3>
      <p>
        Built-in performance monitoring and optimization:
      </p>

      <ul>
        <li><strong>Bundle Analysis:</strong> Automated bundle size reporting</li>
        <li><strong>Performance Metrics:</strong> Component render timing</li>
        <li><strong>Memory Profiling:</strong> Leak detection and prevention</li>
        <li><strong>Core Web Vitals:</strong> Real user monitoring</li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
import { UButton, UBadge } from '@/index'
import ComponentExample from './ComponentExample.vue'

// Icons
const PlusIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>`
}

const ChevronDownIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>`
}

// Data
const sections = [
  { id: 'architecture', title: 'Architecture Patterns' },
  { id: 'component-design', title: 'Component Design Principles' },
  { id: 'styling', title: 'Styling Approach' },
  { id: 'performance', title: 'Performance Optimization' },
  { id: 'testing', title: 'Testing Strategy' },
  { id: 'documentation', title: 'Documentation Best Practices' },
  { id: 'developer-experience', title: 'Developer Experience' },
  { id: 'future', title: 'Future Considerations' }
]

const colors = ['primary', 'success', 'warning', 'error', 'gray']
const variants = ['solid', 'outline', 'ghost', 'soft']

const colorTokens = {
  primary: '#0ea5e9',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  gray: '#6b7280'
}

const spacingTokens = {
  1: '0.25rem',
  2: '0.5rem',
  4: '1rem',
  8: '2rem',
  16: '4rem'
}

// Code examples
const composableExample = `// useTheme.ts
import { ref, computed } from 'vue'

export function useTheme() {
  const currentMode = ref<'light' | 'dark' | 'auto'>('auto')
  
  const isDark = computed(() => {
    if (currentMode.value === 'auto') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return currentMode.value === 'dark'
  })
  
  return {
    currentMode,
    isDark,
    toggleMode: () => {
      const modes = ['light', 'dark', 'auto']
      const nextIndex = (modes.indexOf(currentMode.value) + 1) % 3
      currentMode.value = modes[nextIndex] as any
    }
  }
}`

const variantExample = `<template>
  <div class="space-y-4">
    <!-- Color variants -->
    <div class="flex gap-2">
      <UButton color="primary">Primary</UButton>
      <UButton color="success">Success</UButton>
      <UButton color="warning">Warning</UButton>
      <UButton color="error">Error</UButton>
    </div>
    
    <!-- Style variants -->
    <div class="flex gap-2">
      <UButton variant="solid">Solid</UButton>
      <UButton variant="outline">Outline</UButton>
      <UButton variant="ghost">Ghost</UButton>
      <UButton variant="soft">Soft</UButton>
    </div>
  </div>
</template>`

const propExample = `interface ButtonProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  color?: 'primary' | 'success' | 'warning' | 'error' | 'gray'
  variant?: 'solid' | 'outline' | 'ghost' | 'soft'
  disabled?: boolean
  loading?: boolean
  block?: boolean
  pill?: boolean
  icon?: boolean
  square?: boolean
}

const props = withDefaults(defineProps<ButtonProps>(), {
  size: 'md',
  color: 'primary',
  variant: 'solid',
  disabled: false,
  loading: false,
  block: false,
  pill: false,
  icon: false,
  square: false
})`

const slotExample = `<template>
  <UButton>
    <template #leading>
      <PlusIcon class="h-4 w-4" />
    </template>
    Add Item
    <template #trailing>
      <ChevronDownIcon class="h-4 w-4" />
    </template>
  </UButton>
</template>`

const tokensExample = `:root {
  /* Colors */
  --color-primary: #0ea5e9;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  
  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  
  /* Typography */
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
}`

const treeShakingExample = `// Optimal - only imports needed components
import { UButton, UInput } from '@u-vue/ui'

// Suboptimal - imports entire library
import * as UVueUI from '@u-vue/ui'

// Vue plugin - registers all components globally
import { createApp } from 'vue'
import UVueUI from '@u-vue/ui'

const app = createApp(App)
app.use(UVueUI)`

const cleanupExample = `// Component with proper cleanup
export default {
  setup() {
    const resizeObserver = new ResizeObserver(callback)
    const intervalId = setInterval(updateData, 1000)
    
    // Cleanup on unmount
    onUnmounted(() => {
      resizeObserver.disconnect()
      clearInterval(intervalId)
      document.removeEventListener('keydown', handleKeydown)
    })
    
    // Cleanup on component updates
    watchEffect((onInvalidate) => {
      const cleanup = setupSomething()
      onInvalidate(() => cleanup())
    })
  }
}`
</script>

<style scoped>
.best-practices-guide {
  @apply max-w-4xl mx-auto;
}

.best-practices-guide h1 {
  @apply text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4;
}

.best-practices-guide h2 {
  @apply text-2xl font-semibold text-gray-900 dark:text-gray-100 mt-12 mb-4;
}

.best-practices-guide h3 {
  @apply text-xl font-semibold text-gray-900 dark:text-gray-100 mt-8 mb-3;
}

.best-practices-guide h4 {
  @apply text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-2;
}

.best-practices-guide p {
  @apply text-gray-700 dark:text-gray-300 mb-4 leading-relaxed;
}

.best-practices-guide .lead {
  @apply text-lg text-gray-600 dark:text-gray-400 mb-8;
}

.best-practices-guide ul {
  @apply list-disc list-inside space-y-2 mb-4;
}

.best-practices-guide li {
  @apply text-gray-700 dark:text-gray-300;
}

.best-practices-guide strong {
  @apply font-semibold text-gray-900 dark:text-gray-100;
}

.best-practices-guide code {
  @apply bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm font-mono;
}

.best-practices-guide pre {
  @apply bg-gray-50 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto;
}

.best-practices-guide pre code {
  @apply bg-transparent px-0 py-0;
}
</style>