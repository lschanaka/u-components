<template>
  <ComponentExample
    title="Autocomplete States"
    description="Different states: disabled, readonly, loading"
    :code="code"
  >
    <div class="space-y-4 max-w-md">
      <UAutocomplete v-model="normalValue" :options="options" label="Normal State" />
      <UAutocomplete v-model="disabledValue" :options="options" label="Disabled State" disabled />
      <UAutocomplete v-model="readonlyValue" :options="options" label="Readonly State" readonly />
      <UAutocomplete v-model="loadingValue" :options="options" label="Loading State" loading />
    </div>
  </ComponentExample>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UAutocomplete } from '@/index'

const normalValue = ref('')
const disabledValue = ref('React')
const readonlyValue = ref('Vue.js')
const loadingValue = ref('')
const options = ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js']

const code = `<div class="space-y-4">
  <UAutocomplete v-model="value" :options="options" />
  <UAutocomplete v-model="value" :options="options" disabled />
  <UAutocomplete v-model="value" :options="options" readonly />
  <UAutocomplete v-model="value" :options="options" loading />
</div>`
</script>