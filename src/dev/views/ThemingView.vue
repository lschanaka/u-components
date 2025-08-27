<template>
  <section class="prose max-w-none">
    <h1>Theming System</h1>
    
    <p class="lead">
      Customize the look and feel of your components with our comprehensive theming system.
      Switch between light, dark, and auto modes, or create custom themes to match your brand.
    </p>
    
    <ThemeSettings />
  </section>
</template>

<script setup lang="ts">
import ThemeSettings from '../components/ThemeSettings.vue'
</script>