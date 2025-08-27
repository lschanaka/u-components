<template>
  <div class="max-w-6xl mx-auto p-8 space-y-12">
    <!-- Overview -->
    <div id="overview" class="mb-8">
      <div class="max-w-3xl mx-auto text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Slider Component</h1>
        <p class="text-xl text-gray-600">
          Interactive slider components for selecting values from a range, including single value and range selection options.
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-8 mb-8">
        <div class="bg-white rounded-lg border p-6">
          <h3 class="font-semibold mb-4">Single Value Slider</h3>
          <USlider v-model="singleValue" :min="0" :max="100" show-value />
          <p class="text-sm text-gray-600 mt-2">Current value: {{ singleValue }}</p>
        </div>
        
        <div class="bg-white rounded-lg border p-6">
          <h3 class="font-semibold mb-4">Range Slider</h3>
          <USlider v-model="rangeValue" :min="0" :max="100" range show-value />
          <p class="text-sm text-gray-600 mt-2">Range: {{ rangeValue[0] }} - {{ rangeValue[1] }}</p>
        </div>
      </div>
    </div>

    <!-- Installation -->
    <section id="installation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Installation</h2>
      <div class="bg-gray-100 rounded-lg p-4 mb-4">
        <pre><code>import { USlider } from '@/components'</code></pre>
      </div>
      <p class="text-gray-600">
        The USlider component provides an accessible and customizable way to select values from a range.
      </p>
    </section>

    <!-- Basic Usage -->
    <section id="usage" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Basic Usage</h2>
      
      <div class="space-y-8">
        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Simple Slider</h3>
          <USlider v-model="basicUsageValue" label="Volume" />
          <div class="mt-4 bg-gray-50 rounded p-3">
            <pre><code>&lt;USlider v-model="value" label="Volume" /&gt;</code></pre>
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">With Custom Range</h3>
          <USlider v-model="customRangeValue" :min="10" :max="50" :step="5" label="Temperature" show-value />
          <div class="mt-4 bg-gray-50 rounded p-3">
            <pre><code>&lt;USlider v-model="temperature" :min="10" :max="50" :step="5" label="Temperature" show-value /&gt;</code></pre>
          </div>
        </div>
      </div>
    </section>

    <!-- Range Slider -->
    <section id="range" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Range Slider</h2>
      <p class="text-gray-600 mb-6">Use range sliders for selecting a range of values with minimum and maximum handles.</p>
      
      <div class="space-y-6">
        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Price Range</h3>
          <USlider 
            v-model="priceRange" 
            :min="0" 
            :max="1000" 
            :step="50"
            range 
            label="Price Range" 
            min-label="Min Price"
            max-label="Max Price"
            show-value 
          />
          <div class="mt-4 bg-gray-50 rounded p-3">
            <pre><code>&lt;USlider 
  v-model="priceRange" 
  :min="0" 
  :max="1000" 
  :step="50"
  range 
  label="Price Range" 
  min-label="Min Price"
  max-label="Max Price"
  show-value 
/&gt;</code></pre>
          </div>
        </div>
      </div>
    </section>

    <!-- Sizes -->
    <section id="sizes" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Sizes</h2>
      <div class="space-y-6">
        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Size Variants</h3>
          <div class="space-y-6">
            <div>
              <label class="text-sm font-medium text-gray-700 block mb-2">Extra Small</label>
              <USlider v-model="sizeValues.xs" size="xs" />
            </div>
            <div>
              <label class="text-sm font-medium text-gray-700 block mb-2">Small</label>
              <USlider v-model="sizeValues.sm" size="sm" />
            </div>
            <div>
              <label class="text-sm font-medium text-gray-700 block mb-2">Medium (Default)</label>
              <USlider v-model="sizeValues.md" size="md" />
            </div>
            <div>
              <label class="text-sm font-medium text-gray-700 block mb-2">Large</label>
              <USlider v-model="sizeValues.lg" size="lg" />
            </div>
            <div>
              <label class="text-sm font-medium text-gray-700 block mb-2">Extra Large</label>
              <USlider v-model="sizeValues.xl" size="xl" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Colors -->
    <section id="colors" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Colors</h2>
      <div class="space-y-6">
        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Color Variants</h3>
          <div class="space-y-6">
            <div>
              <label class="text-sm font-medium text-gray-700 block mb-2">Primary (Default)</label>
              <USlider v-model="colorValues.primary" color="primary" />
            </div>
            <div>
              <label class="text-sm font-medium text-gray-700 block mb-2">Success</label>
              <USlider v-model="colorValues.success" color="success" />
            </div>
            <div>
              <label class="text-sm font-medium text-gray-700 block mb-2">Warning</label>
              <USlider v-model="colorValues.warning" color="warning" />
            </div>
            <div>
              <label class="text-sm font-medium text-gray-700 block mb-2">Error</label>
              <USlider v-model="colorValues.error" color="error" />
            </div>
            <div>
              <label class="text-sm font-medium text-gray-700 block mb-2">Gray</label>
              <USlider v-model="colorValues.gray" color="gray" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Ticks & Labels -->
    <section id="ticks" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Ticks & Labels</h2>
      <div class="space-y-6">
        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">With Ticks and Labels</h3>
          <USlider 
            v-model="ticksValue" 
            :min="0" 
            :max="100" 
            :step="25" 
            show-ticks 
            show-labels 
            show-value 
            label="Progress"
          />
          <div class="mt-4 bg-gray-50 rounded p-3">
            <pre><code>&lt;USlider 
  v-model="value" 
  :min="0" 
  :max="100" 
  :step="25" 
  show-ticks 
  show-labels 
  show-value 
  label="Progress"
/&gt;</code></pre>
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Custom Step Intervals</h3>
          <USlider 
            v-model="stepValue" 
            :min="0" 
            :max="10" 
            :step="0.5" 
            show-ticks 
            show-labels 
            show-value 
            label="Rating"
          />
        </div>
      </div>
    </section>

    <!-- Validation -->
    <section id="validation" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Validation</h2>
      <div class="space-y-6">
        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">With Error State</h3>
          <USlider 
            v-model="errorValue" 
            label="Invalid Range" 
            error="Value must be between 20 and 80"
            color="error"
          />
          <div class="mt-4 bg-gray-50 rounded p-3">
            <pre><code>&lt;USlider 
  v-model="value" 
  label="Invalid Range" 
  error="Value must be between 20 and 80"
  color="error"
/&gt;</code></pre>
          </div>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">With Hint</h3>
          <USlider 
            v-model="hintValue" 
            label="Brightness" 
            hint="Adjust screen brightness level"
            show-value
          />
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Disabled State</h3>
          <USlider 
            v-model="disabledValue" 
            label="Disabled Slider" 
            disabled
            show-value
          />
        </div>
      </div>
    </section>

    <!-- API Reference -->
    <section id="api" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">API Reference</h2>
      <div class="space-y-6">
        <div>
          <h3 class="text-lg font-medium mb-3">Props</h3>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-gray-300">
              <thead>
                <tr class="bg-gray-50">
                  <th class="border border-gray-300 px-4 py-2 text-left">Prop</th>
                  <th class="border border-gray-300 px-4 py-2 text-left">Type</th>
                  <th class="border border-gray-300 px-4 py-2 text-left">Default</th>
                  <th class="border border-gray-300 px-4 py-2 text-left">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-gray-300 px-4 py-2 font-mono">modelValue</td>
                  <td class="border border-gray-300 px-4 py-2">number | [number, number]</td>
                  <td class="border border-gray-300 px-4 py-2">-</td>
                  <td class="border border-gray-300 px-4 py-2">The current value or range</td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="border border-gray-300 px-4 py-2 font-mono">min</td>
                  <td class="border border-gray-300 px-4 py-2">number</td>
                  <td class="border border-gray-300 px-4 py-2">0</td>
                  <td class="border border-gray-300 px-4 py-2">Minimum value</td>
                </tr>
                <tr>
                  <td class="border border-gray-300 px-4 py-2 font-mono">max</td>
                  <td class="border border-gray-300 px-4 py-2">number</td>
                  <td class="border border-gray-300 px-4 py-2">100</td>
                  <td class="border border-gray-300 px-4 py-2">Maximum value</td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="border border-gray-300 px-4 py-2 font-mono">step</td>
                  <td class="border border-gray-300 px-4 py-2">number</td>
                  <td class="border border-gray-300 px-4 py-2">1</td>
                  <td class="border border-gray-300 px-4 py-2">Step increment</td>
                </tr>
                <tr>
                  <td class="border border-gray-300 px-4 py-2 font-mono">range</td>
                  <td class="border border-gray-300 px-4 py-2">boolean</td>
                  <td class="border border-gray-300 px-4 py-2">false</td>
                  <td class="border border-gray-300 px-4 py-2">Enable range selection</td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="border border-gray-300 px-4 py-2 font-mono">disabled</td>
                  <td class="border border-gray-300 px-4 py-2">boolean</td>
                  <td class="border border-gray-300 px-4 py-2">false</td>
                  <td class="border border-gray-300 px-4 py-2">Disable the slider</td>
                </tr>
                <tr>
                  <td class="border border-gray-300 px-4 py-2 font-mono">color</td>
                  <td class="border border-gray-300 px-4 py-2">'primary' | 'success' | 'warning' | 'error' | 'gray'</td>
                  <td class="border border-gray-300 px-4 py-2">'primary'</td>
                  <td class="border border-gray-300 px-4 py-2">Color variant</td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="border border-gray-300 px-4 py-2 font-mono">size</td>
                  <td class="border border-gray-300 px-4 py-2">'xs' | 'sm' | 'md' | 'lg' | 'xl'</td>
                  <td class="border border-gray-300 px-4 py-2">'md'</td>
                  <td class="border border-gray-300 px-4 py-2">Size variant</td>
                </tr>
                <tr>
                  <td class="border border-gray-300 px-4 py-2 font-mono">label</td>
                  <td class="border border-gray-300 px-4 py-2">string</td>
                  <td class="border border-gray-300 px-4 py-2">-</td>
                  <td class="border border-gray-300 px-4 py-2">Label text</td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="border border-gray-300 px-4 py-2 font-mono">minLabel</td>
                  <td class="border border-gray-300 px-4 py-2">string</td>
                  <td class="border border-gray-300 px-4 py-2">-</td>
                  <td class="border border-gray-300 px-4 py-2">Minimum thumb ARIA label</td>
                </tr>
                <tr>
                  <td class="border border-gray-300 px-4 py-2 font-mono">maxLabel</td>
                  <td class="border border-gray-300 px-4 py-2">string</td>
                  <td class="border border-gray-300 px-4 py-2">-</td>
                  <td class="border border-gray-300 px-4 py-2">Maximum thumb ARIA label</td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="border border-gray-300 px-4 py-2 font-mono">showTicks</td>
                  <td class="border border-gray-300 px-4 py-2">boolean</td>
                  <td class="border border-gray-300 px-4 py-2">false</td>
                  <td class="border border-gray-300 px-4 py-2">Show tick marks</td>
                </tr>
                <tr>
                  <td class="border border-gray-300 px-4 py-2 font-mono">showLabels</td>
                  <td class="border border-gray-300 px-4 py-2">boolean</td>
                  <td class="border border-gray-300 px-4 py-2">false</td>
                  <td class="border border-gray-300 px-4 py-2">Show min/max labels</td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="border border-gray-300 px-4 py-2 font-mono">showValue</td>
                  <td class="border border-gray-300 px-4 py-2">boolean</td>
                  <td class="border border-gray-300 px-4 py-2">false</td>
                  <td class="border border-gray-300 px-4 py-2">Show current value</td>
                </tr>
                <tr>
                  <td class="border border-gray-300 px-4 py-2 font-mono">error</td>
                  <td class="border border-gray-300 px-4 py-2">string</td>
                  <td class="border border-gray-300 px-4 py-2">-</td>
                  <td class="border border-gray-300 px-4 py-2">Error message</td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="border border-gray-300 px-4 py-2 font-mono">hint</td>
                  <td class="border border-gray-300 px-4 py-2">string</td>
                  <td class="border border-gray-300 px-4 py-2">-</td>
                  <td class="border border-gray-300 px-4 py-2">Hint message</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- Events -->
    <section id="events" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Events</h2>
      <div class="overflow-x-auto">
        <table class="w-full border-collapse border border-gray-300">
          <thead>
            <tr class="bg-gray-50">
              <th class="border border-gray-300 px-4 py-2 text-left">Event</th>
              <th class="border border-gray-300 px-4 py-2 text-left">Payload</th>
              <th class="border border-gray-300 px-4 py-2 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 px-4 py-2 font-mono">update:modelValue</td>
              <td class="border border-gray-300 px-4 py-2">number | [number, number]</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when value changes</td>
            </tr>
            <tr class="bg-gray-50">
              <td class="border border-gray-300 px-4 py-2 font-mono">change</td>
              <td class="border border-gray-300 px-4 py-2">number | [number, number]</td>
              <td class="border border-gray-300 px-4 py-2">Emitted when dragging ends</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Examples -->
    <section id="examples" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Advanced Examples</h2>
      <div class="space-y-8">
        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Volume Control</h3>
          <p class="text-gray-600 mb-4">Audio volume control with custom styling</p>
          <USlider 
            v-model="volumeExample" 
            :min="0" 
            :max="100" 
            label="Volume"
            show-value
            color="success"
            size="lg"
          />
          <p class="mt-2 text-sm text-gray-500">Volume: {{ volumeExample }}%</p>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Price Filter</h3>
          <p class="text-gray-600 mb-4">E-commerce price range filter</p>
          <USlider 
            v-model="priceFilter" 
            :min="0" 
            :max="2000" 
            :step="100"
            range
            label="Price Range"
            min-label="Minimum Price"
            max-label="Maximum Price"
            show-value
            show-ticks
          />
          <p class="mt-2 text-sm text-gray-500">
            Showing products from ${{ priceFilter[0] }} to ${{ priceFilter[1] }}
          </p>
        </div>

        <div class="border rounded-lg p-6">
          <h3 class="font-medium mb-4">Temperature Control</h3>
          <p class="text-gray-600 mb-4">Smart thermostat temperature setting</p>
          <USlider 
            v-model="temperatureExample" 
            :min="10" 
            :max="35" 
            :step="0.5"
            label="Target Temperature"
            show-value
            show-labels
            color="warning"
          />
          <p class="mt-2 text-sm text-gray-500">Target: {{ temperatureExample }}°C</p>
        </div>
      </div>
    </section>

    <!-- Accessibility -->
    <section id="accessibility" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Accessibility</h2>
      <div class="prose prose-gray max-w-none">
        <ul class="space-y-2">
          <li><strong>ARIA Roles:</strong> Uses proper slider role and aria-valuemin, aria-valuemax, aria-valuenow attributes</li>
          <li><strong>Keyboard Navigation:</strong> Arrow keys, Home, and End keys for value adjustment</li>
          <li><strong>Focus Management:</strong> Visible focus indicators and proper tab order</li>
          <li><strong>Screen Reader:</strong> Descriptive labels and value announcements</li>
          <li><strong>Touch Support:</strong> Responsive touch interactions for mobile devices</li>
          <li><strong>Color Independence:</strong> Not relying solely on color to convey information</li>
        </ul>
      </div>
    </section>

    <!-- Best Practices -->
    <section id="best-practices" class="mb-12">
      <h2 class="text-2xl font-semibold mb-4">Best Practices</h2>
      <div class="prose prose-gray max-w-none">
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <h4 class="font-semibold text-green-700 mb-2">✓ Do</h4>
            <ul class="space-y-1 text-sm">
              <li>Provide clear labels for single sliders and min/max labels for ranges</li>
              <li>Use appropriate step values that make sense for your use case</li>
              <li>Show current values when precision is important</li>
              <li>Use logical min/max ranges that users will understand</li>
              <li>Consider showing ticks for important value points</li>
              <li>Use colors consistently with your design system</li>
              <li>Provide immediate visual feedback during interaction</li>
              <li>Test with keyboard-only navigation</li>
              <li>Use appropriate sizes for the interface context</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-red-700 mb-2">✗ Don't</h4>
            <ul class="space-y-1 text-sm">
              <li>Use sliders for values with more than ~100 possible options</li>
              <li>Make step values too small or too large for the range</li>
              <li>Hide important value information from users</li>
              <li>Use overly complex ranges that confuse users</li>
              <li>Ignore mobile touch interaction requirements</li>
              <li>Make thumbs too small to interact with comfortably</li>
              <li>Use sliders for precise value entry (prefer inputs)</li>
              <li>Forget to handle edge cases in range validation</li>
              <li>Use only color to indicate state or validation</li>
            </ul>
          </div>
        </div>

        <div class="mt-8 p-4 bg-blue-50 rounded-lg">
          <h4 class="font-semibold text-blue-800 mb-2">💡 Performance Tips</h4>
          <ul class="space-y-1 text-sm text-blue-700">
            <li>Use reasonable step values to avoid excessive value updates</li>
            <li>Consider debouncing change events for expensive operations</li>
            <li>Optimize re-renders by memoizing computed values</li>
            <li>Use the change event instead of update:modelValue for final values</li>
          </ul>
        </div>

        <div class="mt-6 p-4 bg-purple-50 rounded-lg">
          <h4 class="font-semibold text-purple-800 mb-2">🎨 Design Guidelines</h4>
          <ul class="space-y-1 text-sm text-purple-700">
            <li>Maintain consistent sizing across your application</li>
            <li>Use semantic colors (success for positive, warning for caution)</li>
            <li>Ensure sufficient contrast for accessibility compliance</li>
            <li>Consider the visual hierarchy in relation to other form elements</li>
            <li>Provide adequate spacing around interactive elements</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { USlider } from '@/index'

// Example values
const singleValue = ref(50)
const rangeValue = ref([25, 75])
const basicUsageValue = ref(30)
const customRangeValue = ref(25)
const priceRange = ref([100, 800])

// Size examples
const sizeValues = ref({
  xs: 20,
  sm: 30,
  md: 40,
  lg: 50,
  xl: 60
})

// Color examples
const colorValues = ref({
  primary: 40,
  success: 60,
  warning: 70,
  error: 30,
  gray: 50
})

// Feature examples
const ticksValue = ref(50)
const stepValue = ref(5)
const errorValue = ref(90)
const hintValue = ref(75)
const disabledValue = ref(40)

// Advanced examples
const volumeExample = ref(65)
const priceFilter = ref([200, 1500])
const temperatureExample = ref(22.5)
</script>