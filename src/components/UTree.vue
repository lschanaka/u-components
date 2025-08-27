<template>
  <div class="u-tree">
    <UTreeNode
      v-for="node in rootNodes"
      :key="getNodeKey(node)"
      :node="node"
      :level="0"
      :expanded-nodes="expandedNodes"
      :selected-nodes="selectedNodes"
      :checked-nodes="checkedNodes"
      :disabled-nodes="disabledNodes"
      :loading-nodes="loadingNodes"
      :options="treeOptions"
      @toggle="handleToggle"
      @select="handleSelect"
      @check="handleCheck"
      @load-children="handleLoadChildren"
    >
      <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
        <slot :name="slotName" v-bind="slotProps" />
      </template>
    </UTreeNode>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import UTreeNode from './UTreeNode.vue'

export interface TreeNode {
  id: string | number
  label: string
  children?: TreeNode[]
  icon?: any
  avatar?: string
  badge?: string | number
  badgeColor?: string
  disabled?: boolean
  loading?: boolean
  selectable?: boolean
  checkable?: boolean
  data?: any
  hasChildren?: boolean
  lazy?: boolean
}

export interface TreeOptions {
  expandable?: boolean
  selectable?: boolean
  checkable?: boolean
  multiple?: boolean
  accordion?: boolean
  lazy?: boolean
  indent?: number
  showIcons?: boolean
  showLines?: boolean
  nodeKey?: string
}

interface Props {
  data: TreeNode[]
  expandedKeys?: (string | number)[]
  selectedKeys?: (string | number)[]
  checkedKeys?: (string | number)[]
  disabledKeys?: (string | number)[]
  options?: Partial<TreeOptions>
}

const props = withDefaults(defineProps<Props>(), {
  expandedKeys: () => [],
  selectedKeys: () => [],
  checkedKeys: () => [],
  disabledKeys: () => [],
  options: () => ({})
})

const emit = defineEmits<{
  'update:expandedKeys': [keys: (string | number)[]]
  'update:selectedKeys': [keys: (string | number)[]]
  'update:checkedKeys': [keys: (string | number)[]]
  expand: [node: TreeNode, expanded: boolean]
  select: [node: TreeNode, selected: boolean]
  check: [node: TreeNode, checked: boolean, checkedKeys: (string | number)[]]
  'load-children': [node: TreeNode, callback: (children: TreeNode[]) => void]
}>()

// State
const expandedNodes = ref<Set<string | number>>(new Set(props.expandedKeys))
const selectedNodes = ref<Set<string | number>>(new Set(props.selectedKeys))
const checkedNodes = ref<Set<string | number>>(new Set(props.checkedKeys))
const disabledNodes = ref<Set<string | number>>(new Set(props.disabledKeys))
const loadingNodes = ref<Set<string | number>>(new Set())

// Options with defaults
const treeOptions = computed<TreeOptions>(() => ({
  expandable: true,
  selectable: true,
  checkable: false,
  multiple: false,
  accordion: false,
  lazy: false,
  indent: 24,
  showIcons: true,
  showLines: false,
  nodeKey: 'id',
  ...props.options
}))

// Computed
const rootNodes = computed(() => props.data)

// Methods
function getNodeKey(node: TreeNode): string | number {
  const keyProp = treeOptions.value.nodeKey || 'id'
  return (node as any)[keyProp] || node.id
}

function flattenNodes(nodes: TreeNode[]): TreeNode[] {
  const result: TreeNode[] = []
  
  function traverse(nodes: TreeNode[]) {
    for (const node of nodes) {
      result.push(node)
      if (node.children) {
        traverse(node.children)
      }
    }
  }
  
  traverse(nodes)
  return result
}

function getAllDescendantKeys(node: TreeNode): (string | number)[] {
  const keys: (string | number)[] = []
  
  function traverse(n: TreeNode) {
    if (n.children) {
      for (const child of n.children) {
        keys.push(getNodeKey(child))
        traverse(child)
      }
    }
  }
  
  traverse(node)
  return keys
}

function getParentKey(nodeKey: string | number, nodes: TreeNode[] = props.data): string | number | null {
  for (const node of nodes) {
    if (node.children) {
      for (const child of node.children) {
        if (getNodeKey(child) === nodeKey) {
          return getNodeKey(node)
        }
        const parentKey = getParentKey(nodeKey, node.children)
        if (parentKey !== null) {
          return parentKey
        }
      }
    }
  }
  return null
}

function getSiblingKeys(nodeKey: string | number, nodes: TreeNode[] = props.data): (string | number)[] {
  const parentKey = getParentKey(nodeKey, nodes)
  
  if (parentKey === null) {
    // Root level siblings
    return nodes.map(n => getNodeKey(n))
  }
  
  // Find parent and get its children
  const allNodes = flattenNodes(nodes)
  const parentNode = allNodes.find(n => getNodeKey(n) === parentKey)
  if (parentNode?.children) {
    return parentNode.children.map(n => getNodeKey(n))
  }
  
  return []
}

function handleToggle(node: TreeNode, expanded: boolean) {
  const key = getNodeKey(node)
  
  if (expanded) {
    expandedNodes.value.add(key)
    
    // Accordion mode: collapse siblings
    if (treeOptions.value.accordion) {
      const siblingKeys = getSiblingKeys(key)
      for (const siblingKey of siblingKeys) {
        if (siblingKey !== key) {
          expandedNodes.value.delete(siblingKey)
        }
      }
    }
  } else {
    expandedNodes.value.delete(key)
  }
  
  emit('update:expandedKeys', Array.from(expandedNodes.value))
  emit('expand', node, expanded)
}

function handleSelect(node: TreeNode, selected: boolean) {
  const key = getNodeKey(node)
  
  if (selected) {
    if (!treeOptions.value.multiple) {
      selectedNodes.value.clear()
    }
    selectedNodes.value.add(key)
  } else {
    selectedNodes.value.delete(key)
  }
  
  emit('update:selectedKeys', Array.from(selectedNodes.value))
  emit('select', node, selected)
}

function handleCheck(node: TreeNode, checked: boolean) {
  const key = getNodeKey(node)
  
  if (checked) {
    checkedNodes.value.add(key)
    
    // Check all descendants
    const descendantKeys = getAllDescendantKeys(node)
    for (const descendantKey of descendantKeys) {
      checkedNodes.value.add(descendantKey)
    }
  } else {
    checkedNodes.value.delete(key)
    
    // Uncheck all descendants
    const descendantKeys = getAllDescendantKeys(node)
    for (const descendantKey of descendantKeys) {
      checkedNodes.value.delete(descendantKey)
    }
  }
  
  // Check parent if all siblings are checked
  const parentKey = getParentKey(key)
  if (parentKey) {
    const siblingKeys = getSiblingKeys(key)
    const allSiblingsChecked = siblingKeys.every(k => checkedNodes.value.has(k))
    
    if (checked && allSiblingsChecked) {
      checkedNodes.value.add(parentKey)
    } else if (!checked) {
      checkedNodes.value.delete(parentKey)
    }
  }
  
  const checkedArray = Array.from(checkedNodes.value)
  emit('update:checkedKeys', checkedArray)
  emit('check', node, checked, checkedArray)
}

function handleLoadChildren(node: TreeNode, callback: (children: TreeNode[]) => void) {
  const key = getNodeKey(node)
  loadingNodes.value.add(key)
  
  emit('load-children', node, (children: TreeNode[]) => {
    loadingNodes.value.delete(key)
    callback(children)
  })
}

// Public methods
function expandAll() {
  const allNodes = flattenNodes(props.data)
  for (const node of allNodes) {
    if (node.children && node.children.length > 0) {
      expandedNodes.value.add(getNodeKey(node))
    }
  }
  emit('update:expandedKeys', Array.from(expandedNodes.value))
}

function collapseAll() {
  expandedNodes.value.clear()
  emit('update:expandedKeys', [])
}

function selectAll() {
  if (!treeOptions.value.multiple) return
  
  const allNodes = flattenNodes(props.data)
  for (const node of allNodes) {
    if (node.selectable !== false && !node.disabled) {
      selectedNodes.value.add(getNodeKey(node))
    }
  }
  emit('update:selectedKeys', Array.from(selectedNodes.value))
}

function clearSelection() {
  selectedNodes.value.clear()
  emit('update:selectedKeys', [])
}

function checkAll() {
  const allNodes = flattenNodes(props.data)
  for (const node of allNodes) {
    if (node.checkable !== false && !node.disabled) {
      checkedNodes.value.add(getNodeKey(node))
    }
  }
  emit('update:checkedKeys', Array.from(checkedNodes.value))
}

function uncheckAll() {
  checkedNodes.value.clear()
  emit('update:checkedKeys', [])
}

// Watch for prop changes
watch(() => props.expandedKeys, (newKeys) => {
  expandedNodes.value = new Set(newKeys)
})

watch(() => props.selectedKeys, (newKeys) => {
  selectedNodes.value = new Set(newKeys)
})

watch(() => props.checkedKeys, (newKeys) => {
  checkedNodes.value = new Set(newKeys)
})

watch(() => props.disabledKeys, (newKeys) => {
  disabledNodes.value = new Set(newKeys)
})

// Expose public methods
defineExpose({
  expandAll,
  collapseAll,
  selectAll,
  clearSelection,
  checkAll,
  uncheckAll,
  expandedKeys: computed(() => Array.from(expandedNodes.value)),
  selectedKeys: computed(() => Array.from(selectedNodes.value)),
  checkedKeys: computed(() => Array.from(checkedNodes.value))
})
</script>

<style scoped>
.u-tree {
  @apply text-sm;
}
</style>