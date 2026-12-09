import type { Meta, StoryObj } from "@storybook/react";
import { useRef } from "react";
import { ReaderControls } from "./ReaderControls";
import { Prose } from "../Prose/Prose";

const meta = {
  title: "Components/ReaderControls",
  component: ReaderControls,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["inline", "popover"],
    },
    showTheme: { control: "boolean" },
    persist: { control: "boolean" },
  },
  args: {
    variant: "inline",
    showTheme: true,
    persist: false,
  },
} satisfies Meta<typeof ReaderControls>;

export default meta;
type Story = StoryObj<typeof meta>;

const Article = ({
  articleRef,
}: {
  articleRef: React.RefObject<HTMLElement | null>;
}) => (
  <Prose ref={articleRef}>
    <h2>Reading in the dark</h2>
    <p>
      Change the text size and the line width and watch this article follow.
      Glass surfaces, soft glow and calm motion make long reading comfortable.
    </p>
    <p>
      Settings are applied through two CSS variables, so any element that reads
      them works, not only Prose.
    </p>
  </Prose>
);

export const Inline: Story = {
  render: function InlineStory(args) {
    const ref = useRef<HTMLElement>(null);

    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        <ReaderControls {...args} target={ref} />
        <Article articleRef={ref} />
      </div>
    );
  },
};

export const Popover: Story = {
  args: { variant: "popover" },
  render: function PopoverStory(args) {
    const ref = useRef<HTMLElement>(null);

    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-6 pb-64">
        <div className="flex justify-end">
          <ReaderControls {...args} target={ref} />
        </div>
        <Article articleRef={ref} />
      </div>
    );
  },
};
