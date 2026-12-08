import { FormEvent, useEffect, useState } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';

import { useScrollToError } from './useScrollToError';

import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';

const meta: Meta = {
  tags: ['autodocs'],
  title: 'Hooks/useScrollToError',
  parameters: {
    references: ['useScrollToError'],
  },
};

export default meta;

type Story = StoryObj;

const FIELDS = Array.from({ length: 8 }, (_, index) => `Field ${index}`);

export const Demo: Story = {
  render: function Render() {
    const scrollToError = useScrollToError();

    const [values, setValues] = useState(FIELDS.map(() => ''));
    const [isErrorsVisible, setErrorsVisible] = useState(false);

    useEffect(() => {
      if (isErrorsVisible) {
        scrollToError();
      }
    }, [isErrorsVisible, scrollToError]);

    const onSubmit = (event: FormEvent) => {
      event.preventDefault();

      if (isErrorsVisible) {
        scrollToError();
      } else {
        setErrorsVisible(true);
      }
    };

    return (
      <form noValidate className="flex flex-col gap-16" style={{ maxWidth: '480px' }} onSubmit={onSubmit}>
        {FIELDS.map((label, index) => {
          const error = isErrorsVisible && !values[index];

          return (
            <TextField
              key={label}
              fullWidth
              required
              error={error}
              helperText={error ? 'This field is required' : undefined}
              label={label}
              value={values[index]}
              onChange={(event) => {
                setValues((prev) => prev.map((value, i) => (i === index ? event.target.value : value)));
              }}
            />
          );
        })}
        <Button color="primary" type="submit" variant="contained">
          Submit
        </Button>
      </form>
    );
  },
};
