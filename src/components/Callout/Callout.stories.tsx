import type { Meta, StoryObj } from "@storybook/react";
import { Callout } from "./Callout";

const meta = {
  title: "Components/Callout",
  component: Callout,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "tip", "warning", "danger"],
    },
    glow: { control: "boolean" },
  },
  args: {
    variant: "info",
    glow: false,
    children: "Glass surfaces keep long reading comfortable in the dark.",
  },
  decorators: [
    (Story) => (
      <div className="w-[480px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Callout variant="info">
        Dara UI ships three themes out of the box.
      </Callout>
      <Callout variant="tip">Use the glow prop sparingly for emphasis.</Callout>
      <Callout variant="warning">
        Blur is expensive on very large layers.
      </Callout>
      <Callout variant="danger">
        Never put secrets in a public component.
      </Callout>
    </div>
  ),
};

export const CustomTitle: Story = {
  args: { title: "Heads up", variant: "warning", glow: true },
};

export const WithoutTitle: Story = {
  args: { title: false, variant: "tip" },
};
