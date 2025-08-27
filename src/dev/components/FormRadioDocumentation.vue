<template>
  <div class="space-y-8">
    <ComponentHeader
      title="Radio"
      description="Radio buttons allow users to select one option from a set of mutually exclusive options."
      version="1.0.0"
      status="stable"
      :tags="['Selection', 'Single', 'Accessible']"
    />

    <!-- Basic Usage -->
    <section class="component-section">
      <h3 class="section-title">Basic Usage</h3>
      
      <ExampleCard 
        title="Radio Examples" 
        :code="radioCode"
      >
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
            <div class="space-y-2">
              <URadio 
                v-model="paymentMethod"
                value="credit"
                label="Credit Card"
              />
              <URadio 
                v-model="paymentMethod"
                value="debit"
                label="Debit Card"
              />
              <URadio 
                v-model="paymentMethod"
                value="paypal"
                label="PayPal"
              />
            </div>
          </div>
        </div>
      </ExampleCard>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { URadio } from '@/index'
import ComponentHeader from './ComponentHeader.vue'
import ExampleCard from './ExampleCard.vue'

const paymentMethod = ref('')

const radioCode = `<URadio 
  v-model="paymentMethod"
  value="credit"
  label="Credit Card"
/>
<URadio 
  v-model="paymentMethod"
  value="debit"
  label="Debit Card"
/>
<URadio 
  v-model="paymentMethod"
  value="paypal"
  label="PayPal"
/>`
</script>