<template>
  <section class="prose max-w-none">
    <h1>Installation</h1>
    
    <h2>Install via NPM</h2>
    <CodeBlock language="bash" :code="installCode" />
    
    <h2>Vue Plugin Installation</h2>
    <CodeBlock language="javascript" :code="pluginCode" />
    
    <h2>Individual Component Import</h2>
    <CodeBlock language="javascript" :code="individualImportCode" />
  </section>
</template>

<script setup lang="ts">
import CodeBlock from '../components/CodeBlock.vue'

const installCode = `npm install @your-org/vue-ui-components
# or
yarn add @your-org/vue-ui-components`

const pluginCode = `import { createApp } from 'vue'
import App from './App.vue'
import VueUIComponents from '@your-org/vue-ui-components'
import '@your-org/vue-ui-components/dist/style.css'

const app = createApp(App)
app.use(VueUIComponents)
app.mount('#app')`

const individualImportCode = `import { UButton, UInput, UCard } from '@your-org/vue-ui-components'
import '@your-org/vue-ui-components/dist/style.css'`
</script>