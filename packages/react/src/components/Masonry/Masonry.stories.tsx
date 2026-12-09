import { Markdown } from '@storybook/addon-docs/blocks';
import { Meta, StoryObj } from '@storybook/react-vite';

import requirements from './Masonry.stories.requirements.md?raw';
import { Masonry } from '.';

import { DocsPage } from '../../../.storybook/components/DocsPage';

const HEIGHTS = [120, 72, 160, 88, 136, 104, 176, 64, 144, 96, 128, 80];

const items = HEIGHTS.map((height, index) => (
  <div
    key={index}
    className="body100"
    style={{
      alignItems: 'flex-end',
      background: 'var(--es-mono-a-a75)',
      borderRadius: 8,
      display: 'flex',
      height,
      padding: 16,
    }}
  >
    {index + 1}
  </div>
));

const meta: Meta<typeof Masonry> = {
  tags: ['autodocs'],
  component: Masonry,
  parameters: {
    references: ['Masonry'],
    docs: {
      page: () => (
        <DocsPage>
          <Markdown>{requirements}</Markdown>
        </DocsPage>
      ),
    },
  },
  argTypes: {
    children: {
      table: {
        disable: true,
      },
    },
    columns: {
      control: { type: 'number' },
    },
    tolerance: {
      control: { type: 'text' },
    },
    gapX: {
      control: { type: 'number' },
    },
    gapY: {
      control: { type: 'number' },
    },
  },
  args: {
    columns: 3,
    gapX: 16,
    gapY: 12,
  },
};

export default meta;

type Story = StoryObj<typeof Masonry>;

export const Demo: Story = {
  render: (args) => <Masonry {...args}>{items}</Masonry>,
};

export const Columns: Story = {
  render: () => (
    <div className="flex flex-col gap-y-32">
      {[2, 3, 4].map((columns) => (
        <Masonry key={columns} columns={columns} gapX={16} gapY={12}>
          {items}
        </Masonry>
      ))}
    </div>
  ),
};

export const GapUtilities: Story = {
  render: () => (
    <Masonry className="gap-x-16 gap-y-12 md:gap-x-24" columns={3}>
      {items}
    </Masonry>
  ),
};
