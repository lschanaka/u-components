<template>
  <ComponentExample
    title="Validation States"
    description="Success and error states with messages"
    :code="code"
  >
    <div class="space-y-4 max-w-md">
      <UAutocomplete 
        v-model="validValue"
        :options="options"
        label="Valid Selection"
        valid
        helperText="Great choice!"
      />
      <UAutocomplete 
        v-model="errorValue"
        :options="options"
        label="Required Field"
        error="Please select a framework"
      />
    </div>
  </ComponentExample>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UAutocomplete } from '@/index'

const validValue = ref('Vue.js')
const errorValue = ref('')
const options = ['Vue.js', 'React', 'Angular', 'Svelte', 'Solid.js']

const code = `<div class="space-y-4">
  <UAutocomplete 
    v-model="value"
    :options="options"
    valid
    helperText="Great choice!"
  />
  <UAutocomplete 
    v-model="value"
    :options="options"
    error="Please select a framework"
  />
</div>`
</script>