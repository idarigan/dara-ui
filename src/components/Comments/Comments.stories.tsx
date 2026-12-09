import type { Meta, StoryObj } from "@storybook/react";
import { Comments } from "./Comments";
import type { CommentData } from "./Comments";

const hours = (count: number) => new Date(Date.now() - count * 3600 * 1000);

const initial: CommentData[] = [
  {
    id: "1",
    author: { name: "Sam Lee", avatar: "https://i.pravatar.cc/100?img=12" },
    body: "The glow on the cards is perfect. Did you tune the blur per theme?",
    date: hours(5),
    likes: 12,
    replies: [
      {
        id: "1-1",
        author: {
          name: "Dara Rahimi",
          avatar: "https://i.pravatar.cc/100?img=5",
          badge: "Author",
        },
        body: "Yes, daylight uses a softer blur and a brighter highlight.",
        date: hours(3),
        likes: 4,
      },
    ],
  },
  {
    id: "2",
    author: { name: "Niloo Karimi" },
    body: "Loved the RTL section, the threads mirror really well.",
    date: hours(30),
    likes: 3,
  },
];

const meta = {
  title: "Components/Comments",
  component: Comments,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    sortable: { control: "boolean" },
    showForm: { control: "boolean" },
    maxDepth: { control: "number" },
  },
  args: {
    defaultComments: initial,
    sortable: true,
    showForm: true,
    maxDepth: 3,
  },
  decorators: [
    (Story) => (
      <div className="w-[640px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Comments>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SignedIn: Story = {
  args: {
    currentUser: { name: "You", avatar: "https://i.pravatar.cc/100?img=32" },
  },
};

export const AsyncSubmit: Story = {
  args: {
    onSubmit: () => new Promise((resolve) => setTimeout(resolve, 900)),
  },
};

export const Empty: Story = {
  args: { defaultComments: [] },
};
