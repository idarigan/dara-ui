import type { Meta, StoryObj } from "@storybook/react";
import { AuthorCard } from "./AuthorCard";

const meta = {
  title: "Components/AuthorCard",
  component: AuthorCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    layout: {
      control: "select",
      options: ["card", "inline", "compact"],
    },
    glow: {
      control: "select",
      options: ["none", "primary", "secondary", "accent"],
    },
    showFollow: { control: "boolean" },
  },
  args: {
    name: "Dara Rahimi",
    role: "Design lead",
    avatar: "https://i.pravatar.cc/200?img=5",
    bio: "Building futuristic interfaces one glass card at a time. Archivist of the digital snowstorm.",
    href: "#",
    posts: 42,
    followers: 12800,
    links: [
      { url: "https://github.com/idarigan" },
      { url: "https://x.com/dara" },
      { url: "https://linkedin.com/in/dara" },
      { url: "https://dara-ui.dev" },
      { url: "mailto:hello@dara-ui.dev" },
    ],
    layout: "card",
    glow: "none",
    showFollow: true,
  },
  decorators: [
    (Story) => (
      <div className="w-[420px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AuthorCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Inline: Story = {
  args: { layout: "inline" },
};

export const Compact: Story = {
  args: { layout: "compact" },
};

export const Glow: Story = {
  args: { glow: "primary" },
};
