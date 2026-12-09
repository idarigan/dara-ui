import type { Meta, StoryObj } from "@storybook/react";
import { PostNav } from "./PostNav";

const meta = {
  title: "Components/PostNav",
  component: PostNav,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  args: {
    previous: {
      title: "Designing calm dark interfaces",
      href: "#",
      excerpt: "Contrast, glow and quiet motion.",
      coverImage: "https://picsum.photos/seed/prev/200/200",
    },
    next: {
      title: "A field guide to glassmorphism",
      href: "#",
      excerpt: "When blur helps and when it hurts.",
      coverImage: "https://picsum.photos/seed/next/200/200",
    },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-4xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PostNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OnlyNext: Story = {
  args: { previous: undefined },
};

export const WithRelated: Story = {
  args: {
    related: [
      {
        title: "Building a design system from scratch",
        excerpt: "From tokens to components.",
        coverImage: "https://picsum.photos/seed/rel1/400/250",
        category: "Development",
        link: "#",
        readTime: 8,
      },
      {
        title: "Mastering 3D hover effects",
        excerpt: "Smooth tilt for cards and images.",
        coverImage: "https://picsum.photos/seed/rel2/400/250",
        category: "React",
        link: "#",
        readTime: 6,
      },
      {
        title: "The art of cyberpunk aesthetics",
        excerpt: "Neon, grain and gothic details.",
        coverImage: "https://picsum.photos/seed/rel3/400/250",
        category: "Aesthetics",
        link: "#",
        readTime: 5,
      },
    ],
  },
};
