import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Dropdown from './Dropdown';

const listBoxOptions = [
  {id: 1, type: 'type'},
  {id: 2, type: 'name'},
  {id: 3, type: 'size'},
]

const meta = {
  title: 'shared/Dropdown',
  component: Dropdown,
  parameters: {layout: 'centered'},
  tags: ['autodocs'],
  args: {
    listboxOptions: listBoxOptions,
    title: 'List box'
  },
} satisfies Meta<typeof Dropdown>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {}