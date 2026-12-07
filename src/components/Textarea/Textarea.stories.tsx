import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from "./Textarea";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    validation: {
      control: "select",
      options: ["", "success", "error", "warning"],
    },
    resize: {
      control: "select",
      options: ["none", "vertical", "horizontal", "both"],
    },
    autoGrow: { control: "boolean" },
    showCount: { control: "boolean" },
    glowFocus: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    size: "md",
    placeholder: "Write your comment...",
    resize: "vertical",
    autoGrow: false,
    showCount: false,
    glowFocus: true,
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLabelAndCount: Story = {
  args: {
    label: "Comment",
    helperText: "Be kind, be clear.",
    showCount: true,
    maxLength: 140,
  },
};

export const AutoGrow: Story = {
  args: { autoGrow: true, rows: 2, label: "Grows with the text" },
};

export const ValidationStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Textarea
        placeholder="Success"
        validation="success"
        successMessage="Looks good!"
      />
      <Textarea
        placeholder="Error"
        validation="error"
        errorMessage="Something went wrong"
      />
      <Textarea
        placeholder="Warning"
        validation="warning"
        helperText="Check this"
      />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, label: "Disabled" },
};
