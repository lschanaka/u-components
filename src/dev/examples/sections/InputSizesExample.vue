<template>
  <ComponentExample
    title="Input Sizes"
    description="Available size variants: xs, sm, md, lg, xl"
    :code="code"
  >
    <div class="space-y-4 max-w-md">
      <UInput v-model="xsValue" size="xs" label="Extra Small" placeholder="xs input" />
      <UInput v-model="smValue" size="sm" label="Small" placeholder="sm input" />
      <UInput v-model="mdValue" size="md" label="Medium (default)" placeholder="md input" />
      <UInput v-model="lgValue" size="lg" label="Large" placeholder="lg input" />
      <UInput v-model="xlValue" size="xl" label="Extra Large" placeholder="xl input" />
    </div>
  </ComponentExample>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UInput } from '@/index'

const xsValue = ref('')
const smValue = ref('')
const mdValue = ref('')
const lgValue = ref('')
const xlValue = ref('')

const code = `<div class="space-y-4">
  <UInput v-model="value" size="xs" label="Extra Small" />
  <UInput v-model="value" size="sm" label="Small" />
  <UInput v-model="value" size="md" label="Medium" />
  <UInput v-model="value" size="lg" label="Large" />
  <UInput v-model="value" size="xl" label="Extra Large" />
</div>`
</script>