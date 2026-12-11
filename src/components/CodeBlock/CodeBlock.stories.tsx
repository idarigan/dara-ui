import type { Meta, StoryObj } from "@storybook/react";
import { CodeBlock } from "./CodeBlock";

const meta = {
  title: "Components/CodeBlock",
  component: CodeBlock,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    language: {
      control: "select",
      options: ["tsx", "ts", "js", "json", "css", "html", "bash", "python"],
    },
    showLineNumbers: { control: "boolean" },
    showLanguage: { control: "boolean" },
    copyable: { control: "boolean" },
    wrap: { control: "boolean" },
  },
  args: {
    language: "tsx",
    showLineNumbers: true,
    showLanguage: true,
    copyable: true,
    wrap: false,
  },
  decorators: [
    (Story) => (
      <div className="w-[560px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

const tsx = `import { Button, ToastProvider, useToast } from "dara-ui";

// Show a toast when the mission completes
export function Mission() {
  const toast = useToast();

  return (
    <Button variant="gradient" glow="primary" onClick={() => toast.success("Done! +300 XP")}>
      Complete mission
    </Button>
  );
}`;

export const Default: Story = {
  args: { code: tsx, filename: "Mission.tsx" },
};

export const HighlightedLines: Story = {
  args: { code: tsx, filename: "Mission.tsx", highlightLines: [4, 5, 6] },
};

export const Wrapped: Story = {
  args: { code: tsx, wrap: true, showLineNumbers: false },
};

export const Languages: Story = {
  args: { code: "" },
  render: () => (
    <div className="flex flex-col gap-4">
      <CodeBlock
        language="bash"
        code={`npm install dara-ui\nnpm run storybook -- --port 6006`}
      />
      <CodeBlock
        language="json"
        code={`{\n  "name": "dara-ui",\n  "version": "0.6.0",\n  "private": false\n}`}
      />
      <CodeBlock
        language="css"
        code={`.glass {\n  background: var(--glass-bg);\n  backdrop-filter: blur(14px);\n  border-radius: 18px;\n}`}
      />
      <CodeBlock
        language="python"
        code={`def archive(name: str) -> str:\n    # seal the record\n    return f"sealed:{name}"`}
      />
    </div>
  ),
};
