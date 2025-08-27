<template>
  <div class="space-y-8">
    <ComponentHeader
      title="Select"
      description="Select components allow users to choose from a list of options."
      version="1.0.0"
      status="stable"
      :tags="['Dropdown', 'Options', 'Accessible']"
    />

    <!-- Basic Usage -->
    <section class="component-section">
      <h3 class="section-title">Basic Usage</h3>
      
      <ExampleCard 
        title="Select Examples" 
        :code="selectCode"
      >
        <div class="space-y-4">
          <USelect 
            v-model="selectedOption"
            label="Choose Option"
            :options="options"
            placeholder="Select an option..."
          />
          
          <USelect 
            v-model="selectedMultiple"
            label="Multiple Selection"
            :options="options"
            multiple
            placeholder="Select options..."
          />
        </div>
      </ExampleCard>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { USelect } from '@/index'
import ComponentHeader from './ComponentHeader.vue'
import ExampleCard from './ExampleCard.vue'

const selectedOption = ref('')
const selectedMultiple = ref([])

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' }
]

const selectCode = `<USelect 
  v-model="selectedOption"
  label="Choose Option"
  :options="options"
  placeholder="Select an option..."
/>

<USelect 
  v-model="selectedMultiple"
  label="Multiple Selection"
  :options="options"
  multiple
  placeholder="Select options..."
/>`
</script>