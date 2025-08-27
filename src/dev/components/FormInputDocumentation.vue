<template>
  <div class="space-y-8">
    <ComponentHeader
      title="Text Input"
      description="Text inputs allow users to enter and edit text."
      version="1.0.0"
      status="stable"
      :tags="['Basic', 'Validation', 'Accessible']"
    />

    <!-- Basic Usage -->
    <section class="component-section">
      <h3 class="section-title">Basic Usage</h3>
      
      <ExampleCard 
        title="Text Input Examples" 
        :code="textInputCode"
      >
        <div class="space-y-4">
          <UInput 
            v-model="textValue"
            label="Basic Input"
            placeholder="Enter text..."
          />
          
          <UInput 
            v-model="emailValue"
            label="Email"
            type="email"
            placeholder="Enter email..."
          />
        </div>
      </ExampleCard>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UInput } from '@/index'
import ComponentHeader from './ComponentHeader.vue'
import ExampleCard from './ExampleCard.vue'

const textValue = ref('')
const emailValue = ref('')

const textInputCode = `<UInput 
  v-model="textValue"
  label="Basic Input"
  placeholder="Enter text..."
/>

<UInput 
  v-model="emailValue"
  label="Email"
  type="email"
  placeholder="Enter email..."
/>`
</script>