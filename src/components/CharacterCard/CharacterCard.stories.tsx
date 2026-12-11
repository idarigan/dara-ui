import type { Meta, StoryObj } from "@storybook/react";
import { CharacterCard } from "./CharacterCard";
import { MoonIcon, SwordsIcon } from "../Icons";

const meta = {
  title: "Components/CharacterCard",
  component: CharacterCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    color: { control: "text" },
    layout: {
      control: "select",
      options: ["vertical", "horizontal"],
    },
    statsView: {
      control: "select",
      options: ["radar", "bars", "rings"],
    },
    holo: { control: "boolean" },
  },
  args: {
    name: "Dara",
    subtitle: "Jedi Archivist",
    quote: "The dark is not to be feared - it is to be archived.",
    icon: <MoonIcon />,
    rank: "S",
    level: 14,
    color: "primary",
    layout: "vertical",
    holo: true,
    details: [
      { label: "MBTI", value: "INTJ" },
      { label: "Species", value: "Human/Cyborg" },
    ],
    traits: ["Calm", "Precise"],
    statsTitle: "Stats",
    stats: [
      { label: "Force", value: 73 },
      { label: "Combat", value: 85, color: "secondary" },
      { label: "Intellect", value: 92, color: "accent" },
      { label: "Wisdom", value: 68, color: "warning" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-72 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CharacterCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Radar: Story = {};

export const Bars: Story = {
  args: { statsView: "bars", color: "secondary" },
};

export const Rings: Story = {
  args: { statsView: "rings", color: "accent", icon: <SwordsIcon /> },
};

export const CustomColor: Story = {
  args: { color: "#f59e0b", rank: "A+" },
};

export const WithPortrait: Story = {
  args: { portrait: "https://i.pravatar.cc/400?img=5" },
};

export const Horizontal: Story = {
  args: { layout: "horizontal" },
  decorators: [
    (Story) => (
      <div className="w-[640px] max-w-full">
        <Story />
      </div>
    ),
  ],
};
