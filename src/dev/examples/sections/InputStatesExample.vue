<template>
  <ComponentExample
    title="Input States"
    description="Different states: disabled, readonly, clearable"
    :code="code"
  >
    <div class="space-y-4 max-w-md">
      <UInput v-model="normalValue" label="Normal State" placeholder="Normal input" />
      <UInput v-model="disabledValue" label="Disabled State" placeholder="Cannot edit" disabled />
      <UInput v-model="readonlyValue" label="Readonly State" readonly />
      <UInput v-model="clearableValue" label="Clearable State" placeholder="Type something..." clearable />
    </div>
  </ComponentExample>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UInput } from '@/index'

const normalValue = ref('')
const disabledValue = ref('Cannot edit this')
const readonlyValue = ref('Read only content')
const clearableValue = ref('')

const code = `<div class="space-y-4">
  <UInput v-model="value" label="Normal" />
  <UInput v-model="value" label="Disabled" disabled />
  <UInput v-model="value" label="Readonly" readonly />
  <UInput v-model="value" label="Clearable" clearable />
</div>`
</script>