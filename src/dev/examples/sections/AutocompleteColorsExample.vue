<template>
  <ComponentExample
    title="Autocomplete Colors"
    description="Different color themes for focus states"
    :code="code"
  >
    <div class="space-y-4 max-w-md">
      <UAutocomplete v-model="primaryValue" :options="options" color="primary" label="Primary" />
      <UAutocomplete v-model="successValue" :options="options" color="success" label="Success" />
      <UAutocomplete v-model="warningValue" :options="options" color="warning" label="Warning" />
      <UAutocomplete v-model="errorValue" :options="options" color="error" label="Error" />
      <UAutocomplete v-model="grayValue" :options="options" color="gray" label="Gray" />
    </div>
  </ComponentExample>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UAutocomplete } from '@/index'

const primaryValue = ref('')
const successValue = ref('')
const warningValue = ref('')
const errorValue = ref('')
const grayValue = ref('')
const options = ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js']

const code = `<div class="space-y-4">
  <UAutocomplete v-model="value" :options="options" color="primary" />
  <UAutocomplete v-model="value" :options="options" color="success" />
  <UAutocomplete v-model="value" :options="options" color="warning" />
  <UAutocomplete v-model="value" :options="options" color="error" />
  <UAutocomplete v-model="value" :options="options" color="gray" />
</div>`
</script>