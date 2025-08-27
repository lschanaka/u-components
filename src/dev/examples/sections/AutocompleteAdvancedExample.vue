<template>
  <div class="space-y-8">
    <ComponentExample
      title="Multiple Selection"
      description="Select multiple options with chips"
      :code="multipleCode"
    >
      <div class="max-w-md">
        <UAutocomplete
          v-model="multipleValue"
          :options="options"
          label="Multiple Frameworks"
          multiple
          chips
          closableChips
          placeholder="Search and select multiple..."
        />
      </div>
    </ComponentExample>

    <ComponentExample
      title="Object Options"
      description="Complex options with labels and descriptions"
      :code="objectCode"
    >
      <div class="max-w-md">
        <UAutocomplete
          v-model="objectValue"
          :options="complexOptions"
          label="Choose Technology"
          optionLabel="name"
          optionValue="id"
          placeholder="Search technologies..."
        />
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UAutocomplete } from '@/index'

const options = ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js']
const complexOptions = [
  { id: 1, name: 'Vue.js', description: 'Progressive JavaScript framework' },
  { id: 2, name: 'React', description: 'JavaScript library for building UIs' },
  { id: 3, name: 'Angular', description: 'Platform for web applications' },
  { id: 4, name: 'Svelte', description: 'Cybernetically enhanced web apps' },
  { id: 5, name: 'Solid.js', description: 'Simple and performant reactivity' }
]

const multipleValue = ref(['Vue.js', 'React'])
const objectValue = ref('')

const multipleCode = `<UAutocomplete
  v-model="values"
  :options="options"
  multiple
  chips
  closableChips
  placeholder="Search and select multiple..."
/>`

const objectCode = `<UAutocomplete
  v-model="value"
  :options="complexOptions"
  optionLabel="name"
  optionValue="id"
  placeholder="Search technologies..."
/>`
</script>