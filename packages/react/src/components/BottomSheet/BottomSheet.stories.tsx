import { useId, useState } from 'react';

import { Meta, StoryContext, StoryObj } from '@storybook/react-vite';

import { BottomSheet } from './BottomSheet';

import { Button } from '../Button';
import { DialogActions, DialogContent, DialogTitle } from '../Dialog';

const getOpenButtonText = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'en' ? 'Open' : 'Открыть';
};

const getHeadingText = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'en' ? 'Heading' : 'Заголовок';
};

const getCancelButtonText = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'en' ? 'Cancel' : 'Отмена';
};

const getCreateButtonText = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'en' ? 'Create' : 'Создать';
};

const meta: Meta<typeof BottomSheet> = {
  tags: ['autodocs'],
  component: BottomSheet,
  parameters: {
    references: ['BottomSheet'],
  },
  argTypes: {
    snapPoints: {
      control: { type: 'object' },
    },
    align: {
      options: ['flex-end', 'stretch'],
      control: { type: 'select' },
    },
    maxWidth: {
      control: { type: 'text' },
    },
    hideBackdrop: {
      control: {
        type: 'boolean',
      },
    },
  },
  args: {
    snapPoints: [
      {
        point: '60vh',
        dragThresholds: { up: '15vh', down: '15vh' },
        activeWhen: { screen: { minHeight: 400 }, paperOverflow: true },
      },
      { point: '100vh', dragThresholds: { up: '0px', down: '15vh' } },
    ],
    align: 'flex-end',
  },
};

export default meta;

type Story = StoryObj<typeof BottomSheet>;

export const Demo: Story = {
  render: function Render(args, context) {
    const titleId = useId();
    const [isOpen, setOpen] = useState(false);

    const onOpen = () => {
      setOpen(true);
    };

    const onClose = () => {
      setOpen(false);
    };

    return (
      <>
        <Button color="primary" variant="contained" onClick={onOpen}>
          {getOpenButtonText(context)}
        </Button>
        <BottomSheet aria-labelledby={titleId} {...args} open={isOpen} onClose={onClose}>
          <DialogTitle sticky>
            <span id={titleId}>{getHeadingText(context)}</span>
          </DialogTitle>
          <DialogContent>
            <div className="body200">
              Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
              quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet
              fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
              consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
              dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
              Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
              quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet
              fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
              consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
              dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
              Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
              quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet
              fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
              consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
              dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
              Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
              quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet
              fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
              consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
              dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
              Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
              quam.
            </div>
          </DialogContent>
          <DialogActions sticky>
            <Button color="mono-a" size="500" variant="outlined" onClick={onClose}>
              {getCancelButtonText(context)}
            </Button>
            <Button color="primary" size="500" variant="contained">
              {getCreateButtonText(context)}
            </Button>
          </DialogActions>
        </BottomSheet>
      </>
    );
  },
};
