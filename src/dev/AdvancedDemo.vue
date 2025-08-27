<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-2">
            Advanced Vue UI Components
          </h1>
          <p class="text-xl text-gray-600 mb-4">
            Showcase of Modal, Tooltip, Dropdown, Tabs, and Accordion Components
          </p>
          <div class="flex justify-center gap-2">
            <UChip color="primary" variant="filled" size="sm">Advanced Components</UChip>
            <UChip color="success" variant="filled" size="sm">Interactive</UChip>
            <UChip color="warning" variant="filled" size="sm">Accessible</UChip>
            <UChip color="error" variant="filled" size="sm">Responsive</UChip>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Main Navigation -->
      <UTabs 
        v-model="activeTab"
        :tabs="mainTabs"
        variant="pills"
        size="md"
        class="mb-8"
      >
        <!-- Modal & Dialog Tab -->
        <template #panel-0>
          <div class="space-y-8">
            <UAlert 
              type="primary" 
              variant="tonal"
              title="Modal & Dialog Components"
              text="Interactive modal dialogs with various configurations"
            />
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <!-- Basic Modal -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Basic Modal</h3>
                </template>
                <p class="text-gray-600 mb-4">Simple modal with title and content</p>
                <UButton @click="basicModal = true" color="primary" block>
                  Open Basic Modal
                </UButton>
              </UCard>

              <!-- Confirmation Modal -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Confirmation Dialog</h3>
                </template>
                <p class="text-gray-600 mb-4">Modal with default footer actions</p>
                <UButton @click="confirmModal = true" color="warning" block>
                  Open Confirmation
                </UButton>
              </UCard>

              <!-- Form Modal -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Form Modal</h3>
                </template>
                <p class="text-gray-600 mb-4">Modal containing form elements</p>
                <UButton @click="formModal = true" color="success" block>
                  Open Form Modal
                </UButton>
              </UCard>

              <!-- Fullscreen Modal -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Fullscreen Modal</h3>
                </template>
                <p class="text-gray-600 mb-4">Modal that takes full viewport</p>
                <UButton @click="fullscreenModal = true" color="error" block>
                  Open Fullscreen
                </UButton>
              </UCard>

              <!-- Persistent Modal -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Persistent Modal</h3>
                </template>
                <p class="text-gray-600 mb-4">Modal that doesn't close on backdrop click</p>
                <UButton @click="persistentModal = true" color="gray" block>
                  Open Persistent
                </UButton>
              </UCard>

              <!-- Scrollable Modal -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Scrollable Modal</h3>
                </template>
                <p class="text-gray-600 mb-4">Modal with scrollable content area</p>
                <UButton @click="scrollableModal = true" color="primary" variant="outline" block>
                  Open Scrollable
                </UButton>
              </UCard>
            </div>
          </div>
        </template>

        <!-- Tooltips Tab -->
        <template #panel-1>
          <div class="space-y-8">
            <UAlert 
              type="success" 
              variant="tonal"
              title="Tooltip Components"
              text="Interactive tooltips with various placements and configurations"
            />
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <!-- Placement Examples -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Tooltip Placements</h3>
                </template>
                <div class="space-y-4">
                  <div class="grid grid-cols-3 gap-4 text-center">
                    <UTooltip text="Top Start Tooltip" placement="top-start">
                      <UButton size="sm" variant="outline">Top Start</UButton>
                    </UTooltip>
                    <UTooltip text="Top Tooltip" placement="top">
                      <UButton size="sm" variant="outline">Top</UButton>
                    </UTooltip>
                    <UTooltip text="Top End Tooltip" placement="top-end">
                      <UButton size="sm" variant="outline">Top End</UButton>
                    </UTooltip>
                  </div>
                  
                  <div class="grid grid-cols-2 gap-4 text-center">
                    <UTooltip text="Left Tooltip" placement="left">
                      <UButton size="sm" variant="outline">Left</UButton>
                    </UTooltip>
                    <UTooltip text="Right Tooltip" placement="right">
                      <UButton size="sm" variant="outline">Right</UButton>
                    </UTooltip>
                  </div>
                  
                  <div class="grid grid-cols-3 gap-4 text-center">
                    <UTooltip text="Bottom Start Tooltip" placement="bottom-start">
                      <UButton size="sm" variant="outline">Bottom Start</UButton>
                    </UTooltip>
                    <UTooltip text="Bottom Tooltip" placement="bottom">
                      <UButton size="sm" variant="outline">Bottom</UButton>
                    </UTooltip>
                    <UTooltip text="Bottom End Tooltip" placement="bottom-end">
                      <UButton size="sm" variant="outline">Bottom End</UButton>
                    </UTooltip>
                  </div>
                </div>
              </UCard>

              <!-- Color Examples -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Tooltip Colors</h3>
                </template>
                <div class="flex flex-wrap gap-3">
                  <UTooltip text="Dark tooltip (default)" color="dark">
                    <UButton size="sm" color="gray">Dark</UButton>
                  </UTooltip>
                  <UTooltip text="Primary tooltip" color="primary">
                    <UButton size="sm" color="primary">Primary</UButton>
                  </UTooltip>
                  <UTooltip text="Success tooltip" color="success">
                    <UButton size="sm" color="success">Success</UButton>
                  </UTooltip>
                  <UTooltip text="Warning tooltip" color="warning">
                    <UButton size="sm" color="warning">Warning</UButton>
                  </UTooltip>
                  <UTooltip text="Error tooltip" color="error">
                    <UButton size="sm" color="error">Error</UButton>
                  </UTooltip>
                </div>
              </UCard>

              <!-- Advanced Features -->
              <UCard class="md:col-span-2">
                <template #header>
                  <h3 class="text-lg font-semibold">Advanced Tooltip Features</h3>
                </template>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div class="space-y-3">
                    <h4 class="font-medium text-gray-900">Custom Content</h4>
                    <UTooltip>
                      <template #content>
                        <div class="space-y-2">
                          <div class="font-medium">Rich Content</div>
                          <div class="text-sm">This tooltip contains custom HTML content</div>
                          <div class="flex gap-1">
                            <UBadge size="xs">Badge</UBadge>
                            <UBadge size="xs" color="success">Success</UBadge>
                          </div>
                        </div>
                      </template>
                      <UButton variant="outline">Rich Tooltip</UButton>
                    </UTooltip>
                  </div>
                  
                  <div class="space-y-3">
                    <h4 class="font-medium text-gray-900">Delayed Tooltip</h4>
                    <UTooltip text="This tooltip appears after 500ms delay" :delay="500">
                      <UButton variant="outline">Delayed (500ms)</UButton>
                    </UTooltip>
                  </div>
                  
                  <div class="space-y-3">
                    <h4 class="font-medium text-gray-900">No Arrow</h4>
                    <UTooltip text="Tooltip without arrow" :arrow="false">
                      <UButton variant="outline">No Arrow</UButton>
                    </UTooltip>
                  </div>
                </div>
              </UCard>
            </div>
          </div>
        </template>

        <!-- Dropdowns Tab -->
        <template #panel-2>
          <div class="space-y-8">
            <UAlert 
              type="warning" 
              variant="tonal"
              title="Dropdown & Menu Components"
              text="Flexible dropdown menus with various configurations and menu items"
            />
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <!-- Basic Dropdown -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Basic Dropdown</h3>
                </template>
                <div class="space-y-4">
                  <UDropdown trigger-text="Basic Menu">
                    <UDropdownItem label="Profile" @click="showNotification('Profile clicked')" />
                    <UDropdownItem label="Settings" @click="showNotification('Settings clicked')" />
                    <UDropdownItem divider />
                    <UDropdownItem label="Logout" color="error" @click="showNotification('Logout clicked')" />
                  </UDropdown>
                </div>
              </UCard>

              <!-- Custom Trigger -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Custom Trigger</h3>
                </template>
                <div class="space-y-4">
                  <UDropdown>
                    <template #trigger="{ toggle }">
                      <UButton @click="toggle" color="success" variant="outline">
                        Custom Trigger
                        <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </UButton>
                    </template>
                    <template #header>
                      <div class="font-medium text-gray-700">User Actions</div>
                    </template>
                    <UDropdownItem label="Edit Profile" icon="user" />
                    <UDropdownItem label="Change Password" icon="key" />
                    <UDropdownItem label="Notifications" icon="bell" />
                  </UDropdown>
                </div>
              </UCard>

              <!-- Placement Options -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Placement Options</h3>
                </template>
                <div class="space-y-3">
                  <UDropdown trigger-text="Bottom Start" placement="bottom-start">
                    <UDropdownItem label="Option 1" />
                    <UDropdownItem label="Option 2" />
                    <UDropdownItem label="Option 3" />
                  </UDropdown>
                  
                  <UDropdown trigger-text="Top End" placement="top-end">
                    <UDropdownItem label="Option 1" />
                    <UDropdownItem label="Option 2" />
                    <UDropdownItem label="Option 3" />
                  </UDropdown>
                  
                  <UDropdown trigger-text="Right Start" placement="right-start">
                    <UDropdownItem label="Option 1" />
                    <UDropdownItem label="Option 2" />
                    <UDropdownItem label="Option 3" />
                  </UDropdown>
                </div>
              </UCard>

              <!-- Rich Menu Items -->
              <UCard class="md:col-span-2">
                <template #header>
                  <h3 class="text-lg font-semibold">Rich Menu Items</h3>
                </template>
                <div class="flex gap-4">
                  <UDropdown trigger-text="User Menu" placement="bottom-start">
                    <template #header>
                      <div class="flex items-center space-x-3">
                        <UAvatar size="sm" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
                        <div>
                          <div class="font-medium">John Doe</div>
                          <div class="text-sm text-gray-500">john@example.com</div>
                        </div>
                      </div>
                    </template>
                    
                    <UDropdownItem 
                      label="View Profile" 
                      description="See your public profile"
                      @click="showNotification('Profile viewed')"
                    />
                    <UDropdownItem 
                      label="Account Settings" 
                      description="Manage your account preferences"
                      @click="showNotification('Settings opened')"
                    />
                    <UDropdownItem 
                      label="Notifications" 
                      description="Configure notification settings"
                      @click="showNotification('Notifications opened')"
                    >
                      <template #append>
                        <UBadge size="xs" color="error">3</UBadge>
                      </template>
                    </UDropdownItem>
                    
                    <UDropdownItem divider />
                    
                    <UDropdownItem 
                      label="Sign out" 
                      description="Sign out of your account"
                      color="error"
                      @click="showNotification('Signed out')"
                    />
                  </UDropdown>

                  <UDropdown trigger-text="Actions Menu">
                    <UDropdownItem label="Create New" shortcut="⌘N" @click="showNotification('Create new')" />
                    <UDropdownItem label="Import" shortcut="⌘I" @click="showNotification('Import')" />
                    <UDropdownItem label="Export" shortcut="⌘E" @click="showNotification('Export')" />
                    <UDropdownItem divider />
                    <UDropdownItem label="Delete" shortcut="⌫" color="error" @click="showNotification('Delete')" />
                  </UDropdown>
                </div>
              </UCard>
            </div>
          </div>
        </template>

        <!-- Tabs Component Tab -->
        <template #panel-3>
          <div class="space-y-8">
            <UAlert 
              type="error" 
              variant="tonal"
              title="Tabs Components"
              text="Flexible tab navigation with various styles and configurations"
            />
            
            <div class="space-y-8">
              <!-- Default Tabs -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Default Tabs</h3>
                </template>
                <UTabs v-model="defaultTabs" :tabs="sampleTabs" variant="default">
                  <template #panel-0>
                    <div class="p-4">
                      <h4 class="font-semibold mb-2">Dashboard Content</h4>
                      <p class="text-gray-600">This is the dashboard tab content with various widgets and information.</p>
                    </div>
                  </template>
                  <template #panel-1>
                    <div class="p-4">
                      <h4 class="font-semibold mb-2">Analytics Content</h4>
                      <p class="text-gray-600">This is the analytics tab content showing charts and metrics.</p>
                    </div>
                  </template>
                  <template #panel-2>
                    <div class="p-4">
                      <h4 class="font-semibold mb-2">Reports Content</h4>
                      <p class="text-gray-600">This is the reports tab content with various reports and data.</p>
                    </div>
                  </template>
                </UTabs>
              </UCard>

              <!-- Pills Tabs -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Pills Tabs</h3>
                </template>
                <UTabs v-model="pillsTabs" :tabs="sampleTabs" variant="pills">
                  <template #panel-0>
                    <div class="p-4 bg-gray-50 rounded-lg">
                      <h4 class="font-semibold mb-2">Dashboard with Pills Style</h4>
                      <p class="text-gray-600">Pills style tabs provide a modern, rounded appearance.</p>
                    </div>
                  </template>
                  <template #panel-1>
                    <div class="p-4 bg-gray-50 rounded-lg">
                      <h4 class="font-semibold mb-2">Analytics with Pills Style</h4>
                      <p class="text-gray-600">Great for modern interfaces and clean designs.</p>
                    </div>
                  </template>
                  <template #panel-2>
                    <div class="p-4 bg-gray-50 rounded-lg">
                      <h4 class="font-semibold mb-2">Reports with Pills Style</h4>
                      <p class="text-gray-600">Provides excellent visual separation between tabs.</p>
                    </div>
                  </template>
                </UTabs>
              </UCard>

              <!-- Underline Tabs -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Underline Tabs</h3>
                </template>
                <UTabs v-model="underlineTabs" :tabs="sampleTabs" variant="underline" color="success">
                  <template #panel-0>
                    <div class="py-4">
                      <h4 class="font-semibold mb-2">Underline Style Dashboard</h4>
                      <p class="text-gray-600">Underline tabs provide a minimalist approach with clean lines.</p>
                    </div>
                  </template>
                  <template #panel-1>
                    <div class="py-4">
                      <h4 class="font-semibold mb-2">Underline Style Analytics</h4>
                      <p class="text-gray-600">Perfect for content-focused interfaces.</p>
                    </div>
                  </template>
                  <template #panel-2>
                    <div class="py-4">
                      <h4 class="font-semibold mb-2">Underline Style Reports</h4>
                      <p class="text-gray-600">Subtle and elegant for professional applications.</p>
                    </div>
                  </template>
                </UTabs>
              </UCard>

              <!-- Vertical Tabs -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Vertical Tabs</h3>
                </template>
                <UTabs v-model="verticalTabs" :tabs="sampleTabs" variant="vertical">
                  <template #panel-0>
                    <div class="p-6">
                      <h4 class="font-semibold mb-2">Vertical Dashboard</h4>
                      <p class="text-gray-600 mb-4">Vertical tabs are perfect for sidebars and when you have limited horizontal space.</p>
                      <div class="grid grid-cols-2 gap-4">
                        <div class="bg-blue-50 p-3 rounded">
                          <h5 class="font-medium text-blue-900">Widget 1</h5>
                          <p class="text-blue-600 text-sm">Some data here</p>
                        </div>
                        <div class="bg-green-50 p-3 rounded">
                          <h5 class="font-medium text-green-900">Widget 2</h5>
                          <p class="text-green-600 text-sm">More data here</p>
                        </div>
                      </div>
                    </div>
                  </template>
                  <template #panel-1>
                    <div class="p-6">
                      <h4 class="font-semibold mb-2">Vertical Analytics</h4>
                      <p class="text-gray-600 mb-4">Analytics view with charts and metrics in vertical layout.</p>
                      <div class="space-y-3">
                        <div class="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span class="font-medium">Page Views</span>
                          <span class="text-primary-600 font-semibold">12,340</span>
                        </div>
                        <div class="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span class="font-medium">Users</span>
                          <span class="text-success-600 font-semibold">5,678</span>
                        </div>
                      </div>
                    </div>
                  </template>
                  <template #panel-2>
                    <div class="p-6">
                      <h4 class="font-semibold mb-2">Vertical Reports</h4>
                      <p class="text-gray-600 mb-4">Reports section with detailed information.</p>
                      <UButton color="primary" variant="outline" block>Generate Report</UButton>
                    </div>
                  </template>
                </UTabs>
              </UCard>
            </div>
          </div>
        </template>

        <!-- Accordion Tab -->
        <template #panel-4>
          <div class="space-y-8">
            <UAlert 
              type="gray" 
              variant="tonal"
              title="Accordion Components"
              text="Collapsible content sections with various styles and configurations"
            />
            
            <div class="space-y-8">
              <!-- Default Accordion -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Default Accordion</h3>
                </template>
                <UAccordion v-model="defaultAccordion" :items="accordionItems" />
              </UCard>

              <!-- Outlined Accordion -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Outlined Accordion</h3>
                </template>
                <UAccordion v-model="outlinedAccordion" :items="accordionItems" variant="outlined" />
              </UCard>

              <!-- Multiple Open -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Multiple Open Accordion</h3>
                </template>
                <UAccordion v-model="multipleAccordion" :items="accordionItems" variant="elevated" :multiple="true" />
              </UCard>

              <!-- Flush Accordion -->
              <UCard>
                <template #header>
                  <h3 class="text-lg font-semibold">Flush Accordion</h3>
                </template>
                <UAccordion v-model="flushAccordion" :items="accordionItems" variant="flush" />
              </UCard>
            </div>
          </div>
        </template>
      </UTabs>

      <!-- Modals -->
      <!-- Basic Modal -->
      <UModal 
        v-model="basicModal"
        title="Basic Modal"
        size="md"
      >
        <p class="text-gray-600">
          This is a basic modal with a title and some content. You can close it by clicking the X button, 
          pressing Escape, or clicking outside the modal.
        </p>
      </UModal>

      <!-- Confirmation Modal -->
      <UModal 
        v-model="confirmModal"
        title="Confirm Action"
        size="sm"
        :show-default-footer="true"
        confirm-text="Delete"
        cancel-text="Cancel"
        confirm-color="error"
        @confirm="handleConfirm"
        @cancel="confirmModal = false"
      >
        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0">
            <svg class="h-6 w-6 text-error-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <div>
            <h3 class="text-sm font-medium text-gray-900 mb-1">Delete confirmation</h3>
            <p class="text-sm text-gray-600">
              Are you sure you want to delete this item? This action cannot be undone.
            </p>
          </div>
        </div>
      </UModal>

      <!-- Form Modal -->
      <UModal 
        v-model="formModal"
        title="Create New User"
        size="lg"
      >
        <form @submit.prevent="handleFormSubmit" class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <UInput 
              v-model="formData.firstName"
              label="First Name"
              placeholder="Enter first name"
              required
            />
            <UInput 
              v-model="formData.lastName"
              label="Last Name"
              placeholder="Enter last name"
              required
            />
          </div>
          
          <UInput 
            v-model="formData.email"
            label="Email"
            type="email"
            placeholder="Enter email address"
            required
          />
          
          <USelect 
            v-model="formData.role"
            label="Role"
            :options="roleOptions"
            placeholder="Select a role"
          />
          
          <div class="flex justify-end space-x-3 pt-4">
            <UButton variant="outline" @click="formModal = false">
              Cancel
            </UButton>
            <UButton type="submit" color="primary">
              Create User
            </UButton>
          </div>
        </form>
      </UModal>

      <!-- Fullscreen Modal -->
      <UModal 
        v-model="fullscreenModal"
        title="Fullscreen Modal"
        fullscreen
      >
        <div class="space-y-6">
          <p class="text-lg text-gray-600">
            This is a fullscreen modal that takes up the entire viewport. It's useful for 
            displaying large amounts of content or complex interfaces.
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <UCard v-for="i in 6" :key="i">
              <template #header>
                <h4 class="font-semibold">Content Block {{ i }}</h4>
              </template>
              <p class="text-gray-600">
                This is some sample content for block {{ i }}. In a real application, 
                this could contain complex forms, data tables, or other interfaces.
              </p>
            </UCard>
          </div>
        </div>
      </UModal>

      <!-- Persistent Modal -->
      <UModal 
        v-model="persistentModal"
        title="Persistent Modal"
        persistent
        size="md"
      >
        <p class="text-gray-600 mb-4">
          This is a persistent modal that doesn't close when you click outside of it or press Escape. 
          You must use the close button to dismiss it.
        </p>
        <div class="flex justify-end">
          <UButton @click="persistentModal = false">
            Close Modal
          </UButton>
        </div>
      </UModal>

      <!-- Scrollable Modal -->
      <UModal 
        v-model="scrollableModal"
        title="Scrollable Modal"
        scrollable
        size="lg"
      >
        <div class="space-y-4">
          <p class="text-gray-600">
            This modal has a lot of content that requires scrolling. The modal body is scrollable 
            while the header and footer remain fixed.
          </p>
          
          <div v-for="i in 20" :key="i" class="p-4 bg-gray-50 rounded-lg">
            <h4 class="font-medium mb-2">Content Section {{ i }}</h4>
            <p class="text-gray-600 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>
      </UModal>

      <!-- Notification -->
      <div
        v-if="notification"
        class="fixed bottom-4 right-4 bg-primary-600 text-white px-4 py-2 rounded-lg shadow-lg z-50"
      >
        {{ notification }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  UAlert, UButton, UCard, UChip, UModal, UTooltip, UDropdown, UDropdownItem,
  UTabs, UAccordion, UAvatar, UBadge, UInput, USelect
} from '@/index'

// Tab management
const activeTab = ref(0)

const mainTabs = [
  { label: 'Modals & Dialogs', value: 0 },
  { label: 'Tooltips', value: 1 },
  { label: 'Dropdowns', value: 2 },
  { label: 'Tabs', value: 3 },
  { label: 'Accordions', value: 4 }
]

// Modal states
const basicModal = ref(false)
const confirmModal = ref(false)
const formModal = ref(false)
const fullscreenModal = ref(false)
const persistentModal = ref(false)
const scrollableModal = ref(false)

// Tab states
const defaultTabs = ref(0)
const pillsTabs = ref(0)
const underlineTabs = ref(0)
const verticalTabs = ref(0)

const sampleTabs = [
  { label: 'Dashboard', value: 0, icon: 'dashboard' },
  { label: 'Analytics', value: 1, icon: 'chart', badge: '12' },
  { label: 'Reports', value: 2, icon: 'report' }
]

// Accordion states
const defaultAccordion = ref([0])
const outlinedAccordion = ref([])
const multipleAccordion = ref([0, 2])
const flushAccordion = ref([1])

const accordionItems = [
  {
    title: 'Getting Started',
    subtitle: 'Learn the basics',
    content: `
      <p class="mb-3">Welcome to our component library! Here's how to get started:</p>
      <ol class="list-decimal list-inside space-y-2">
        <li>Install the package via npm or yarn</li>
        <li>Import the components you need</li>
        <li>Start building your application</li>
      </ol>
    `
  },
  {
    title: 'Component Features',
    subtitle: 'Explore what\'s available',
    badge: 'New',
    content: `
      <p class="mb-3">Our components include:</p>
      <ul class="list-disc list-inside space-y-1">
        <li>Form inputs with validation</li>
        <li>Interactive modals and dialogs</li>
        <li>Flexible navigation components</li>
        <li>Data display components</li>
        <li>Accessibility features built-in</li>
      </ul>
    `
  },
  {
    title: 'Customization',
    subtitle: 'Make it your own',
    content: `
      <p class="mb-3">Customize the components to match your brand:</p>
      <ul class="list-disc list-inside space-y-1">
        <li>Use Tailwind CSS utilities for styling</li>
        <li>Override default theme colors</li>
        <li>Add custom CSS classes</li>
        <li>Extend components with slots</li>
      </ul>
    `
  },
  {
    title: 'Support & Documentation',
    subtitle: 'Get help when you need it',
    content: `
      <p class="mb-3">Need help? We've got you covered:</p>
      <ul class="list-disc list-inside space-y-1">
        <li>Comprehensive documentation</li>
        <li>Code examples and demos</li>
        <li>Community support</li>
        <li>Regular updates and improvements</li>
      </ul>
    `
  }
]

// Form data
const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  role: ''
})

const roleOptions = [
  { label: 'Administrator', value: 'admin' },
  { label: 'Editor', value: 'editor' },
  { label: 'Viewer', value: 'viewer' },
  { label: 'Guest', value: 'guest' }
]

// Notification
const notification = ref('')

// Methods
function handleConfirm() {
  confirmModal.value = false
  showNotification('Item deleted successfully')
}

function handleFormSubmit() {
  formModal.value = false
  showNotification(`User ${formData.value.firstName} ${formData.value.lastName} created`)
  // Reset form
  formData.value = {
    firstName: '',
    lastName: '',
    email: '',
    role: ''
  }
}

function showNotification(message: string) {
  notification.value = message
  setTimeout(() => {
    notification.value = ''
  }, 3000)
}
</script>