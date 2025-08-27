<template>
  <div>
    <AppHome />
    
    <!-- Component Navigation Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="text-center mb-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">Component Documentation</h2>
        <p class="text-lg text-gray-600 max-w-3xl mx-auto">
          Explore our comprehensive component documentation with interactive examples, 
          API references, accessibility guidelines, and best practices.
        </p>
      </div>
      
      <div class="max-w-4xl mx-auto">
        <ComponentNavigationMenu />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import AppHome from '../App.vue'
import ComponentNavigationMenu from '../components/ComponentNavigationMenu.vue'
</script>