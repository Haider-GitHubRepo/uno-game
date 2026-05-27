import type { Meta, StoryObj } from '@storybook/react';

import Container from './Container';

const meta: Meta<typeof Container> = {
  title: 'UI/Container',
  component: Container,
};

export default meta;

type Story = StoryObj<typeof Container>;

export const Default: Story = {
  render: (args) => (
    <Container {...args} className="rounded-[32px] border border-slate-700 bg-slate-950/90">
      <div className="space-y-4 p-6 text-slate-100">
        <h2 className="text-2xl font-semibold">Layout container</h2>
        <p className="text-slate-300">
          This layout wrapper demonstrates padding, max width, and responsive spacing.
        </p>
      </div>
    </Container>
  ),
};
