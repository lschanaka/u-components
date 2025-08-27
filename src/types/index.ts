export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type Color = 'primary' | 'success' | 'warning' | 'error' | 'gray'
export type Variant = 'solid' | 'outline' | 'ghost' | 'soft' | 'filled' | 'tonal' | 'text'

export interface ComponentProps {
  size?: Size
  color?: Color
  variant?: Variant
  disabled?: boolean
  loading?: boolean
}

export interface ButtonProps extends ComponentProps {
  block?: boolean
  square?: boolean
  pill?: boolean
  icon?: boolean
}

export interface CardProps {
  elevated?: boolean
  outlined?: boolean
  flat?: boolean
  headerAlign?: 'left' | 'center' | 'right'
}

export interface InputProps extends ComponentProps {
  modelValue?: string | number
  placeholder?: string
  type?: string
  readonly?: boolean
  clearable?: boolean
  icon?: string
  iconRight?: string
}