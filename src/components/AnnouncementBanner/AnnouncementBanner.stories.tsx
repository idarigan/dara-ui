import type { Meta, StoryObj } from "@storybook/react";
import { AnnouncementBanner } from "./AnnouncementBanner";

const meta = {
  title: "Components/AnnouncementBanner",
  component: AnnouncementBanner,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof AnnouncementBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

// ----- Gradient -----
export const Gradient: Story = {
  args: {
    id: "story-gradient",
    fixed: false,
    badge: "New",
    title: "Dara UI has a new banner",
    description: "It follows the colors of your theme",
    href: "#",
    actionLabel: "See more",
  },
};

// ----- Image -----
export const WithImage: Story = {
  args: {
    ...Gradient.args,
    id: "story-image",
    image: "https://picsum.photos/seed/dara-banner/1600/400",
  },
};

// ----- Welcome Modal -----
export const WithWelcomeModal: Story = {
  args: {
    ...Gradient.args,
    id: "story-welcome",
    welcomeModal: true,
  },
};
