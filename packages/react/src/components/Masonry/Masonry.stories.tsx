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
  tags: ['autodocs', 'experimental'],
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
    gapX: 8,
    gapY: 8,
  },
};

export default meta;

type Story = StoryObj<typeof Masonry>;

export const Demo: Story = {
  render: (args) => <Masonry {...args}>{items}</Masonry>,
};
