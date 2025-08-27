<template>
  <div class="space-y-8">
    <ComponentExample
      title="Input Types"
      description="Different HTML input types"
      :code="typesCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
        <UInput v-model="emailValue" type="email" label="Email" placeholder="user@example.com" />
        <UInput v-model="passwordValue" type="password" label="Password" placeholder="Enter password" />
        <UInput v-model="numberValue" type="number" label="Age" placeholder="25" />
        <UInput v-model="telValue" type="tel" label="Phone" placeholder="+1 (555) 123-4567" />
        <UInput v-model="urlValue" type="url" label="Website" placeholder="https://example.com" />
        <UInput v-model="dateValue" type="date" label="Birth Date" />
      </div>
    </ComponentExample>

    <ComponentExample
      title="With Icons"
      description="Input with leading and trailing content"
      :code="iconsCode"
    >
      <div class="space-y-4 max-w-md">
        <UInput 
          v-model="searchValue"
          label="Search"
          placeholder="Search products..."
          icon="🔍"
        />
        <UInput 
          v-model="amountValue"
          label="Amount"
          placeholder="0.00"
          icon="$"
          iconRight="USD"
        />
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UInput } from '@/index'

const emailValue = ref('')
const passwordValue = ref('')
const numberValue = ref('')
const telValue = ref('')
const urlValue = ref('')
const dateValue = ref('')
const searchValue = ref('')
const amountValue = ref('')

const typesCode = `<div class="grid grid-cols-2 gap-4">
  <UInput v-model="email" type="email" label="Email" />
  <UInput v-model="password" type="password" label="Password" />
  <UInput v-model="number" type="number" label="Age" />
  <UInput v-model="phone" type="tel" label="Phone" />
  <UInput v-model="url" type="url" label="Website" />
  <UInput v-model="date" type="date" label="Birth Date" />
</div>`

const iconsCode = `<div class="space-y-4">
  <UInput 
    v-model="search"
    label="Search"
    icon="🔍"
  />
  <UInput 
    v-model="amount"
    label="Amount"
    icon="$"
    iconRight="USD"
  />
</div>`
</script>