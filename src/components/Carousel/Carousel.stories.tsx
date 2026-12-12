import type { Meta, StoryObj } from "@storybook/react";
import { Carousel } from "./Carousel";
import { BlogCard } from "../BlogCard/BlogCard";

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["slides", "fade"],
    },
    autoPlay: { control: "number" },
    gap: { control: "number" },
    loop: { control: "boolean" },
    arrows: { control: "boolean" },
    dots: { control: "boolean" },
    pauseOnHover: { control: "boolean" },
  },
  args: {
    variant: "slides",
    autoPlay: 0,
    gap: 16,
    loop: true,
    arrows: true,
    dots: true,
    pauseOnHover: true,
    children: null,
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

const posts = Array.from({ length: 6 }, (_, i) => ({
  title: `Building calm interfaces, part ${i + 1}`,
  excerpt: "Contrast, glow and quiet motion that keep long sessions easy.",
  coverImage: `https://picsum.photos/seed/carousel-card-${i}/400/250`,
}));

export const Slides: Story = {
  render: (args) => (
    <Carousel {...args} variant="slides">
      {posts.map((post) => (
        <BlogCard key={post.title} {...post} category="Design" readTime={5} />
      ))}
    </Carousel>
  ),
};

export const OneAtATime: Story = {
  render: (args) => (
    <div className="mx-auto max-w-sm">
      <Carousel {...args} variant="slides" perView={1}>
        {posts.map((post) => (
          <BlogCard key={post.title} {...post} category="Design" />
        ))}
      </Carousel>
    </div>
  ),
};

export const Fade: Story = {
  args: { autoPlay: 5000 },
  render: (args) => (
    <Carousel {...args} variant="fade">
      {[1, 2, 3, 4].map((n) => (
        <img
          key={n}
          src={`https://picsum.photos/seed/carousel-fade-${n}/1400/800`}
          alt=""
          className="h-full w-full object-cover"
        />
      ))}
    </Carousel>
  ),
};

export const FadeWithContent: Story = {
  render: (args) => (
    <Carousel {...args} variant="fade" aspectRatio="21 / 9" dots>
      {["Glass", "Glow", "Calm"].map((word, i) => (
        <div
          key={word}
          className="flex h-full w-full items-center justify-center"
          style={{
            background: `linear-gradient(135deg, var(--color-${["primary", "secondary", "accent"][i]}-solid), var(--color-bg-primary))`,
          }}
        >
          <h2 className="font-heading text-5xl font-bold text-white">{word}</h2>
        </div>
      ))}
    </Carousel>
  ),
};
