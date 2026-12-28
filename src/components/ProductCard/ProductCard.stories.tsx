import type { Meta, StoryObj } from "@storybook/react";
import { ProductCard } from "./ProductCard";

const meta = {
  title: "Components/ProductCard",
  component: ProductCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    glow: {
      control: "select",
      options: ["none", "primary", "secondary", "accent"],
    },
    onSale: { control: "boolean" },
    inStock: { control: "boolean" },
    showQuickActions: { control: "boolean" },
    rating: { control: "number", min: 0, max: 5, step: 0.5 },
    reviewCount: { control: "number" },
  },
  args: {
    title: "Cyberpunk 2077 - Collector's Edition",
    price: 79.99,
    currency: "$",
    image: "https://picsum.photos/seed/cyberpunk/300/300",
    description:
      "Limited edition collector's set with art book, steelbook case, and exclusive digital content.",
    rating: 4.5,
    reviewCount: 128,
    category: "Gaming",
    tags: ["limited", "collector"],
    badge: "Limited",
    badgeVariant: "danger",
    inStock: true,
    onSale: false,
    showQuickActions: true,
    glow: "none",
  },
  decorators: [
    (Story) => (
      <div className="w-72 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OnSale: Story = {
  args: {
    title: "Jedi Holocron - Limited Run",
    price: 149.99,
    originalPrice: 199.99,
    onSale: true,
    badge: undefined,
  },
};

export const OutOfStock: Story = {
  args: { inStock: false },
};

export const WithGlow: Story = {
  args: { glow: "primary" },
};

export const NoQuickActions: Story = {
  args: { showQuickActions: false },
};

export const Toman: Story = {
  args: {
    title: "Desk lamp",
    price: 4999000,
    originalPrice: 6999000,
    onSale: true,
    currency: "toman",
  },
};
