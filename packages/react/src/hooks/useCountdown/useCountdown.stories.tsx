import { useState } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';

import { useCountdown } from './useCountdown';

import { Button } from '../../components/Button';

const meta: Meta = {
  tags: ['autodocs'],
  title: 'Hooks/useCountdown',
  parameters: {
    references: ['useCountdown'],
  },
};

export default meta;

type Story = StoryObj;

export const Demo: Story = {
  render: function Render() {
    const [duration, setDuration] = useState(10);
    const [completed, setCompleted] = useState(false);

    const countdown = useCountdown({
      seconds: duration,
      onComplete: () => setCompleted(true),
    });

    return (
      <div className="flex flex-col gap-16" style={{ alignItems: 'flex-start' }}>
        <div className="body100">
          <div>seconds: {countdown.seconds}</div>
          <div>isRunning: {countdown.isRunning.toString()}</div>
          <div>completed: {completed.toString()}</div>
        </div>
        <label className="body100 flex items-center gap-8">
          Duration (seconds)
          <input
            min={0}
            type="number"
            value={duration}
            onChange={(event) => setDuration(Number(event.target.value) || 0)}
          />
        </label>
        <div className="flex gap-8">
          <Button
            color="primary"
            variant="contained"
            onClick={() => {
              setCompleted(false);
              countdown.start(duration);
            }}
          >
            Start
          </Button>
          <Button variant="outlined" onClick={countdown.stop}>
            Stop
          </Button>
          <Button
            variant="outlined"
            onClick={() => {
              setCompleted(false);
              countdown.reset();
            }}
          >
            Reset
          </Button>
        </div>
      </div>
    );
  },
};
