import { Meta, StoryObj } from '@storybook/react-vite';

import { useImageHover } from './useImageHover';

type Args = { reset?: number };

const meta: Meta = {
  tags: ['autodocs'],
  title: 'Hooks/useImageHover',
  parameters: {
    references: ['useImageHover'],
  },
  argTypes: {
    reset: {
      control: {
        type: 'number',
      },
    },
  },
};

export default meta;

type Story = StoryObj<Args>;

const IMAGES = ['./swiper/1.webp', './swiper/2.webp', './swiper/3.webp', './swiper/4.webp'];

export const Demo: Story = {
  render: function Render(args) {
    const { index, onMouseMove, onMouseLeave } = useImageHover<HTMLDivElement>(IMAGES.length, {
      reset: args.reset,
    });

    return (
      <div className="flex flex-col gap-16" style={{ maxWidth: '400px' }}>
        <div
          style={{ position: 'relative', overflow: 'hidden', borderRadius: '8px', aspectRatio: '4 / 3' }}
          onMouseLeave={onMouseLeave}
          onMouseMove={onMouseMove}
        >
          <img
            alt=""
            src={IMAGES[index]}
            style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div className="body100">Move the pointer across the card to preview the images. Current index: {index}.</div>
      </div>
    );
  },
};
