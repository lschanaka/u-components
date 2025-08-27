<template>
  <ComponentExample
    title="Input Variants"
    description="Different visual styles: outline, filled, soft, ghost, solid, text"
    :code="code"
  >
    <div class="space-y-4 max-w-md">
      <UInput v-model="outlineValue" variant="outline" label="Outline (default)" placeholder="Outline variant" />
      <UInput v-model="filledValue" variant="filled" label="Filled" placeholder="Filled variant" />
      <UInput v-model="softValue" variant="soft" color="primary" label="Soft" placeholder="Soft variant" />
      <UInput v-model="ghostValue" variant="ghost" label="Ghost" placeholder="Ghost variant" />
      <UInput v-model="solidValue" variant="solid" color="primary" label="Solid" placeholder="Solid variant" />
      <UInput v-model="textValue" variant="text" label="Text" placeholder="Text variant" />
    </div>
  </ComponentExample>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UInput } from '@/index'

const outlineValue = ref('')
const filledValue = ref('')
const softValue = ref('')
const ghostValue = ref('')
const solidValue = ref('')
const textValue = ref('')

const code = `<div class="space-y-4">
  <UInput v-model="value" variant="outline" label="Outline" />
  <UInput v-model="value" variant="filled" label="Filled" />
  <UInput v-model="value" variant="soft" color="primary" label="Soft" />
  <UInput v-model="value" variant="ghost" label="Ghost" />
  <UInput v-model="value" variant="solid" color="primary" label="Solid" />
  <UInput v-model="value" variant="text" label="Text" />
</div>`
</script>