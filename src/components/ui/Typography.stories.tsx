import type { Meta, StoryObj } from '@storybook/react';

import Typography from './Typography';

const meta: Meta<typeof Typography> = {
  title: 'UI/Typography',
  component: Typography,
};

export default meta;

type Story = StoryObj<typeof Typography>;

export const Headings: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography variant="h1">Uno platform heading</Typography>
      <Typography variant="h2">Storybook typography preview</Typography>
      <Typography variant="h3">Scalable design system</Typography>
      <Typography variant="body">
        This is a body text sample for the UNO layout and story showcase.
      </Typography>
      <Typography variant="label">Label text</Typography>
    </div>
  ),
};
