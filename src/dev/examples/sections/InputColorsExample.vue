<template>
  <ComponentExample
    title="Input Colors"
    description="Different color themes for focus states"
    :code="code"
  >
    <div class="space-y-4 max-w-md">
      <UInput v-model="primaryValue" color="primary" label="Primary" placeholder="Primary focus color" />
      <UInput v-model="successValue" color="success" label="Success" placeholder="Success focus color" />
      <UInput v-model="warningValue" color="warning" label="Warning" placeholder="Warning focus color" />
      <UInput v-model="errorValue" color="error" label="Error" placeholder="Error focus color" />
      <UInput v-model="grayValue" color="gray" label="Gray" placeholder="Gray focus color" />
    </div>
  </ComponentExample>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UInput } from '@/index'

const primaryValue = ref('')
const successValue = ref('')
const warningValue = ref('')
const errorValue = ref('')
const grayValue = ref('')

const code = `<div class="space-y-4">
  <UInput v-model="value" color="primary" label="Primary" />
  <UInput v-model="value" color="success" label="Success" />
  <UInput v-model="value" color="warning" label="Warning" />
  <UInput v-model="value" color="error" label="Error" />
  <UInput v-model="value" color="gray" label="Gray" />
</div>`
</script>