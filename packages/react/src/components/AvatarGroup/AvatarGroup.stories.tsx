import { Meta, StoryObj } from '@storybook/react-vite';

import { AvatarGroup } from '.';

import { Avatar } from '../Avatar';
import { Button } from '../Button';
import { Tooltip } from '../Tooltip';

const meta: Meta<typeof AvatarGroup> = {
  tags: ['autodocs'],
  component: AvatarGroup,
  parameters: {
    references: ['AvatarGroup'],
  },
};

export default meta;

type Story = StoryObj<typeof AvatarGroup>;

export const Demo: Story = {
  render: (args) => {
    return (
      <AvatarGroup cutoutWidth={args.cutoutWidth} direction={args.direction} size={args.size} spacing={args.spacing}>
        <Avatar alt="John Sharp" src="./avatar/1.webp" />
        <Avatar alt="John Sharp" src="./avatar/2.webp" />
        <Avatar alt="John Sharp" src="./avatar/3.webp" />
        <Avatar alt="John Sharp" src="./avatar/4.webp" />
        <Avatar alt="John Sharp" src="./avatar/5.webp" />
      </AvatarGroup>
    );
  },
};

/** We can use `AvatarGroup` not only with the `Avatar` component. */
export const Children: Story = {
  render: () => {
    return (
      <AvatarGroup cutoutWidth={5} size={56} spacing={-20}>
        <Tooltip arrow placement="top" title="John Sharp">
          <Avatar alt="John Sharp" src="./avatar/1.webp" />
        </Tooltip>
        <Tooltip arrow placement="top" title="Sharp John">
          <Avatar alt="Sharp John" src="./avatar/2.webp" />
        </Tooltip>
        <Tooltip arrow placement="top" title="John Sharp">
          <Avatar alt="John Sharp" src="./avatar/3.webp" />
        </Tooltip>
        <Tooltip arrow placement="top" title="Sharp John">
          <Avatar alt="Sharp John" src="./avatar/4.webp" />
        </Tooltip>
        <Tooltip arrow placement="top" title="John Sharp">
          <Avatar alt="John Sharp" src="./avatar/5.webp" />
        </Tooltip>
        <Button color="tertiary" size="700" variant="contained">
          +5
        </Button>
      </AvatarGroup>
    );
  },
};
