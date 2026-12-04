import { KeyboardEvent, useRef } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';

import { useInputBlink } from './useInputBlink';

import { TextField } from '../../components/TextField';

const meta: Meta = {
  tags: ['autodocs'],
  title: 'Hooks/useInputBlink',
  parameters: {
    references: ['useInputBlink'],
  },
};

export default meta;

type Story = StoryObj;

export const Demo: Story = {
  render: function Render() {
    const ref = useRef<HTMLInputElement | null>(null);
    const blink = useInputBlink(ref);

    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key.length === 1 && !/^\d$/.test(event.key)) {
        event.preventDefault();
        blink();
      }
    };

    return <TextField inputRef={ref} label="Digits only" onKeyDown={onKeyDown} />;
  },
};
