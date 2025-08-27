import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import UButton from '../UButton.vue'

describe('UButton', () => {
  it('renders default button correctly', () => {
    const wrapper = mount(UButton, {
      slots: {
        default: 'Click me'
      }
    })
    
    expect(wrapper.text()).toContain('Click me')
    expect(wrapper.find('button').exists()).toBe(true)
  })

  it('applies correct size classes', () => {
    const wrapper = mount(UButton, {
      props: { size: 'lg' },
      slots: { default: 'Large Button' }
    })
    
    expect(wrapper.find('button').classes()).toContain('px-4')
    expect(wrapper.find('button').classes()).toContain('py-2')
  })

  it('applies correct color and variant classes', () => {
    const wrapper = mount(UButton, {
      props: { color: 'success', variant: 'outline' },
      slots: { default: 'Success Button' }
    })
    
    const button = wrapper.find('button')
    expect(button.classes()).toContain('border-success-500')
    expect(button.classes()).toContain('text-success-600')
  })

  it('is disabled when disabled prop is true', () => {
    const wrapper = mount(UButton, {
      props: { disabled: true },
      slots: { default: 'Disabled Button' }
    })
    
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })

  it('shows loading spinner when loading is true', () => {
    const wrapper = mount(UButton, {
      props: { loading: true },
      slots: { default: 'Loading Button' }
    })
    
    expect(wrapper.find('.animate-spin').exists()).toBe(true)
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })

  it('emits click event when clicked', async () => {
    const wrapper = mount(UButton, {
      slots: { default: 'Click me' }
    })
    
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('does not emit click when disabled', async () => {
    const wrapper = mount(UButton, {
      props: { disabled: true },
      slots: { default: 'Disabled' }
    })
    
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toBeFalsy()
  })

  it('applies block class when block prop is true', () => {
    const wrapper = mount(UButton, {
      props: { block: true },
      slots: { default: 'Block Button' }
    })
    
    expect(wrapper.find('button').classes()).toContain('w-full')
  })

  it('applies pill class when pill prop is true', () => {
    const wrapper = mount(UButton, {
      props: { pill: true },
      slots: { default: 'Pill Button' }
    })
    
    expect(wrapper.find('button').classes()).toContain('rounded-full')
  })
})