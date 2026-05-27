import type { Meta, StoryObj } from '@storybook/react';

import PlaceholderCard from './PlaceholderCard';

const meta: Meta<typeof PlaceholderCard> = {
  title: 'UI/PlaceholderCard',
  component: PlaceholderCard,
};

export default meta;

type Story = StoryObj<typeof PlaceholderCard>;

export const RedCard: Story = {
  args: {
    title: 'UNO',
    label: '+2',
    color: 'red',
  },
};

export const BlueCard: Story = {
  args: {
    title: 'Reverse',
    label: 'Blue',
    color: 'blue',
  },
};
