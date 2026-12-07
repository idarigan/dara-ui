import type { Meta, StoryObj } from "@storybook/react";
import { Blockquote } from "./Blockquote";

const meta = {
  title: "Components/Blockquote",
  component: Blockquote,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "pull"],
    },
  },
  args: {
    variant: "default",
    children: "The dark is not to be feared - it is to be archived.",
    author: "Dara",
    source: "Jedi Archives",
  },
  decorators: [
    (Story) => (
      <div className="w-[560px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Blockquote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Pull: Story = {
  args: { variant: "pull" },
};

export const WithAvatar: Story = {
  args: { avatar: "https://i.pravatar.cc/150?img=5" },
};
