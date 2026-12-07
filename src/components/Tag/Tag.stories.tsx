import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Tag } from "./Tag";

const meta = {
  title: "Components/Tag",
  component: Tag,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "accent",
        "success",
        "danger",
        "warning",
        "neutral",
      ],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    hash: { control: "boolean" },
    removable: { control: "boolean" },
    disabled: { control: "boolean" },
    glow: { control: "boolean" },
  },
  args: {
    children: "design",
    variant: "primary",
    size: "md",
    hash: false,
    removable: false,
    disabled: false,
    glow: false,
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {(
        [
          "primary",
          "secondary",
          "accent",
          "success",
          "danger",
          "warning",
          "neutral",
        ] as const
      ).map((variant) => (
        <Tag key={variant} variant={variant} hash>
          {variant}
        </Tag>
      ))}
    </div>
  ),
};

export const Selectable: Story = {
  render: function SelectableStory() {
    const names = ["React", "CSS", "Design", "Motion"];
    const [selected, setSelected] = useState<string[]>(["React"]);

    return (
      <div className="flex flex-wrap items-center gap-2">
        {names.map((name) => (
          <Tag
            key={name}
            glow
            selected={selected.includes(name)}
            onSelectedChange={(next) =>
              setSelected((prev) =>
                next ? [...prev, name] : prev.filter((item) => item !== name),
              )
            }
          >
            {name}
          </Tag>
        ))}
      </div>
    );
  },
};

export const Removable: Story = {
  render: function RemovableStory() {
    const [items, setItems] = useState(["glass", "dark", "rtl", "glow"]);

    return (
      <div className="flex flex-wrap items-center gap-2">
        {items.map((item) => (
          <Tag
            key={item}
            variant="secondary"
            removable
            onRemove={() => setItems((prev) => prev.filter((i) => i !== item))}
          >
            {item}
          </Tag>
        ))}
      </div>
    );
  },
};

export const Links: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Tag href="#" hash variant="neutral">
        design
      </Tag>
      <Tag href="#" hash variant="neutral">
        tutorial
      </Tag>
    </div>
  ),
};
