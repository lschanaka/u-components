import type { Meta, StoryObj } from '@storybook/vue3'
import UButton from '@/components/UButton.vue'

const meta = {
  title: 'Components/UButton',
  component: UButton,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl']
    },
    color: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'error', 'gray']
    },
    variant: {
      control: 'select',
      options: ['solid', 'outline', 'ghost', 'soft']
    },
    disabled: {
      control: 'boolean'
    },
    loading: {
      control: 'boolean'
    },
    block: {
      control: 'boolean'
    },
    pill: {
      control: 'boolean'
    },
    square: {
      control: 'boolean'
    },
    icon: {
      control: 'boolean'
    },
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof UButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    default: 'Button'
  },
  render: (args) => ({
    components: { UButton },
    setup() {
      return { args }
    },
    template: '<UButton v-bind="args">{{ args.default || "Button" }}</UButton>'
  })
}

export const Primary: Story = {
  args: {
    color: 'primary',
    default: 'Primary Button'
  },
  render: (args) => ({
    components: { UButton },
    setup() {
      return { args }
    },
    template: '<UButton v-bind="args">{{ args.default }}</UButton>'
  })
}

export const Success: Story = {
  args: {
    color: 'success',
    default: 'Success Button'
  },
  render: (args) => ({
    components: { UButton },
    setup() {
      return { args }
    },
    template: '<UButton v-bind="args">{{ args.default }}</UButton>'
  })
}

export const Outline: Story = {
  args: {
    variant: 'outline',
    default: 'Outline Button'
  },
  render: (args) => ({
    components: { UButton },
    setup() {
      return { args }
    },
    template: '<UButton v-bind="args">{{ args.default }}</UButton>'
  })
}

export const Loading: Story = {
  args: {
    loading: true,
    default: 'Loading Button'
  },
  render: (args) => ({
    components: { UButton },
    setup() {
      return { args }
    },
    template: '<UButton v-bind="args">{{ args.default }}</UButton>'
  })
}

export const Disabled: Story = {
  args: {
    disabled: true,
    default: 'Disabled Button'
  },
  render: (args) => ({
    components: { UButton },
    setup() {
      return { args }
    },
    template: '<UButton v-bind="args">{{ args.default }}</UButton>'
  })
}

export const Sizes: Story = {
  render: () => ({
    components: { UButton },
    template: `
      <div class="space-x-4 flex items-center">
        <UButton size="xs">Extra Small</UButton>
        <UButton size="sm">Small</UButton>
        <UButton size="md">Medium</UButton>
        <UButton size="lg">Large</UButton>
        <UButton size="xl">Extra Large</UButton>
      </div>
    `
  })
}

export const Variants: Story = {
  render: () => ({
    components: { UButton },
    template: `
      <div class="space-x-4">
        <UButton variant="solid">Solid</UButton>
        <UButton variant="outline">Outline</UButton>
        <UButton variant="ghost">Ghost</UButton>
        <UButton variant="soft">Soft</UButton>
      </div>
    `
  })
}

export const Colors: Story = {
  render: () => ({
    components: { UButton },
    template: `
      <div class="space-x-4">
        <UButton color="primary">Primary</UButton>
        <UButton color="success">Success</UButton>
        <UButton color="warning">Warning</UButton>
        <UButton color="error">Error</UButton>
        <UButton color="gray">Gray</UButton>
      </div>
    `
  })
}