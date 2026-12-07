import type { Meta, StoryObj } from "@storybook/react";
import { Breadcrumbs } from "./Breadcrumbs";
import { HomeIcon } from "../Icons";

const meta = {
  title: "Components/Breadcrumbs",
  component: Breadcrumbs,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["plain", "glass"],
    },
    size: {
      control: "select",
      options: ["sm", "md"],
    },
    maxItems: { control: "number" },
  },
  args: {
    variant: "plain",
    size: "md",
    maxItems: 0,
    items: [
      { label: "Home", href: "#", icon: <HomeIcon className="h-4 w-4" /> },
      { label: "Blog", href: "#" },
      { label: "Design", href: "#" },
      { label: "Building a glass interface" },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Glass: Story = {
  args: { variant: "glass" },
};

export const Collapsed: Story = {
  args: {
    maxItems: 3,
    items: [
      { label: "Home", href: "#" },
      { label: "Docs", href: "#" },
      { label: "Guides", href: "#" },
      { label: "Theming", href: "#" },
      { label: "Custom themes" },
    ],
  },
};

export const CustomSeparator: Story = {
  args: { separator: "/" },
};
