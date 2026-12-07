import type { Meta, StoryObj } from "@storybook/react";
import { PostHeader } from "./PostHeader";
import { Breadcrumbs } from "../Breadcrumbs/Breadcrumbs";

const meta = {
  title: "Components/PostHeader",
  component: PostHeader,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    layout: {
      control: "select",
      options: ["stacked", "overlay"],
    },
    align: {
      control: "select",
      options: ["start", "center"],
    },
    parallax: { control: "boolean" },
    parallaxStrength: { control: "number" },
    gradientTitle: { control: "boolean" },
  },
  args: {
    title: "Building a glass interface for the digital archive",
    excerpt:
      "A walk through the tokens, the blur and the glow that make a dark reading experience feel calm.",
    category: "Design",
    categoryHref: "#",
    tags: ["glass", { label: "typography", href: "#" }, "dark mode"],
    author: {
      name: "Dara Rahimi",
      role: "Design lead",
      avatar: "https://i.pravatar.cc/150?img=5",
      href: "#",
    },
    date: new Date("2026-03-14"),
    updated: new Date("2026-04-02"),
    readTime: 8,
    views: 12840,
    coverImage: "https://picsum.photos/seed/post-header/1400/600",
    layout: "stacked",
    align: "start",
    parallax: true,
    parallaxStrength: 60,
    gradientTitle: false,
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-4xl pb-40">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PostHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithBreadcrumbs: Story = {
  args: {
    breadcrumbs: (
      <Breadcrumbs
        items={[
          { label: "Home", href: "#" },
          { label: "Blog", href: "#" },
          { label: "Design" },
        ]}
      />
    ),
  },
};

export const Overlay: Story = {
  args: { layout: "overlay", gradientTitle: true },
};

export const Centered: Story = {
  args: { align: "center", gradientTitle: true },
};

export const WithoutCover: Story = {
  args: { coverImage: undefined },
};
