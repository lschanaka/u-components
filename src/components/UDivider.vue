<template>
  <div :class="dividerClasses" role="separator">
    <div v-if="$slots.default || label" :class="labelContainerClasses">
      <span :class="labelClasses">
        <slot>{{ label }}</slot>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/utils/cn'

interface Props {
  label?: string
  orientation?: 'horizontal' | 'vertical'
  variant?: 'solid' | 'dashed' | 'dotted'
  thickness?: 'thin' | 'medium' | 'thick'
  color?: 'gray' | 'primary' | 'success' | 'warning' | 'error'
  inset?: boolean
  textAlign?: 'left' | 'center' | 'right'
}

const props = withDefaults(defineProps<Props>(), {
  orientation: 'horizontal',
  variant: 'solid',
  thickness: 'thin',
  color: 'gray',
  inset: false,
  textAlign: 'center'
})

const dividerClasses = computed(() => {
  const baseClasses = 'relative flex items-center'
  
  const orientationClasses = {
    horizontal: 'w-full',
    vertical: 'h-full flex-col'
  }
  
  const hasContent = props.$slots?.default || props.label
  
  const lineClasses = {
    horizontal: hasContent ? 'before:flex-1 after:flex-1' : 'border-t',
    vertical: hasContent ? 'before:flex-1 after:flex-1' : 'border-l'
  }
  
  const variantClasses = {
    solid: props.orientation === 'horizontal' ? 'before:border-t after:border-t' : 'before:border-l after:border-l',
    dashed: props.orientation === 'horizontal' ? 'before:border-t before:border-dashed after:border-t after:border-dashed' : 'before:border-l before:border-dashed after:border-l after:border-dashed',
    dotted: props.orientation === 'horizontal' ? 'before:border-t before:border-dotted after:border-t after:border-dotted' : 'before:border-l before:border-dotted after:border-l after:border-dotted'
  }
  
  const thicknessClasses = {
    thin: props.orientation === 'horizontal' ? 'before:border-t after:border-t' : 'before:border-l after:border-l',
    medium: props.orientation === 'horizontal' ? 'before:border-t-2 after:border-t-2' : 'before:border-l-2 after:border-l-2',
    thick: props.orientation === 'horizontal' ? 'before:border-t-4 after:border-t-4' : 'before:border-l-4 after:border-l-4'
  }
  
  const colorClasses = {
    gray: 'before:border-gray-300 after:border-gray-300 border-gray-300',
    primary: 'before:border-primary-300 after:border-primary-300 border-primary-300',
    success: 'before:border-success-300 after:border-success-300 border-success-300',
    warning: 'before:border-warning-300 after:border-warning-300 border-warning-300',
    error: 'before:border-error-300 after:border-error-300 border-error-300'
  }
  
  const insetClasses = {
    horizontal: props.inset ? 'mx-4' : '',
    vertical: props.inset ? 'my-4' : ''
  }
  
  const beforeAfterClasses = 'before:content-[""] after:content-[""]'
  
  return cn(
    baseClasses,
    orientationClasses[props.orientation],
    hasContent ? lineClasses[props.orientation] : '',
    hasContent ? variantClasses[props.variant] : '',
    hasContent ? thicknessClasses[props.thickness] : '',
    hasContent ? beforeAfterClasses : '',
    colorClasses[props.color],
    insetClasses[props.orientation],
    {
      [`border-${props.variant}`]: !hasContent && props.variant !== 'solid',
      [`border-${props.thickness === 'thin' ? '' : props.thickness === 'medium' ? '2' : '4'}`]: !hasContent && props.thickness !== 'thin'
    }
  )
})

const labelContainerClasses = computed(() => {
  const alignClasses = {
    left: 'before:mr-3 after:flex-[999]',
    center: 'before:mr-3 after:ml-3',
    right: 'before:flex-[999] after:ml-3'
  }
  
  return cn('px-3', alignClasses[props.textAlign])
})

const labelClasses = computed(() => {
  const colorClasses = {
    gray: 'text-gray-500',
    primary: 'text-primary-600',
    success: 'text-success-600',
    warning: 'text-warning-600',
    error: 'text-error-600'
  }
  
  return cn('text-sm font-medium whitespace-nowrap', colorClasses[props.color])
})
</script>