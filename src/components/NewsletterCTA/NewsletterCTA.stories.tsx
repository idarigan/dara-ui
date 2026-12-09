import type { Meta, StoryObj } from "@storybook/react";
import { NewsletterCTA } from "./NewsletterCTA";

const meta = {
  title: "Components/NewsletterCTA",
  component: NewsletterCTA,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["card", "inline"],
    },
    glow: { control: "boolean" },
  },
  args: {
    variant: "card",
    glow: true,
    onSubscribe: () => new Promise((resolve) => setTimeout(resolve, 900)),
  },
  decorators: [
    (Story) => (
      <div className="w-[640px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NewsletterCTA>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Inline: Story = {
  args: { variant: "inline" },
};

export const FailingRequest: Story = {
  args: {
    onSubscribe: () =>
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("fail")), 700),
      ),
  },
};
