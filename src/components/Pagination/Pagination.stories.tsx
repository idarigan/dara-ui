import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Pagination } from "./Pagination";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["numbered", "simple", "loadMore"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    totalPages: { control: "number" },
    siblingCount: { control: "number" },
    boundaryCount: { control: "number" },
    showEdges: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    totalPages: 20,
    defaultPage: 8,
    variant: "numbered",
    size: "md",
    siblingCount: 1,
    boundaryCount: 1,
    showEdges: false,
    disabled: false,
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithEdges: Story = {
  args: { showEdges: true },
};

export const Simple: Story = {
  args: { variant: "simple", defaultPage: 2, totalPages: 9 },
};

export const FewPages: Story = {
  args: { totalPages: 3, defaultPage: 1 },
};

export const LoadMore: Story = {
  render: function LoadMoreStory() {
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);

    return (
      <Pagination
        variant="loadMore"
        page={page}
        totalPages={5}
        loading={loading}
        itemsLoaded={page * 6}
        itemsTotal={30}
        onLoadMore={() => {
          setLoading(true);
          setTimeout(() => {
            setPage((prev) => Math.min(5, prev + 1));
            setLoading(false);
          }, 900);
        }}
      />
    );
  },
};
