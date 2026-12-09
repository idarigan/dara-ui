import type { Meta, StoryObj } from "@storybook/react";
import {
  Skeleton,
  SkeletonArticle,
  SkeletonCard,
  SkeletonText,
} from "./Skeleton";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["text", "rect", "rounded", "circle"],
    },
    animation: {
      control: "select",
      options: ["shimmer", "pulse", "none"],
    },
  },
  args: {
    variant: "rounded",
    animation: "shimmer",
    width: 240,
    height: 48,
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Shapes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Skeleton variant="circle" width={48} height={48} />
      <Skeleton variant="rounded" width={120} height={48} />
      <Skeleton variant="text" width={160} />
    </div>
  ),
};

export const Text: Story = {
  render: () => (
    <div className="w-80">
      <SkeletonText lines={4} />
    </div>
  ),
};

export const Cards: Story = {
  render: () => (
    <div className="grid w-[640px] max-w-full gap-4 md:grid-cols-2">
      <SkeletonCard />
      <SkeletonCard />
      <div className="md:col-span-2">
        <SkeletonCard layout="horizontal" />
      </div>
    </div>
  ),
};

export const Article: Story = {
  render: () => (
    <div className="w-[640px] max-w-full">
      <SkeletonArticle />
    </div>
  ),
};
