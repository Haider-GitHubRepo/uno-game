import type { Meta, StoryObj } from '@storybook/react';

import Card from './Card';

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: (args) => (
    <Card {...args}>
      <h3 className="text-xl font-semibold text-slate-100">UNO card design</h3>
      <p className="mt-3 text-slate-300">
        This card component is ready for interface and game preview use cases.
      </p>
    </Card>
  ),
};
