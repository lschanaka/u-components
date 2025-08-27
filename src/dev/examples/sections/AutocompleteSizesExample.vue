<template>
  <ComponentExample
    title="Autocomplete Sizes"
    description="Available size variants: xs, sm, md, lg, xl"
    :code="code"
  >
    <div class="space-y-4 max-w-md">
      <UAutocomplete v-model="xsValue" :options="options" size="xs" label="Extra Small" />
      <UAutocomplete v-model="smValue" :options="options" size="sm" label="Small" />
      <UAutocomplete v-model="mdValue" :options="options" size="md" label="Medium (default)" />
      <UAutocomplete v-model="lgValue" :options="options" size="lg" label="Large" />
      <UAutocomplete v-model="xlValue" :options="options" size="xl" label="Extra Large" />
    </div>
  </ComponentExample>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UAutocomplete } from '@/index'

const xsValue = ref('')
const smValue = ref('')
const mdValue = ref('')
const lgValue = ref('')
const xlValue = ref('')
const options = ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js']

const code = `<div class="space-y-4">
  <UAutocomplete v-model="value" :options="options" size="xs" />
  <UAutocomplete v-model="value" :options="options" size="sm" />
  <UAutocomplete v-model="value" :options="options" size="md" />
  <UAutocomplete v-model="value" :options="options" size="lg" />
  <UAutocomplete v-model="value" :options="options" size="xl" />
</div>`
</script>