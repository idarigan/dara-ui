import type { Meta, StoryObj } from "@storybook/react";
import { useRef } from "react";
import { ReadingProgress } from "./ReadingProgress";

const meta = {
  title: "Components/ReadingProgress",
  component: ReadingProgress,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    position: {
      control: "select",
      options: ["top", "bottom"],
    },
    height: { control: "number" },
    glow: { control: "boolean" },
  },
  args: {
    position: "top",
    height: 4,
    glow: true,
  },
} satisfies Meta<typeof ReadingProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

const Paragraphs = () => (
  <>
    {Array.from({ length: 14 }).map((_, i) => (
      <p key={i} className="mb-6 text-[var(--color-text-secondary)]">
        Paragraph {i + 1}. Scroll down and watch the bar fill while the article
        moves through the viewport.
      </p>
    ))}
  </>
);

export const Page: Story = {
  render: (args) => (
    <div className="min-h-screen p-8">
      <ReadingProgress {...args} />
      <div className="mx-auto max-w-xl">
        <Paragraphs />
      </div>
    </div>
  ),
};

export const FollowsArticle: Story = {
  render: function FollowsArticleStory(args) {
    const ref = useRef<HTMLElement>(null);

    return (
      <div className="min-h-screen p-8">
        <ReadingProgress {...args} target={ref} />
        <div className="mx-auto max-w-xl">
          <div className="mb-[70vh] glass p-6">Content before the article</div>
          <article ref={ref}>
            <Paragraphs />
          </article>
          <div className="mt-[70vh] glass p-6">Content after the article</div>
        </div>
      </div>
    );
  },
};
