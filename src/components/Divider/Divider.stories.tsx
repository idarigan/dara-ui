import type { Meta, StoryObj } from "@storybook/react";
import { Divider } from "./Divider";

const meta = {
  title: "Components/Divider",
  component: Divider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["solid", "dashed", "gradient", "glow", "dots"],
    },
    color: {
      control: "select",
      options: ["neutral", "primary", "secondary", "accent"],
    },
    spacing: {
      control: "select",
      options: ["none", "sm", "md", "lg"],
    },
    labelAlign: {
      control: "select",
      options: ["start", "center", "end"],
    },
  },
  args: {
    variant: "solid",
    color: "neutral",
    spacing: "md",
    labelAlign: "center",
  },
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div>
      {(["solid", "dashed", "gradient", "glow", "dots"] as const).map(
        (variant) => (
          <Divider key={variant} variant={variant} color="primary" />
        ),
      )}
    </div>
  ),
};

export const WithLabel: Story = {
  args: { label: "Continue reading", variant: "gradient", color: "primary" },
};

export const Vertical: Story = {
  render: () => (
    <div className="flex h-8 items-center text-sm text-[var(--color-text-secondary)]">
      <span>Design</span>
      <Divider orientation="vertical" spacing="md" />
      <span>8 min</span>
      <Divider orientation="vertical" spacing="md" />
      <span>12k views</span>
    </div>
  ),
};
