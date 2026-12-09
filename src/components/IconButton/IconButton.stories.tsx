import type { Meta, StoryObj } from "@storybook/react";
import { IconButton, Toggle } from "./IconButton";
import { BookmarkIcon, HeartIcon, ShareIcon } from "../Icons";

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["glass", "ghost", "solid", "outline"],
    },
    color: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "accent",
        "success",
        "danger",
        "warning",
      ],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    shape: {
      control: "select",
      options: ["circle", "rounded"],
    },
    glow: { control: "boolean" },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    icon: <ShareIcon />,
    label: "Share",
    variant: "glass",
    color: "primary",
    size: "md",
    shape: "circle",
    glow: false,
    loading: false,
    disabled: false,
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LikeToggle: Story = {
  render: () => (
    <IconButton
      toggle
      glow
      color="accent"
      icon={<HeartIcon />}
      activeIcon={<HeartIcon filled />}
      label="Like"
      count={128}
    />
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(["glass", "ghost", "solid", "outline"] as const).map((variant) => (
        <Toggle
          key={variant}
          variant={variant}
          icon={<BookmarkIcon />}
          activeIcon={<BookmarkIcon filled />}
          label={variant}
        />
      ))}
    </div>
  ),
};

export const WithText: Story = {
  render: () => (
    <Toggle
      color="secondary"
      icon={<BookmarkIcon />}
      activeIcon={<BookmarkIcon filled />}
    >
      Save
    </Toggle>
  ),
};
