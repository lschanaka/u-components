<template>
  <section class="prose max-w-none">
    <h1>Basic Usage</h1>
    
    <h2>Quick Start</h2>
    <p>Here's a simple example to get you started:</p>
    <ComponentExample 
      title="Basic Form"
      :code="basicUsageCode"
    >
      <div class="space-y-4">
        <UInput v-model="exampleInput" label="Name" placeholder="Enter your name" />
        <UButton color="primary">Submit</UButton>
      </div>
    </ComponentExample>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UInput, UButton } from '@/index'
import ComponentExample from '../components/ComponentExample.vue'

const exampleInput = ref('')

const basicUsageCode = `<template>
  <div class="space-y-4">
    <UInput v-model="name" label="Name" placeholder="Enter your name" />
    <UButton color="primary">Submit</UButton>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { UInput, UButton } from '@your-org/vue-ui-components'

const name = ref('')
<\/script>`
</script>