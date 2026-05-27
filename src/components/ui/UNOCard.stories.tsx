import type { Meta, StoryObj } from '@storybook/react';

import UNOCard from './UNOCard';

const meta: Meta<typeof UNOCard> = {
  title: 'UI/UNOCard',
  component: UNOCard,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof UNOCard>;

export const NumberBlue: Story = {
  args: {
    variant: 'number',
    color: 'blue',
    number: 5,
  },
};

export const ReverseRed: Story = {
  args: {
    variant: 'reverse',
    color: 'red',
  },
};

export const SkipGreen: Story = {
  args: {
    variant: 'skip',
    color: 'green',
  },
};

export const DrawTwoYellow: Story = {
  args: {
    variant: 'drawTwo',
    color: 'yellow',
  },
};

export const WildCard: Story = {
  args: {
    variant: 'wild',
  },
};

export const AllStyles: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <UNOCard variant="number" color="blue" number={7} />
      <UNOCard variant="reverse" color="red" />
      <UNOCard variant="skip" color="green" />
      <UNOCard variant="drawTwo" color="yellow" />
      <UNOCard variant="wild" />
    </div>
  ),
};
