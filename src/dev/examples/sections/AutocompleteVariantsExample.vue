<template>
  <ComponentExample
    title="Autocomplete Variants"
    description="Different visual styles: outline, filled, soft, ghost, solid, text"
    :code="code"
  >
    <div class="space-y-4 max-w-md">
      <UAutocomplete v-model="outlineValue" :options="options" variant="outline" label="Outline (default)" />
      <UAutocomplete v-model="filledValue" :options="options" variant="filled" label="Filled" />
      <UAutocomplete v-model="softValue" :options="options" variant="soft" color="primary" label="Soft" />
      <UAutocomplete v-model="ghostValue" :options="options" variant="ghost" label="Ghost" />
      <UAutocomplete v-model="solidValue" :options="options" variant="solid" color="primary" label="Solid" />
      <UAutocomplete v-model="textValue" :options="options" variant="text" label="Text" />
    </div>
  </ComponentExample>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UAutocomplete } from '@/index'

const outlineValue = ref('')
const filledValue = ref('')
const softValue = ref('')
const ghostValue = ref('')
const solidValue = ref('')
const textValue = ref('')
const options = ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js']

const code = `<div class="space-y-4">
  <UAutocomplete v-model="value" :options="options" variant="outline" />
  <UAutocomplete v-model="value" :options="options" variant="filled" />
  <UAutocomplete v-model="value" :options="options" variant="soft" />
  <UAutocomplete v-model="value" :options="options" variant="ghost" />
  <UAutocomplete v-model="value" :options="options" variant="solid" />
  <UAutocomplete v-model="value" :options="options" variant="text" />
</div>`
</script>