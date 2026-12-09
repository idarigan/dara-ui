import type { Meta, StoryObj } from "@storybook/react";
import { ReactionBar } from "./ReactionBar";

const meta = {
  title: "Components/ReactionBar",
  component: ReactionBar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    allowMultiple: { control: "boolean" },
    showAdd: { control: "boolean" },
  },
  args: {
    size: "md",
    allowMultiple: true,
    showAdd: true,
    defaultReactions: [
      { id: "like", emoji: "👍", count: 128, reacted: true },
      { id: "love", emoji: "❤️", count: 54 },
      { id: "fire", emoji: "🔥", count: 1280 },
    ],
  },
} satisfies Meta<typeof ReactionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SingleChoice: Story = {
  args: { allowMultiple: false },
};

export const Empty: Story = {
  args: { defaultReactions: [] },
};

export const Small: Story = {
  args: { size: "sm" },
};
