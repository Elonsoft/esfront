import { ComponentProps } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';

import { OverlayScrollbars } from './OverlayScrollbars';

type Args = ComponentProps<typeof OverlayScrollbars>;

const meta: Meta<Args> = {
  tags: ['autodocs'],
  component: OverlayScrollbars,
  parameters: {
    references: ['OverlayScrollbars'],
  },
  argTypes: {
    options: {
      table: {
        disable: true,
      },
    },
    events: {
      table: {
        disable: true,
      },
    },
    color: {
      control: { type: 'select' },
      options: ['mono-a', 'mono-b', 'white', 'black'],
    },
  },
  args: {
    color: 'mono-a',
  },
};

export default meta;

type Story = StoryObj<Args>;

export const Demo: Story = {
  render: (args) => {
    const isLightColor = args.color === 'white';

    return (
      <OverlayScrollbars
        {...args}
        style={{
          width: '240px',
          height: '180px',
          border: '1px solid var(--es-mono-a-a150)',
          borderRadius: '8px',
          backgroundColor: isLightColor ? 'var(--es-mono-a-a900)' : 'var(--es-surface-100)',
          color: isLightColor ? 'var(--es-white-a900)' : 'var(--es-mono-a-a900)',
        }}
      >
        <div style={{ display: 'grid', gap: '8px', padding: '12px' }}>
          {Array.from({ length: 20 }, (_, index) => (
            <div key={index}>Scrollable content line {index + 1}</div>
          ))}
        </div>
      </OverlayScrollbars>
    );
  },
};
