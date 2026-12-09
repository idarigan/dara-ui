import type { Meta, StoryObj } from "@storybook/react";
import { EmptyState } from "./EmptyState";
import { Button } from "../Button/Button";

const meta = {
  title: "Components/EmptyState",
  component: EmptyState,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["noResults", "notFound", "empty", "error"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    fullPage: { control: "boolean" },
  },
  args: {
    variant: "noResults",
    size: "md",
    fullPage: false,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoResults: Story = {
  args: { query: "glassmorphism", onClear: () => {} },
};

export const NotFound: Story = {
  args: { variant: "notFound", size: "lg" },
};

export const Empty: Story = {
  args: { variant: "empty" },
};

export const ErrorState: Story = {
  args: { variant: "error", onRetry: () => {} },
};

export const CustomActions: Story = {
  args: {
    variant: "empty",
    title: "No drafts yet",
    description: "Start writing and your drafts will be saved here.",
    actions: <Button variant="primary">New draft</Button>,
  },
};
