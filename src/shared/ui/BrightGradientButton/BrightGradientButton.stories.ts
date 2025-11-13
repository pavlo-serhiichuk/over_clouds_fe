import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';
import BrightGradientButton from './BrightGradientButton';

const meta = {
  title: 'shared/BrightGradientButton',
  component: BrightGradientButton,
  parameters: {layout: 'centered'},
  tags: ['autodocs'],
  args: { onClick: () => fn() },
} satisfies Meta<typeof BrightGradientButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: '+ Upgrade Plan'
  },
}