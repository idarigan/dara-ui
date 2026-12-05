import type { Meta, StoryObj } from "@storybook/react";
import { Globe } from "./Globe";

const meta: Meta<typeof Globe> = {
  title: "Components/Globe",
  component: Globe,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  argTypes: {
    color: { control: "text" },
    count: { control: { type: "number", min: 600, max: 8000, step: 100 } },
    size: { control: { type: "range", min: 0.3, max: 1.4, step: 0.05 } },
    endSize: { control: { type: "range", min: 0.6, max: 3, step: 0.05 } },
    edgeOffset: { control: { type: "range", min: 0, max: 0.8, step: 0.02 } },
    scrollRange: {
      control: { type: "number", min: 200, max: 4000, step: 100 },
    },
    side: { control: "select", options: ["auto", "left", "right"] },
    scroll: { control: "boolean" },
    speed: { control: { type: "number", min: 0, max: 60 } },
    tilt: { control: { type: "number", min: 0, max: 90 } },
    stars: { control: "boolean" },
    opacity: { control: { type: "range", min: 0, max: 1, step: 0.05 } },
    blur: { control: { type: "number", min: 0, max: 40 } },
    sound: { control: "boolean" },
    volume: { control: { type: "range", min: 0, max: 1, step: 0.05 } },
  },
  args: {
    count: 5200,
    size: 0.9,
    endSize: 2.1,
    edgeOffset: 0.28,
    scrollRange: 1400,
    side: "auto",
    scroll: true,
    speed: 8,
    tilt: 23.4,
    stars: true,
    opacity: 0.9,
    blur: 0,
    sound: false,
    volume: 0.5,
  },
};

export default meta;
type Story = StoryObj<typeof Globe>;

const Stage = ({ children }: { children: React.ReactNode }) => (
  <div className="relative h-80 overflow-hidden rounded-[var(--radius-large)] bg-[var(--color-bg-primary)]">
    {children}
    <div className="relative z-10 flex h-full items-end justify-center pb-4 text-[var(--color-text-primary)]">
      Earth
    </div>
  </div>
);

const Page = ({ children }: { children: React.ReactNode }) => (
  <div className="relative min-h-screen bg-[var(--color-bg-primary)]">
    {children}
    <div className="relative z-10 mx-auto max-w-xl space-y-6 px-6 py-24">
      <h1 className="font-heading text-4xl font-bold text-[var(--color-text-primary)]">
        Scroll down
      </h1>
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="glass p-8">
          <p className="text-[var(--color-text-secondary)]">Section {i + 1}</p>
        </div>
      ))}
      <div style={{ height: "60vh" }} />
    </div>
  </div>
);

export const Default: Story = {
  args: { scroll: false },
  render: (args) => (
    <Stage>
      <Globe {...args} />
    </Stage>
  ),
};

export const ScrollZoom: Story = {
  render: (args) => (
    <Page>
      <Globe {...args} />
    </Page>
  ),
};

export const ScrollLeft: Story = {
  args: { side: "left" },
  render: (args) => (
    <Page>
      <Globe {...args} />
    </Page>
  ),
};

export const HalfVisible: Story = {
  args: { edgeOffset: 0 },
  render: (args) => (
    <Page>
      <Globe {...args} />
    </Page>
  ),
};

export const SlowDrift: Story = {
  args: { scrollRange: 3000 },
  render: (args) => (
    <Page>
      <Globe {...args} />
    </Page>
  ),
};

export const WithSound: Story = {
  args: { sound: true },
  render: (args) => (
    <Page>
      <Globe {...args} />
    </Page>
  ),
};

export const Dense: Story = {
  args: { count: 8000 },
  render: (args) => (
    <Page>
      <Globe {...args} />
    </Page>
  ),
};

export const WithoutStars: Story = {
  args: { stars: false },
  render: (args) => (
    <Page>
      <Globe {...args} />
    </Page>
  ),
};

export const CustomColor: Story = {
  args: { color: "var(--color-secondary)" },
  render: (args) => (
    <Page>
      <Globe {...args} />
    </Page>
  ),
};
