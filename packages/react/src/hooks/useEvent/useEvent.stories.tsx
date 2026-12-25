import { useState } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';

import { useEvent } from './useEvent';

import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';

const meta: Meta = {
  tags: ['autodocs'],
  title: 'Hooks/useEvent',
  parameters: {
    references: ['useEvent'],
  },
};

export default meta;

type Story = StoryObj;

const Chat = ({ count, onClick }: { count: number; onClick: () => void }) => {
  return (
    <Button color="primary" style={{ width: '220px' }} onClick={onClick}>
      Click {!!count && count}
    </Button>
  );
};

export const Demo: Story = {
  render: function Render() {
    const [message, setMessage] = useState('');
    const [text, setText] = useState('');
    const [count, setCount] = useState(0);

    const onChatClick = useEvent(() => {
      setMessage(text);
      setCount(count + 1);
    });

    return (
      <>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <TextField
            fullWidth
            label="Value"
            size="500"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <Chat count={count} onClick={onChatClick} />
        </div>
        <div style={{ margin: '8px' }}>Text: {text}</div>
        <div style={{ margin: '8px' }}>Message: {message}</div>
      </>
    );
  },
};
