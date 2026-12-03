import { Markdown } from '@storybook/addon-docs/blocks';
import { Meta, StoryObj } from '@storybook/react-vite';

import requirements from './FormatDate.stories.requirements.md?raw';
import { FormatDate } from '.';

import { DocsPage } from '../../../.storybook/components/DocsPage';

const meta: Meta<typeof FormatDate> = {
  tags: ['autodocs'],
  component: FormatDate,
  argTypes: {
    children: {
      control: { type: 'date' },
    },
    formatString: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    children: '2021-01-30T13:00:00.000Z',
    format: 'fullDateTime',
  },
  parameters: {
    references: ['DateAdapterProvider', 'FormatDate'],
    docs: {
      page: () => (
        <DocsPage>
          <Markdown>{requirements}</Markdown>
        </DocsPage>
      ),
    },
  },
};

export default meta;

type Story = StoryObj<typeof FormatDate>;

export const Demo: Story = {
  render: (args) => {
    return <FormatDate {...args} />;
  },
};
