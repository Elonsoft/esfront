import { createBreakpoints } from '@esfront/utils';
import { Meta, StoryObj } from '@storybook/react-vite';

import { useMediaQuery } from './useMediaQuery';

const breakpoints = createBreakpoints({
  sm: 640,
  lg: 1280,
});

const meta: Meta = {
  tags: ['autodocs'],
  title: 'Hooks/useMediaQuery',
  parameters: {
    references: ['useMediaQuery'],
  },
};

export default meta;

type Story = StoryObj;

const QUERIES = [
  breakpoints.up('sm'),
  breakpoints.up('lg'),
  breakpoints.down('lg'),
  breakpoints.between('sm', 'lg'),
  breakpoints.only('sm'),
  '(hover: none) and (pointer: coarse)',
];

const Query = ({ query }: { query: string }) => {
  const matches = useMediaQuery(query);

  return (
    <div>
      <code>{query}</code> is <b>{String(matches)}</b>.
    </div>
  );
};

export const Demo: Story = {
  render: function Render() {
    return (
      <div className="body100 flex flex-col">
        {QUERIES.map((query) => (
          <Query key={query} query={query} />
        ))}
      </div>
    );
  },
};
