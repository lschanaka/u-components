<template>
  <ComponentExample
    title="Validation States"
    description="Success, error states with validation icons and messages"
    :code="code"
  >
    <div class="space-y-4 max-w-md">
      <UInput 
        v-model="validValue"
        label="Valid Email"
        valid
        hint="This email format is correct"
      />
      <UInput 
        v-model="errorValue"
        label="Required Field"
        error="This field is required"
      />
      <UInput 
        v-model="hintValue"
        label="Password"
        type="password"
        hint="Must be at least 8 characters"
      />
    </div>
  </ComponentExample>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UInput } from '@/index'

const validValue = ref('user@example.com')
const errorValue = ref('')
const hintValue = ref('')

const code = `<div class="space-y-4">
  <UInput 
    v-model="email"
    label="Valid Email"
    valid
    hint="This email format is correct"
  />
  <UInput 
    v-model="required"
    label="Required Field"
    error="This field is required"
  />
  <UInput 
    v-model="password"
    label="Password"
    type="password"
    hint="Must be at least 8 characters"
  />
</div>`
</script>