import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { SearchDialog, SearchTrigger } from "./SearchDialog";
import type { SearchItem } from "./SearchDialog";

const items: SearchItem[] = [
  {
    id: "1",
    title: "Building a glass interface",
    description: "Tokens, blur and glow",
    category: "Posts",
    href: "#glass",
  },
  {
    id: "2",
    title: "Designing calm dark UIs",
    description: "Contrast and quiet motion",
    category: "Posts",
    href: "#dark",
  },
  {
    id: "3",
    title: "RTL layouts that mirror",
    description: "Logical properties",
    category: "Posts",
    keywords: ["persian", "arabic"],
    href: "#rtl",
  },
  {
    id: "4",
    title: "Components",
    description: "Every Dara UI component",
    category: "Pages",
    href: "#components",
  },
  {
    id: "5",
    title: "Themes",
    description: "Nightfall, Daylight and Dracula",
    category: "Pages",
    href: "#themes",
  },
];

const meta = {
  title: "Components/SearchDialog",
  component: SearchDialog,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    items,
  },
} satisfies Meta<typeof SearchDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function DefaultStory(args) {
    const [open, setOpen] = useState(false);

    return (
      <>
        <SearchTrigger onClick={() => setOpen(true)} />
        <SearchDialog {...args} open={open} onOpenChange={setOpen} />
      </>
    );
  },
};

export const LiveSearch: Story = {
  render: function LiveSearchStory() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <SearchTrigger onClick={() => setOpen(true)} />
        <SearchDialog
          open={open}
          onOpenChange={setOpen}
          recent={items.slice(0, 3)}
          onSearch={(query) =>
            new Promise((resolve) =>
              setTimeout(
                () =>
                  resolve(
                    items.filter((item) =>
                      item.title.toLowerCase().includes(query.toLowerCase()),
                    ),
                  ),
                400,
              ),
            )
          }
        />
      </>
    );
  },
};

export const CompactTrigger: Story = {
  render: function CompactStory(args) {
    const [open, setOpen] = useState(false);

    return (
      <>
        <SearchTrigger compact onClick={() => setOpen(true)} />
        <SearchDialog {...args} open={open} onOpenChange={setOpen} />
      </>
    );
  },
};
