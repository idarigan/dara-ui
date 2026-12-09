import type { Meta, StoryObj } from "@storybook/react";
import { ImageZoom } from "./ImageZoom";

const meta = {
  title: "Components/ImageZoom",
  component: ImageZoom,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    fit: {
      control: "select",
      options: ["cover", "contain"],
    },
    zoomable: { control: "boolean" },
    maxZoom: { control: "number" },
  },
  args: {
    src: "https://picsum.photos/seed/zoom/900/500",
    fullSrc: "https://picsum.photos/seed/zoom/1800/1000",
    alt: "A calm landscape",
    caption: "Click the image to open the lightbox",
    aspectRatio: "16 / 9",
    fit: "cover",
    zoomable: true,
    maxZoom: 4,
  },
  decorators: [
    (Story) => (
      <div className="w-[480px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ImageZoom>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Natural: Story = {
  args: { aspectRatio: undefined },
};

export const NotZoomable: Story = {
  args: { zoomable: false },
};

export const Broken: Story = {
  args: { src: "https://invalid.example/missing.jpg", fullSrc: undefined },
};
