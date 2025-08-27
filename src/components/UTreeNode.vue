<template>
  <div class="tree-node">
    <!-- Node content -->
    <div
      :class="[
        'flex items-center py-1 px-2 rounded-md cursor-pointer transition-all duration-150 hover:bg-gray-50 dark:hover:bg-gray-800',
        {
          'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300': isSelected,
          'opacity-50 cursor-not-allowed': isDisabled,
          'pl-6': level > 0 && !options.showLines
        }
      ]"
      :style="{ paddingLeft: level > 0 && options.showLines ? `${level * (options.indent || 24)}px` : undefined }"
      @click="handleClick"
      @dblclick="handleDoubleClick"
    >
      <!-- Expansion indicator -->
      <div class="flex-shrink-0 w-4 h-4 mr-1">
        <button
          v-if="hasChildren"
          :class="[
            'w-full h-full flex items-center justify-center rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors',
            { 'pointer-events-none': isDisabled }
          ]"
          @click.stop="handleToggle"
        >
          <USpinner v-if="isLoading" size="xs" />
          <ChevronRightIcon
            v-else
            :class="[
              'h-3 w-3 transition-transform duration-200',
              { 'rotate-90': isExpanded }
            ]"
          />
        </button>
      </div>

      <!-- Checkbox -->
      <UCheckbox
        v-if="isCheckable"
        :modelValue="isChecked"
        :disabled="isDisabled"
        class="mr-2 flex-shrink-0"
        @click.stop
        @update:modelValue="handleCheck"
      />

      <!-- Icon or Avatar -->
      <div v-if="options.showIcons" class="flex-shrink-0 mr-2">
        <UAvatar
          v-if="node.avatar"
          :src="node.avatar"
          :text="node.label"
          size="xs"
        />
        <div
          v-else-if="node.icon"
          class="w-4 h-4 flex items-center justify-center text-gray-500 dark:text-gray-400"
        >
          <component :is="node.icon" class="h-4 w-4" />
        </div>
        <FolderIcon
          v-else-if="hasChildren"
          :class="[
            'h-4 w-4',
            isExpanded ? 'text-primary-500' : 'text-gray-400 dark:text-gray-600'
          ]"
        />
        <DocumentIcon
          v-else
          class="h-4 w-4 text-gray-400 dark:text-gray-600"
        />
      </div>

      <!-- Label -->
      <div class="flex-1 min-w-0">
        <slot name="label" :node="node" :expanded="isExpanded" :selected="isSelected" :checked="isChecked">
          <span
            :class="[
              'truncate',
              {
                'font-medium': isSelected,
                'text-gray-500 dark:text-gray-400': isDisabled,
                'text-gray-900 dark:text-gray-100': !isDisabled
              }
            ]"
          >
            {{ node.label }}
          </span>
        </slot>
      </div>

      <!-- Badge -->
      <UBadge
        v-if="node.badge"
        :color="node.badgeColor || 'gray'"
        size="sm"
        class="ml-2 flex-shrink-0"
      >
        {{ node.badge }}
      </UBadge>

      <!-- Actions slot -->
      <div v-if="$slots.actions" class="flex-shrink-0 ml-2">
        <slot name="actions" :node="node" :expanded="isExpanded" :selected="isSelected" :checked="isChecked" />
      </div>
    </div>

    <!-- Children -->
    <div v-if="hasChildren && isExpanded" class="ml-4">
      <div v-if="options.showLines" class="border-l border-gray-200 dark:border-gray-700 ml-2">
        <UTreeNode
          v-for="child in node.children"
          :key="getNodeKey(child)"
          :node="child"
          :level="level + 1"
          :expanded-nodes="expandedNodes"
          :selected-nodes="selectedNodes"
          :checked-nodes="checkedNodes"
          :disabled-nodes="disabledNodes"
          :loading-nodes="loadingNodes"
          :options="options"
          @toggle="$emit('toggle', $event, $event.expanded)"
          @select="$emit('select', $event, $event.selected)"
          @check="$emit('check', $event, $event.checked)"
          @load-children="$emit('load-children', $event, $event.callback)"
        >
          <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps" />
          </template>
        </UTreeNode>
      </div>
      <div v-else>
        <UTreeNode
          v-for="child in node.children"
          :key="getNodeKey(child)"
          :node="child"
          :level="level + 1"
          :expanded-nodes="expandedNodes"
          :selected-nodes="selectedNodes"
          :checked-nodes="checkedNodes"
          :disabled-nodes="disabledNodes"
          :loading-nodes="loadingNodes"
          :options="options"
          @toggle="$emit('toggle', $event, $event.expanded)"
          @select="$emit('select', $event, $event.selected)"
          @check="$emit('check', $event, $event.checked)"
          @load-children="$emit('load-children', $event, $event.callback)"
        >
          <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps" />
          </template>
        </UTreeNode>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { UCheckbox, UBadge, UAvatar, USpinner } from '@/index'
import type { TreeNode, TreeOptions } from './UTree.vue'

interface Props {
  node: TreeNode
  level: number
  expandedNodes: Set<string | number>
  selectedNodes: Set<string | number>
  checkedNodes: Set<string | number>
  disabledNodes: Set<string | number>
  loadingNodes: Set<string | number>
  options: TreeOptions
}

const props = defineProps<Props>()

const emit = defineEmits<{
  toggle: [node: TreeNode, expanded: boolean]
  select: [node: TreeNode, selected: boolean]
  check: [node: TreeNode, checked: boolean]
  'load-children': [node: TreeNode, callback: (children: TreeNode[]) => void]
}>()

// Computed
const nodeKey = computed(() => getNodeKey(props.node))

const isExpanded = computed(() => props.expandedNodes.has(nodeKey.value))

const isSelected = computed(() => props.selectedNodes.has(nodeKey.value))

const isChecked = computed(() => props.checkedNodes.has(nodeKey.value))

const isDisabled = computed(() => 
  props.node.disabled || 
  props.disabledNodes.has(nodeKey.value)
)

const isLoading = computed(() => 
  props.node.loading || 
  props.loadingNodes.has(nodeKey.value)
)

const hasChildren = computed(() => {
  if (props.node.lazy && props.node.hasChildren) {
    return true
  }
  return props.node.children && props.node.children.length > 0
})

const isExpandable = computed(() => 
  props.options.expandable && hasChildren.value && !isDisabled.value
)

const isSelectable = computed(() => 
  props.options.selectable && 
  props.node.selectable !== false && 
  !isDisabled.value
)

const isCheckable = computed(() => 
  props.options.checkable && 
  props.node.checkable !== false && 
  !isDisabled.value
)

// Methods
function getNodeKey(node: TreeNode): string | number {
  const keyProp = props.options.nodeKey || 'id'
  return (node as any)[keyProp] || node.id
}

function handleClick() {
  if (isDisabled.value) return

  if (isSelectable.value) {
    emit('select', props.node, !isSelected.value)
  }
}

function handleDoubleClick() {
  if (isDisabled.value) return

  if (isExpandable.value) {
    handleToggle()
  }
}

function handleToggle() {
  if (!isExpandable.value) return

  if (props.options.lazy && !isExpanded.value && (!props.node.children || props.node.children.length === 0)) {
    // Lazy load children
    emit('load-children', props.node, (children: TreeNode[]) => {
      // Update node children
      if (props.node.children) {
        props.node.children.push(...children)
      } else {
        props.node.children = children
      }
      
      // Expand after loading
      emit('toggle', props.node, true)
    })
  } else {
    emit('toggle', props.node, !isExpanded.value)
  }
}

function handleCheck(checked: boolean) {
  if (!isCheckable.value) return
  emit('check', props.node, checked)
}

// Icons
const ChevronRightIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>`
}

const FolderIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>`
}

const DocumentIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`
}
</script>

<style scoped>
.tree-node {
  @apply select-none;
}
</style>