<template>
  <div id="app" class="min-h-screen">
    <!-- Router View - This will render either Welcome or DocumentationApp -->
    <router-view />
  </div>
</template>

<script setup lang="ts">
// App.vue - Main application wrapper
// This component serves as the root layout for the entire application
// It contains the router-view which will render:
// - Welcome.vue (for home route "/")
// - DocumentationApp.vue (for component routes "/components/*")
</script>

<style>
/* Global styles */
html {
  scroll-behavior: smooth;
}

/* Ensure full height for the app */
#app {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Custom scrollbar styles */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* Focus styles for better accessibility */
*:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
</style>