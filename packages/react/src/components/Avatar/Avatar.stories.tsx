import { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from '.';

import { IconAccountFillW500Lc, IconAccountRoundedFillW500Lc } from '../../icons';

const meta: Meta<typeof Avatar> = {
  tags: ['autodocs'],
  component: Avatar,
  parameters: {
    references: ['Avatar'],
  },
  argTypes: {
    children: {
      control: {
        type: 'text',
      },
    },
    variant: {
      control: {
        type: 'select',
      },
    },
  },
  args: {
    src: './avatar/6.webp',
    size: 40,
    variant: 'square',
    outlined: false,
  },
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Demo: Story = {
  args: {
    children: 'НФ',
    outlined: true,
  },
  render: ({ children, src, ...args }) => {
    return (
      <div className="flex flex-col gap-12">
        <Avatar src={src} {...args}>
          {children}
        </Avatar>
        <Avatar {...args}>{children}</Avatar>
        <Avatar {...args}>
          {args.variant === 'circle' ? <IconAccountRoundedFillW500Lc /> : <IconAccountFillW500Lc />}
        </Avatar>
      </div>
    );
  },
};
