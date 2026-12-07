import type { Meta, StoryObj } from "@storybook/react";
import { useRef } from "react";
import { TableOfContents } from "./TableOfContents";
import { Prose } from "../Prose/Prose";

const meta = {
  title: "Components/TableOfContents",
  component: TableOfContents,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    sticky: { control: "boolean" },
    offset: { control: "number" },
    top: { control: "number" },
  },
  args: {
    sticky: true,
    offset: 120,
    top: 112,
  },
} satisfies Meta<typeof TableOfContents>;

export default meta;
type Story = StoryObj<typeof meta>;

const Section = ({ title, children }: { title: string; children: string }) => (
  <>
    <h2>{title}</h2>
    <p>{children}</p>
    <p>{children}</p>
    <h3>{title} in detail</h3>
    <p>{children}</p>
  </>
);

export const Default: Story = {
  render: function DefaultStory(args) {
    const ref = useRef<HTMLElement>(null);
    const text =
      "Glass surfaces, soft glow and calm motion make long reading comfortable in the dark. ".repeat(
        4,
      );

    return (
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <Prose ref={ref} maxWidth="none">
          <Section title="Tokens">{text}</Section>
          <Section title="Glass">{text}</Section>
          <Section title="Motion">{text}</Section>
          <Section title="Themes">{text}</Section>
        </Prose>
        <aside className="hidden lg:block">
          <TableOfContents {...args} target={ref} />
        </aside>
      </div>
    );
  },
};

export const FixedItems: Story = {
  args: {
    items: [
      { id: "a", label: "Introduction", level: 2 },
      { id: "b", label: "Getting started", level: 2 },
      { id: "c", label: "Install", level: 3 },
    ],
    sticky: false,
  },
  render: (args) => (
    <div className="p-10">
      <TableOfContents {...args} />
    </div>
  ),
};
