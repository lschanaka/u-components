<template>
  <div class="space-y-8">
    <!-- Basic Usage -->
    <ComponentExample
      title="Basic Usage"
      description="Simple card layouts with different variants"
      :code="basicCode"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <UCard>
          <template #header>
            <h3 class="text-lg font-semibold text-gray-900">Default Card</h3>
          </template>
          <p class="text-gray-600">This is a basic card with default styling. It includes a header and content area.</p>
        </UCard>
        
        <UCard elevated>
          <template #header>
            <h3 class="text-lg font-semibold text-gray-900">Elevated Card</h3>
          </template>
          <p class="text-gray-600">This card has elevation shadow for a more prominent appearance.</p>
        </UCard>
        
        <UCard outlined>
          <template #header>
            <h3 class="text-lg font-semibold text-gray-900">Outlined Card</h3>
          </template>
          <p class="text-gray-600">This card has a border outline instead of shadows.</p>
        </UCard>
      </div>
    </ComponentExample>

    <!-- Interactive Demo -->
    <ComponentExample
      title="Interactive Demo"
      description="Explore different card configurations"
      :code="interactiveCode"
    >
      <div class="space-y-6">
        <div class="bg-gray-50 p-6 rounded-lg">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="flex justify-center">
              <UCard
                :elevated="isElevated"
                :outlined="isOutlined"
                :flat="isFlat"
                class="w-full max-w-sm"
              >
                <template #header>
                  <div class="flex items-center justify-between">
                    <h3 class="text-lg font-semibold text-gray-900">{{ cardTitle }}</h3>
                    <UBadge v-if="showBadge" :color="badgeColor" size="sm">{{ badgeText }}</UBadge>
                  </div>
                </template>
                
                <div class="space-y-3">
                  <p class="text-gray-600">{{ cardContent }}</p>
                  
                  <div v-if="showImage" class="w-full h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-md flex items-center justify-center">
                    <span class="text-white font-medium">Sample Image</span>
                  </div>
                  
                  <div v-if="showStats" class="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div class="text-2xl font-bold text-primary-600">{{ Math.floor(Math.random() * 100) + 1 }}</div>
                      <div class="text-xs text-gray-500">Metric A</div>
                    </div>
                    <div>
                      <div class="text-2xl font-bold text-success-600">{{ Math.floor(Math.random() * 100) + 1 }}</div>
                      <div class="text-xs text-gray-500">Metric B</div>
                    </div>
                  </div>
                </div>
                
                <template v-if="showFooter" #footer>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-500">{{ new Date().toLocaleDateString() }}</span>
                    <div class="flex space-x-2">
                      <button class="px-3 py-1 text-sm bg-primary-100 text-primary-700 rounded hover:bg-primary-200 transition-colors">
                        Action
                      </button>
                      <button class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors">
                        More
                      </button>
                    </div>
                  </div>
                </template>
              </UCard>
            </div>
            
            <div class="space-y-4">
              <div>
                <h4 class="text-sm font-medium text-gray-700 mb-3">Card Variants</h4>
                <div class="space-y-2">
                  <label class="flex items-center">
                    <input type="radio" :value="false" v-model="cardVariant" name="variant" class="mr-2">
                    <span class="text-sm">Default</span>
                  </label>
                  <label class="flex items-center">
                    <input type="radio" value="elevated" v-model="cardVariant" name="variant" class="mr-2">
                    <span class="text-sm">Elevated</span>
                  </label>
                  <label class="flex items-center">
                    <input type="radio" value="outlined" v-model="cardVariant" name="variant" class="mr-2">
                    <span class="text-sm">Outlined</span>
                  </label>
                  <label class="flex items-center">
                    <input type="radio" value="flat" v-model="cardVariant" name="variant" class="mr-2">
                    <span class="text-sm">Flat</span>
                  </label>
                </div>
              </div>
              
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input v-model="cardTitle" class="w-full border border-gray-300 rounded px-3 py-1 text-sm">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Badge</label>
                  <select v-model="badgeColor" class="w-full border border-gray-300 rounded px-3 py-1 text-sm">
                    <option value="primary">Primary</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                    <option value="error">Error</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Content</label>
                <textarea v-model="cardContent" rows="3" class="w-full border border-gray-300 rounded px-3 py-2 text-sm"></textarea>
              </div>
              
              <div class="grid grid-cols-2 gap-4">
                <label class="flex items-center">
                  <input type="checkbox" v-model="showBadge" class="mr-2">
                  <span class="text-sm">Show Badge</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showImage" class="mr-2">
                  <span class="text-sm">Show Image</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showStats" class="mr-2">
                  <span class="text-sm">Show Stats</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" v-model="showFooter" class="mr-2">
                  <span class="text-sm">Show Footer</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ComponentExample>

    <!-- Real-world Examples -->
    <ComponentExample
      title="Real-world Examples"
      description="Common card patterns and use cases"
      :code="realWorldCode"
    >
      <div class="space-y-8">
        <!-- Dashboard Cards -->
        <div>
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Dashboard Cards</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <UCard class="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-blue-100 text-sm">Total Users</p>
                  <p class="text-3xl font-bold">{{ totalUsers.toLocaleString() }}</p>
                  <div class="flex items-center mt-1">
                    <svg class="w-4 h-4 text-green-300 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                    </svg>
                    <span class="text-sm text-green-300">+12% from last month</span>
                  </div>
                </div>
                <div class="text-blue-200">
                  <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
                  </svg>
                </div>
              </div>
            </UCard>
            
            <UCard class="bg-gradient-to-r from-green-500 to-green-600 text-white">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-green-100 text-sm">Revenue</p>
                  <p class="text-3xl font-bold">${{ (revenue / 1000).toFixed(1) }}k</p>
                  <div class="flex items-center mt-1">
                    <svg class="w-4 h-4 text-green-300 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                    </svg>
                    <span class="text-sm text-green-300">+8% from last month</span>
                  </div>
                </div>
                <div class="text-green-200">
                  <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
                  </svg>
                </div>
              </div>
            </UCard>
            
            <UCard class="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-purple-100 text-sm">Orders</p>
                  <p class="text-3xl font-bold">{{ orders.toLocaleString() }}</p>
                  <div class="flex items-center mt-1">
                    <svg class="w-4 h-4 text-red-300 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
                    </svg>
                    <span class="text-sm text-red-300">-3% from last month</span>
                  </div>
                </div>
                <div class="text-purple-200">
                  <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                  </svg>
                </div>
              </div>
            </UCard>
            
            <UCard class="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-orange-100 text-sm">Conversion</p>
                  <p class="text-3xl font-bold">{{ conversionRate }}%</p>
                  <div class="flex items-center mt-1">
                    <svg class="w-4 h-4 text-green-300 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                    </svg>
                    <span class="text-sm text-green-300">+2.1% from last month</span>
                  </div>
                </div>
                <div class="text-orange-200">
                  <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                  </svg>
                </div>
              </div>
            </UCard>
          </div>
        </div>

        <!-- Product Cards -->
        <div>
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Product Cards</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <UCard v-for="product in products" :key="product.id" elevated class="overflow-hidden hover:shadow-lg transition-shadow duration-200">
              <template #header>
                <div class="relative">
                  <div class="w-full h-48 bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center">
                    <span class="text-gray-500 text-sm">{{ product.name }} Image</span>
                  </div>
                  <UBadge 
                    v-if="product.badge" 
                    :color="product.badgeColor" 
                    size="sm" 
                    class="absolute top-2 right-2"
                  >
                    {{ product.badge }}
                  </UBadge>
                </div>
              </template>
              
              <div class="space-y-3">
                <div>
                  <h5 class="font-semibold text-gray-900">{{ product.name }}</h5>
                  <p class="text-sm text-gray-600">{{ product.category }}</p>
                </div>
                
                <div class="flex items-center space-x-2">
                  <div class="flex text-yellow-400">
                    <span v-for="i in 5" :key="i" class="text-sm">
                      {{ i <= product.rating ? '★' : '☆' }}
                    </span>
                  </div>
                  <span class="text-sm text-gray-500">({{ product.reviews }})</span>
                </div>
                
                <div class="flex items-center justify-between">
                  <div>
                    <span class="text-2xl font-bold text-gray-900">${{ product.price }}</span>
                    <span v-if="product.originalPrice" class="text-sm text-gray-500 line-through ml-2">
                      ${{ product.originalPrice }}
                    </span>
                  </div>
                  <UBadge v-if="product.discount" color="error" size="sm">
                    -{{ product.discount }}%
                  </UBadge>
                </div>
              </div>
              
              <template #footer>
                <div class="flex space-x-2">
                  <button class="flex-1 px-4 py-2 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 transition-colors">
                    Add to Cart
                  </button>
                  <button class="px-3 py-2 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50 transition-colors">
                    ♡
                  </button>
                </div>
              </template>
            </UCard>
          </div>
        </div>

        <!-- Team Cards -->
        <div>
          <h4 class="text-lg font-semibold text-gray-900 mb-4">Team Member Cards</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <UCard v-for="member in teamMembers" :key="member.id" class="text-center">
              <div class="space-y-4">
                <div class="relative mx-auto w-20 h-20 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                  <span class="text-2xl font-bold text-white">{{ member.initials }}</span>
                  <div :class="['absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white', member.online ? 'bg-green-500' : 'bg-gray-400']"></div>
                </div>
                
                <div>
                  <h5 class="font-semibold text-gray-900">{{ member.name }}</h5>
                  <p class="text-sm text-gray-600">{{ member.role }}</p>
                  <p class="text-xs text-gray-500">{{ member.department }}</p>
                </div>
                
                <div class="flex justify-center space-x-2">
                  <button class="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </button>
                  <button class="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                  </button>
                  <button class="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </UCard>
          </div>
        </div>
      </div>
    </ComponentExample>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ComponentExample from '../../components/ComponentExample.vue'
import { UCard, UBadge } from '@/index'

// Interactive demo
const cardVariant = ref(false)
const cardTitle = ref('Demo Card')
const cardContent = ref('This is a demo card that showcases different configuration options. You can customize the appearance using the controls on the right.')
const badgeColor = ref('primary')
const badgeText = ref('New')
const showBadge = ref(true)
const showImage = ref(false)
const showStats = ref(false)
const showFooter = ref(true)

const isElevated = computed(() => cardVariant.value === 'elevated')
const isOutlined = computed(() => cardVariant.value === 'outlined')
const isFlat = computed(() => cardVariant.value === 'flat')

// Real-world data
const totalUsers = ref(12547)
const revenue = ref(234500)
const orders = ref(1863)
const conversionRate = ref(3.2)

const products = ref([
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Audio',
    price: 99,
    originalPrice: 129,
    discount: 23,
    rating: 4,
    reviews: 128,
    badge: 'Sale',
    badgeColor: 'error'
  },
  {
    id: 2,
    name: 'Smart Watch',
    category: 'Wearables',
    price: 249,
    rating: 5,
    reviews: 89,
    badge: 'New',
    badgeColor: 'success'
  },
  {
    id: 3,
    name: 'Laptop Stand',
    category: 'Accessories',
    price: 45,
    rating: 4,
    reviews: 203,
    badge: 'Popular',
    badgeColor: 'warning'
  }
])

const teamMembers = ref([
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Product Designer',
    department: 'Design Team',
    initials: 'SC',
    online: true
  },
  {
    id: 2,
    name: 'Mike Johnson',
    role: 'Frontend Developer',
    department: 'Engineering',
    initials: 'MJ',
    online: true
  },
  {
    id: 3,
    name: 'Emily Davis',
    role: 'Product Manager',
    department: 'Product',
    initials: 'ED',
    online: false
  },
  {
    id: 4,
    name: 'Alex Rivera',
    role: 'Backend Developer',
    department: 'Engineering',
    initials: 'AR',
    online: true
  }
])

// Code examples
const basicCode = `<UCard>
  <template #header>
    <h3 class="text-lg font-semibold">Card Title</h3>
  </template>
  <p>Card content goes here...</p>
</UCard>

<UCard elevated>
  <template #header>
    <h3 class="text-lg font-semibold">Elevated Card</h3>
  </template>
  <p>This card has elevation shadow.</p>
</UCard>

<UCard outlined>
  <template #header>
    <h3 class="text-lg font-semibold">Outlined Card</h3>
  </template>
  <p>This card has a border outline.</p>
</UCard>`

const interactiveCode = `<UCard
  :elevated="elevated"
  :outlined="outlined"
  :flat="flat"
>
  <template #header>
    <h3 class="text-lg font-semibold">{{ title }}</h3>
  </template>
  
  <div class="space-y-3">
    <p>{{ content }}</p>
    <!-- Additional content -->
  </div>
  
  <template #footer>
    <div class="flex justify-between">
      <span class="text-sm text-gray-500">Footer content</span>
      <button class="btn-primary">Action</button>
    </div>
  </template>
</UCard>`

const realWorldCode = `<!-- Dashboard Card -->
<UCard class="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
  <div class="flex items-center justify-between">
    <div>
      <p class="text-blue-100 text-sm">Total Users</p>
      <p class="text-3xl font-bold">{{ totalUsers.toLocaleString() }}</p>
    </div>
    <UserIcon class="w-8 h-8 text-blue-200" />
  </div>
</UCard>

<!-- Product Card -->
<UCard elevated class="overflow-hidden">
  <template #header>
    <div class="relative">
      <img src="product.jpg" class="w-full h-48 object-cover" />
      <UBadge color="error" class="absolute top-2 right-2">Sale</UBadge>
    </div>
  </template>
  
  <div class="space-y-3">
    <h5 class="font-semibold">Product Name</h5>
    <div class="flex items-center justify-between">
      <span class="text-2xl font-bold">$99</span>
      <div class="flex text-yellow-400">★★★★☆</div>
    </div>
  </div>
  
  <template #footer>
    <button class="w-full btn-primary">Add to Cart</button>
  </template>
</UCard>

<!-- Team Member Card -->
<UCard class="text-center">
  <div class="space-y-4">
    <div class="mx-auto w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
      <span class="text-2xl font-bold text-primary-600">SC</span>
    </div>
    <div>
      <h5 class="font-semibold">Sarah Chen</h5>
      <p class="text-sm text-gray-600">Product Designer</p>
    </div>
  </div>
</UCard>`
</script>