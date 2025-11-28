import type { Meta, StoryObj } from '@storybook/react';
import { Bubble } from './bubble';

const meta = {
  title: 'Rich/Bubble',
  component: Bubble,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    mainText: {
      control: 'text',
    },
    subContent: {
      control: 'text',
    },
    color: {
      control: 'color',
    },
  },
} satisfies Meta<typeof Bubble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleState: Story = {
  args: {
    mainText: 'Click Me',
    subContent: '👆',
    color: 'hsl(var(--primary))',
    size: 'md',
  },
};

export const TwoStates: Story = {
  args: {
    states: [
      {
        mainText: 'Like',
        subContent: '👍',
        color: '#3b82f6',
      },
      {
        mainText: 'Love',
        subContent: '❤️',
        color: '#ef4444',
      },
    ],
    size: 'md',
  },
};

export const ThreeStates: Story = {
  args: {
    states: [
      {
        mainText: 'Good',
        subContent: '😊',
        color: '#10b981',
      },
      {
        mainText: 'Better',
        subContent: '😃',
        color: '#3b82f6',
      },
      {
        mainText: 'Best',
        subContent: '🤩',
        color: '#8b5cf6',
      },
    ],
    size: 'md',
  },
};

export const MoodTracker: Story = {
  args: {
    states: [
      {
        mainText: 'Happy',
        subContent: '😊',
        color: '#fbbf24',
      },
      {
        mainText: 'Sad',
        subContent: '😢',
        color: '#60a5fa',
      },
      {
        mainText: 'Angry',
        subContent: '😠',
        color: '#ef4444',
      },
    ],
    size: 'lg',
  },
};

export const SmallSize: Story = {
  args: {
    mainText: 'Hi',
    subContent: '👋',
    color: '#ec4899',
    size: 'sm',
  },
};

export const LargeSize: Story = {
  args: {
    mainText: 'Welcome',
    subContent: '🎉',
    color: '#8b5cf6',
    size: 'lg',
  },
};

export const WithIcon: Story = {
  args: {
    mainText: 'Save',
    subContent: '💾',
    color: '#10b981',
    size: 'md',
  },
};

export const ColorVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Bubble mainText="Primary" color="hsl(var(--primary))" size="md" />
      <Bubble mainText="Positive" color="hsl(var(--positive))" size="md" />
      <Bubble mainText="Negative" color="hsl(var(--negative))" size="md" />
      <Bubble mainText="Warning" color="hsl(var(--warning))" size="md" />
      <Bubble mainText="Tertiary" color="hsl(var(--tertiary))" size="md" />
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-8">
      <Bubble mainText="Small" subContent="📦" size="sm" color="#3b82f6" />
      <Bubble mainText="Medium" subContent="📦" size="md" color="#3b82f6" />
      <Bubble mainText="Large" subContent="📦" size="lg" color="#3b82f6" />
    </div>
  ),
};

export const InteractionDemo: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-4">Click to toggle</h3>
        <Bubble
          mainText="Toggle"
          subContent="💡"
          color="#f59e0b"
          size="md"
        />
      </div>

      <div className="text-center">
        <h3 className="text-lg font-semibold mb-4">Click to cycle states (with X button)</h3>
        <Bubble
          states={[
            { mainText: 'Start', subContent: '▶️', color: '#10b981' },
            { mainText: 'Pause', subContent: '⏸️', color: '#f59e0b' },
            { mainText: 'Stop', subContent: '⏹️', color: '#ef4444' },
          ]}
          size="md"
        />
      </div>
    </div>
  ),
};

export const StatusIndicator: Story = {
  args: {
    states: [
      {
        mainText: 'Online',
        subContent: '🟢',
        color: '#10b981',
      },
      {
        mainText: 'Away',
        subContent: '🟡',
        color: '#f59e0b',
      },
      {
        mainText: 'Offline',
        subContent: '🔴',
        color: '#6b7280',
      },
    ],
    size: 'sm',
  },
};

export const RatingSystem: Story = {
  render: () => (
    <div className="flex gap-4">
      <Bubble
        states={[
          { mainText: '1', subContent: '⭐', color: '#ef4444' },
        ]}
        size="sm"
      />
      <Bubble
        states={[
          { mainText: '2', subContent: '⭐⭐', color: '#f59e0b' },
        ]}
        size="sm"
      />
      <Bubble
        states={[
          { mainText: '3', subContent: '⭐⭐⭐', color: '#fbbf24' },
        ]}
        size="sm"
      />
      <Bubble
        states={[
          { mainText: '4', subContent: '⭐⭐⭐⭐', color: '#84cc16' },
        ]}
        size="sm"
      />
      <Bubble
        states={[
          { mainText: '5', subContent: '⭐⭐⭐⭐⭐', color: '#10b981' },
        ]}
        size="sm"
      />
    </div>
  ),
};
