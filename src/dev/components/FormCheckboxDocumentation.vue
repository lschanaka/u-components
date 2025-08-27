<template>
  <div class="space-y-8">
    <ComponentHeader
      title="Checkbox"
      description="Checkboxes allow users to make multiple selections from a list of options."
      version="1.0.0"
      status="stable"
      :tags="['Selection', 'Multiple', 'Accessible']"
    />

    <!-- Basic Usage -->
    <section class="component-section">
      <h3 class="section-title">Basic Usage</h3>
      
      <ExampleCard 
        title="Checkbox Examples" 
        :code="checkboxCode"
      >
        <div class="space-y-4">
          <UCheckbox 
            v-model="agreed"
            label="I agree to the terms and conditions"
          />
          
          <div class="space-y-2">
            <UCheckbox 
              v-model="notifications"
              label="Email notifications"
            />
            <UCheckbox 
              v-model="marketing"
              label="Marketing emails"
            />
          </div>
        </div>
      </ExampleCard>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { UCheckbox } from '@/index'
import ComponentHeader from './ComponentHeader.vue'
import ExampleCard from './ExampleCard.vue'

const agreed = ref(false)
const notifications = ref(false)
const marketing = ref(false)

const checkboxCode = `<UCheckbox 
  v-model="agreed"
  label="I agree to the terms and conditions"
/>

<UCheckbox 
  v-model="notifications"
  label="Email notifications"
/>
<UCheckbox 
  v-model="marketing"
  label="Marketing emails"
/>`
</script>