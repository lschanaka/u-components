import { computed } from 'vue'
import type { Size, Color, Variant } from '@/types'

export const sizeClasses = {
  xs: {
    button: 'px-2 py-1 text-xs',
    input: 'px-2 py-1 text-xs',
    icon: 'h-3 w-3'
  },
  sm: {
    button: 'px-3 py-1.5 text-sm',
    input: 'px-3 py-1.5 text-sm',
    icon: 'h-4 w-4'
  },
  md: {
    button: 'px-4 py-2 text-sm',
    input: 'px-3 py-2 text-sm',
    icon: 'h-5 w-5'
  },
  lg: {
    button: 'px-4 py-2 text-base',
    input: 'px-4 py-2 text-base',
    icon: 'h-6 w-6'
  },
  xl: {
    button: 'px-6 py-3 text-base',
    input: 'px-4 py-3 text-base',
    icon: 'h-7 w-7'
  }
}

export const colorClasses = {
  primary: {
    solid: 'bg-primary-500 hover:bg-primary-600 focus-visible:bg-primary-600 active:bg-primary-700 text-white shadow-sm focus-visible:ring-primary-500 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus-visible:bg-primary-700 dark:active:bg-primary-800',
    filled: 'bg-primary-500 hover:bg-primary-600 focus-visible:bg-primary-600 active:bg-primary-700 text-white shadow-sm focus-visible:ring-primary-500 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus-visible:bg-primary-700 dark:active:bg-primary-800',
    outline: 'border border-primary-500 text-primary-600 hover:bg-primary-50 focus-visible:bg-primary-50 active:bg-primary-100 focus-visible:ring-primary-500 focus-visible:border-primary-600 dark:border-primary-400 dark:text-primary-400 dark:hover:bg-primary-950 dark:focus-visible:bg-primary-950 dark:active:bg-primary-900',
    ghost: 'text-primary-600 hover:bg-primary-50 focus-visible:bg-primary-50 active:bg-primary-100 focus-visible:ring-primary-500 dark:text-primary-400 dark:hover:bg-primary-950 dark:focus-visible:bg-primary-950 dark:active:bg-primary-900',
    text: 'text-primary-600 hover:bg-primary-50 focus-visible:bg-primary-50 active:bg-primary-100 focus-visible:ring-primary-500 dark:text-primary-400 dark:hover:bg-primary-950 dark:focus-visible:bg-primary-950 dark:active:bg-primary-900',
    soft: 'bg-primary-50 text-primary-700 hover:bg-primary-100 focus-visible:bg-primary-100 active:bg-primary-200 focus-visible:ring-primary-500 dark:bg-primary-950 dark:text-primary-300 dark:hover:bg-primary-900 dark:focus-visible:bg-primary-900 dark:active:bg-primary-800',
    tonal: 'bg-primary-50 text-primary-700 hover:bg-primary-100 focus-visible:bg-primary-100 active:bg-primary-200 focus-visible:ring-primary-500 dark:bg-primary-950 dark:text-primary-300 dark:hover:bg-primary-900 dark:focus-visible:bg-primary-900 dark:active:bg-primary-800'
  },
  success: {
    solid: 'bg-success-500 hover:bg-success-600 focus-visible:bg-success-600 active:bg-success-700 text-white shadow-sm focus-visible:ring-success-500',
    filled: 'bg-success-500 hover:bg-success-600 focus-visible:bg-success-600 active:bg-success-700 text-white shadow-sm focus-visible:ring-success-500',
    outline: 'border border-success-500 text-success-600 hover:bg-success-50 focus-visible:bg-success-50 active:bg-success-100 focus-visible:ring-success-500 focus-visible:border-success-600',
    ghost: 'text-success-600 hover:bg-success-50 focus-visible:bg-success-50 active:bg-success-100 focus-visible:ring-success-500',
    text: 'text-success-600 hover:bg-success-50 focus-visible:bg-success-50 active:bg-success-100 focus-visible:ring-success-500',
    soft: 'bg-success-50 text-success-700 hover:bg-success-100 focus-visible:bg-success-100 active:bg-success-200 focus-visible:ring-success-500',
    tonal: 'bg-success-50 text-success-700 hover:bg-success-100 focus-visible:bg-success-100 active:bg-success-200 focus-visible:ring-success-500'
  },
  warning: {
    solid: 'bg-warning-500 hover:bg-warning-600 focus-visible:bg-warning-600 active:bg-warning-700 text-white shadow-sm focus-visible:ring-warning-500',
    filled: 'bg-warning-500 hover:bg-warning-600 focus-visible:bg-warning-600 active:bg-warning-700 text-white shadow-sm focus-visible:ring-warning-500',
    outline: 'border border-warning-500 text-warning-600 hover:bg-warning-50 focus-visible:bg-warning-50 active:bg-warning-100 focus-visible:ring-warning-500 focus-visible:border-warning-600',
    ghost: 'text-warning-600 hover:bg-warning-50 focus-visible:bg-warning-50 active:bg-warning-100 focus-visible:ring-warning-500',
    text: 'text-warning-600 hover:bg-warning-50 focus-visible:bg-warning-50 active:bg-warning-100 focus-visible:ring-warning-500',
    soft: 'bg-warning-50 text-warning-700 hover:bg-warning-100 focus-visible:bg-warning-100 active:bg-warning-200 focus-visible:ring-warning-500',
    tonal: 'bg-warning-50 text-warning-700 hover:bg-warning-100 focus-visible:bg-warning-100 active:bg-warning-200 focus-visible:ring-warning-500'
  },
  error: {
    solid: 'bg-error-500 hover:bg-error-600 focus-visible:bg-error-600 active:bg-error-700 text-white shadow-sm focus-visible:ring-error-500',
    filled: 'bg-error-500 hover:bg-error-600 focus-visible:bg-error-600 active:bg-error-700 text-white shadow-sm focus-visible:ring-error-500',
    outline: 'border border-error-500 text-error-600 hover:bg-error-50 focus-visible:bg-error-50 active:bg-error-100 focus-visible:ring-error-500 focus-visible:border-error-600',
    ghost: 'text-error-600 hover:bg-error-50 focus-visible:bg-error-50 active:bg-error-100 focus-visible:ring-error-500',
    text: 'text-error-600 hover:bg-error-50 focus-visible:bg-error-50 active:bg-error-100 focus-visible:ring-error-500',
    soft: 'bg-error-50 text-error-700 hover:bg-error-100 focus-visible:bg-error-100 active:bg-error-200 focus-visible:ring-error-500',
    tonal: 'bg-error-50 text-error-700 hover:bg-error-100 focus-visible:bg-error-100 active:bg-error-200 focus-visible:ring-error-500'
  },
  gray: {
    solid: 'bg-gray-500 hover:bg-gray-600 focus-visible:bg-gray-600 active:bg-gray-700 text-white shadow-sm focus-visible:ring-gray-500 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus-visible:bg-gray-700 dark:active:bg-gray-800',
    filled: 'bg-gray-500 hover:bg-gray-600 focus-visible:bg-gray-600 active:bg-gray-700 text-white shadow-sm focus-visible:ring-gray-500 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus-visible:bg-gray-700 dark:active:bg-gray-800',
    outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50 focus-visible:bg-gray-50 active:bg-gray-100 focus-visible:ring-gray-500 focus-visible:border-gray-400 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:focus-visible:bg-gray-800 dark:active:bg-gray-700 dark:focus-visible:border-gray-500',
    ghost: 'text-gray-700 hover:bg-gray-50 focus-visible:bg-gray-50 active:bg-gray-100 focus-visible:ring-gray-500 dark:text-gray-300 dark:hover:bg-gray-800 dark:focus-visible:bg-gray-800 dark:active:bg-gray-700',
    text: 'text-gray-700 hover:bg-gray-50 focus-visible:bg-gray-50 active:bg-gray-100 focus-visible:ring-gray-500 dark:text-gray-300 dark:hover:bg-gray-800 dark:focus-visible:bg-gray-800 dark:active:bg-gray-700',
    soft: 'bg-gray-50 text-gray-700 hover:bg-gray-100 focus-visible:bg-gray-100 active:bg-gray-200 focus-visible:ring-gray-500 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:focus-visible:bg-gray-700 dark:active:bg-gray-600',
    tonal: 'bg-gray-50 text-gray-700 hover:bg-gray-100 focus-visible:bg-gray-100 active:bg-gray-200 focus-visible:ring-gray-500 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:focus-visible:bg-gray-700 dark:active:bg-gray-600'
  }
}

export function useVariants(
  size: Size = 'md',
  color: Color = 'primary',
  variant: Variant = 'solid',
  component: 'button' | 'input' = 'button'
) {
  const sizeClass = computed(() => sizeClasses[size]?.[component] || sizeClasses.md[component])
  const colorClass = computed(() => colorClasses[color]?.[variant] || colorClasses.primary.solid)
  const iconClass = computed(() => sizeClasses[size]?.icon || sizeClasses.md.icon)

  const baseClasses = computed(() => {
    const base = [
      'inline-flex items-center justify-center',
      'font-medium',
      'transition-all duration-200',
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      'focus-visible:ring-opacity-75'
    ]

    if (component === 'button') {
      base.push('[border-radius:4px]')
    }

    if (component === 'input') {
      base.push('border-0 rounded-md', 'placeholder:text-gray-400')
    }

    return base.join(' ')
  })

  const classes = computed(() => {
    return `${baseClasses.value} ${sizeClass.value} ${colorClass.value}`
  })

  return {
    classes,
    sizeClass,
    colorClass,
    iconClass,
    baseClasses
  }
}