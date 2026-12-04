import { Meta, StoryObj } from '@storybook/react-vite';

import { CrossLine } from '.';

const meta: Meta<typeof CrossLine> = {
  tags: ['autodocs'],
  component: CrossLine,
  parameters: {
    references: ['CrossLine'],
  },
  args: {
    children: '9 000 ₽',
  },
};

export default meta;

type Story = StoryObj<typeof CrossLine>;

export const Demo: Story = {
  render: (args) => (
    <CrossLine {...args}>
      <span className="body100">{args.children}</span>
    </CrossLine>
  ),
};
