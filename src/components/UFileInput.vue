<template>
  <div class="relative">
    <div v-if="label || $slots.label" class="mb-2">
      <label :for="inputId" :class="labelClasses">
        <slot name="label">{{ label }}</slot>
      </label>
    </div>
    
    <!-- Drop Zone -->
    <div
      :class="dropZoneClasses"
      @click="triggerFileInput"
      @dragover.prevent="handleDragOver"
      @dragenter.prevent="handleDragEnter" 
      @dragleave.prevent="handleDragLeave"
      @drop.prevent="handleDrop"
    >
      <input
        :id="inputId"
        ref="fileInputRef"
        type="file"
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        class="sr-only"
        @change="handleFileSelect"
      />
      
      <!-- Drop Zone Content -->
      <div v-if="!hasFiles" class="text-center">
        <svg
          class="mx-auto h-12 w-12 text-gray-400"
          stroke="currentColor"
          fill="none"
          viewBox="0 0 48 48"
        >
          <path
            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        
        <div class="mt-4">
          <p :class="dropZoneTextClasses">
            <span class="font-medium text-primary-600 hover:text-primary-500">
              Click to upload
            </span>
            <span v-if="dragDrop"> or drag and drop</span>
          </p>
          <p v-if="acceptText" class="text-xs text-gray-500 mt-1">
            {{ acceptText }}
          </p>
          <p v-if="maxSizeText" class="text-xs text-gray-500">
            {{ maxSizeText }}
          </p>
        </div>
      </div>
      
      <!-- Selected Files -->
      <div v-else class="space-y-2">
        <div
          v-for="(file, index) in selectedFiles"
          :key="`${file.name}-${index}`"
          class="flex items-center justify-between p-2 bg-gray-50 rounded"
        >
          <div class="flex items-center space-x-3 min-w-0 flex-1">
            <div class="flex-shrink-0">
              <svg class="h-8 w-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fill-rule="evenodd"
                  d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                  clip-rule="evenodd"
                />
              </svg>
            </div>
            
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-gray-900 truncate">
                {{ file.name }}
              </p>
              <p class="text-sm text-gray-500">
                {{ formatFileSize(file.size) }}
              </p>
            </div>
          </div>
          
          <button
            type="button"
            class="flex-shrink-0 ml-2 p-1 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
            @click.stop="removeFile(index)"
          >
            <span class="sr-only">Remove file</span>
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Add More Button -->
        <button
          v-if="multiple"
          type="button"
          class="w-full flex items-center justify-center px-4 py-2 border border-gray-300 border-dashed rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
          @click="triggerFileInput"
        >
          <svg class="h-5 w-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add more files
        </button>
      </div>
    </div>
    
    <p v-if="error" class="mt-1 text-sm text-error-600">
      {{ error }}
    </p>
    
    <p v-else-if="hint" class="mt-1 text-sm text-gray-500">
      {{ hint }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { cn } from '@/utils/cn'

interface Props {
  modelValue?: File[] | File | null
  accept?: string
  multiple?: boolean
  disabled?: boolean
  dragDrop?: boolean
  maxSize?: number // in bytes
  maxFiles?: number
  label?: string
  placeholder?: string
  error?: string
  hint?: string
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  multiple: false,
  disabled: false,
  dragDrop: true,
  maxFiles: 10
})

const emit = defineEmits<{
  'update:modelValue': [files: File[] | File | null]
  change: [files: File[] | File | null]
  error: [message: string]
}>()

const fileInputRef = ref<HTMLInputElement>()
const isDragOver = ref(false)
const inputId = computed(() => props.id || `file-input-${Math.random().toString(36).substr(2, 9)}`)

const selectedFiles = computed(() => {
  if (!props.modelValue) return []
  
  if (Array.isArray(props.modelValue)) {
    return props.modelValue
  }
  
  return [props.modelValue]
})

const hasFiles = computed(() => selectedFiles.value.length > 0)

const acceptText = computed(() => {
  if (!props.accept) return null
  
  const types = props.accept.split(',').map(type => type.trim())
  return `Accepted formats: ${types.join(', ')}`
})

const maxSizeText = computed(() => {
  if (!props.maxSize) return null
  return `Maximum file size: ${formatFileSize(props.maxSize)}`
})

const labelClasses = computed(() => {
  return cn('block text-sm font-medium text-gray-700', {
    'text-gray-400': props.disabled
  })
})

const dropZoneClasses = computed(() => {
  const baseClasses = [
    'relative border-2 border-dashed rounded-lg p-6 transition-colors duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500'
  ]
  
  const conditionalClasses = {
    'border-gray-300 hover:border-gray-400': !isDragOver.value && !props.error && !props.disabled,
    'border-primary-400 bg-primary-50': isDragOver.value && !props.error,
    'border-error-300 bg-error-50': props.error,
    'cursor-pointer': !props.disabled,
    'cursor-not-allowed opacity-50': props.disabled
  }
  
  return cn(baseClasses, conditionalClasses)
})

const dropZoneTextClasses = computed(() => {
  return cn('text-sm text-gray-600', {
    'text-primary-600': isDragOver.value
  })
})

function triggerFileInput() {
  if (props.disabled) return
  fileInputRef.value?.click()
}

function handleFileSelect(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files || [])
  processFiles(files)
}

function handleDragOver() {
  if (!props.dragDrop || props.disabled) return
  isDragOver.value = true
}

function handleDragEnter() {
  if (!props.dragDrop || props.disabled) return
  isDragOver.value = true
}

function handleDragLeave(event: DragEvent) {
  if (!props.dragDrop || props.disabled) return
  
  // Only set isDragOver to false if we're leaving the drop zone entirely
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const x = event.clientX
  const y = event.clientY
  
  if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
    isDragOver.value = false
  }
}

function handleDrop(event: DragEvent) {
  if (!props.dragDrop || props.disabled) return
  
  isDragOver.value = false
  const files = Array.from(event.dataTransfer?.files || [])
  processFiles(files)
}

function processFiles(newFiles: File[]) {
  if (!newFiles.length) return
  
  // Validate file types
  if (props.accept) {
    const acceptedTypes = props.accept.split(',').map(type => type.trim())
    const invalidFiles = newFiles.filter(file => {
      return !acceptedTypes.some(acceptedType => {
        if (acceptedType.startsWith('.')) {
          return file.name.toLowerCase().endsWith(acceptedType.toLowerCase())
        }
        return file.type.match(acceptedType.replace('*', '.*'))
      })
    })
    
    if (invalidFiles.length > 0) {
      emit('error', `Invalid file type(s): ${invalidFiles.map(f => f.name).join(', ')}`)
      return
    }
  }
  
  // Validate file sizes
  if (props.maxSize) {
    const oversizedFiles = newFiles.filter(file => file.size > props.maxSize!)
    
    if (oversizedFiles.length > 0) {
      emit('error', `File(s) too large: ${oversizedFiles.map(f => f.name).join(', ')}`)
      return
    }
  }
  
  let finalFiles: File[]
  
  if (props.multiple) {
    const currentFiles = Array.isArray(props.modelValue) ? props.modelValue : []
    finalFiles = [...currentFiles, ...newFiles]
    
    // Validate max files
    if (props.maxFiles && finalFiles.length > props.maxFiles) {
      emit('error', `Maximum ${props.maxFiles} files allowed`)
      return
    }
    
    emit('update:modelValue', finalFiles)
    emit('change', finalFiles)
  } else {
    const file = newFiles[0]
    emit('update:modelValue', file)
    emit('change', file)
  }
  
  // Reset input value to allow selecting the same file again
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

function removeFile(index: number) {
  if (props.multiple) {
    const currentFiles = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    currentFiles.splice(index, 1)
    
    const result = currentFiles.length > 0 ? currentFiles : null
    emit('update:modelValue', result)
    emit('change', result)
  } else {
    emit('update:modelValue', null)
    emit('change', null)
  }
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}
</script>