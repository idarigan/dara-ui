import type { Meta, StoryObj } from "@storybook/react";
import { ShareBar } from "./ShareBar";
import { ToastProvider } from "../Toast";

const meta = {
  title: "Components/ShareBar",
  component: ShareBar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    layout: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    variant: {
      control: "select",
      options: ["glass", "ghost", "solid", "outline"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    showLabels: { control: "boolean" },
  },
  args: {
    url: "https://dara-ui.dev/blog/glass-interface",
    title: "Building a glass interface",
    layout: "horizontal",
    variant: "glass",
    size: "md",
    showLabels: false,
  },
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof ShareBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLabels: Story = {
  args: { showLabels: true },
};

export const Vertical: Story = {
  args: { layout: "vertical" },
};

export const WithNativeShare: Story = {
  args: { platforms: ["native", "x", "copy"] },
};
