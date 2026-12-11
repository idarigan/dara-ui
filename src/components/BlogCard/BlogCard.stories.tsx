import type { Meta, StoryObj } from "@storybook/react";
import { BlogCard } from "./BlogCard";

const meta = {
  title: "Components/BlogCard",
  component: BlogCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    glow: {
      control: "select",
      options: ["none", "primary", "secondary", "accent"],
    },
    showCategory: { control: "boolean" },
    showAuthor: { control: "boolean" },
    showReadTime: { control: "boolean" },
    readTime: { control: "number" },
  },
  args: {
    title: "The Future of Glassmorphism in UI Design",
    excerpt:
      "Explore how glassmorphism is evolving and why it's becoming the go-to aesthetic for modern interfaces.",
    coverImage: "https://picsum.photos/seed/glassmorphism/400/250",
    author: "Jane Doe",
    authorAvatar: "https://i.pravatar.cc/150?img=1",
    date: new Date("2024-11-15"),
    readTime: 5,
    category: "Design",
    tags: ["design", "tutorial"],
    link: "#",
    glow: "none",
    showCategory: true,
    showAuthor: true,
    showReadTime: true,
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BlogCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithGlow: Story = {
  args: { glow: "primary" },
};

export const Minimal: Story = {
  args: {
    showCategory: false,
    showAuthor: false,
    showReadTime: false,
    tags: [],
    link: undefined,
  },
};

export const BrokenImage: Story = {
  args: { coverImage: "https://invalid.example/missing.jpg" },
};
