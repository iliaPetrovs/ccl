import type { Meta, StoryObj } from '@storybook/react';
import { DripButton } from './drip-button';

const meta = {
  title: 'Rich/DripButton',
  component: DripButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
    },
    dripColor: {
      control: 'color',
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof DripButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Hover me!',
    variant: 'default',
  },
};

export const CustomDripColor: Story = {
  args: {
    children: 'Custom Blue Drip',
    dripColor: 'rgba(59, 130, 246, 0.6)',
  },
};

export const GreenDrip: Story = {
  args: {
    children: 'Green Drip',
    dripColor: 'rgba(34, 197, 94, 0.6)',
  },
};

export const RedDrip: Story = {
  args: {
    children: 'Red Drip',
    variant: 'destructive',
    dripColor: 'rgba(239, 68, 68, 0.6)',
  },
};

export const OutlineWithDrip: Story = {
  args: {
    children: 'Outline Drip',
    variant: 'outline',
    dripColor: 'rgba(0, 0, 0, 0.3)',
  },
};

export const SecondaryWithDrip: Story = {
  args: {
    children: 'Secondary Drip',
    variant: 'secondary',
  },
};

export const SmallDripButton: Story = {
  args: {
    children: 'Small Drip',
    size: 'sm',
  },
};

export const LargeDripButton: Story = {
  args: {
    children: 'Large Drip',
    size: 'lg',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <DripButton variant="default">Default</DripButton>
      <DripButton variant="destructive" dripColor="rgba(239, 68, 68, 0.6)">
        Destructive
      </DripButton>
      <DripButton variant="outline" dripColor="rgba(0, 0, 0, 0.3)">
        Outline
      </DripButton>
      <DripButton variant="secondary">Secondary</DripButton>
      <DripButton variant="ghost" dripColor="rgba(0, 0, 0, 0.2)">
        Ghost
      </DripButton>
    </div>
  ),
};

export const ColorShowcase: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <DripButton dripColor="rgba(255, 255, 255, 0.6)">White Drip</DripButton>
      <DripButton dripColor="rgba(59, 130, 246, 0.6)">Blue Drip</DripButton>
      <DripButton dripColor="rgba(34, 197, 94, 0.6)">Green Drip</DripButton>
      <DripButton dripColor="rgba(239, 68, 68, 0.6)" variant="destructive">
        Red Drip
      </DripButton>
      <DripButton dripColor="rgba(168, 85, 247, 0.6)">Purple Drip</DripButton>
      <DripButton dripColor="rgba(251, 191, 36, 0.6)">Yellow Drip</DripButton>
    </div>
  ),
};
