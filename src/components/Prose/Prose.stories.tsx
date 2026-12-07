import type { Meta, StoryObj } from "@storybook/react";
import { Prose } from "./Prose";

const meta = {
  title: "Components/Prose",
  component: Prose,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    dropCap: { control: "boolean" },
    maxWidth: { control: "text" },
  },
  args: {
    size: "md",
    dropCap: false,
    maxWidth: "65ch",
  },
} satisfies Meta<typeof Prose>;

export default meta;
type Story = StoryObj<typeof meta>;

const content = (
  <>
    <h1>Digital archive notes</h1>
    <p>
      Glass surfaces, soft glow and calm motion make long reading comfortable in
      the dark. This paragraph has a <a href="#">link</a>, some{" "}
      <strong>strong text</strong> and an inline <code>code</code> sample.
    </p>
    <h2>Why glass</h2>
    <p>
      Translucent layers keep the background alive without taking attention away
      from the text.
    </p>
    <ul>
      <li>Readable contrast on every theme</li>
      <li>Logical spacing that mirrors in RTL</li>
      <li>Headings that leave room for a sticky navbar</li>
    </ul>
    <blockquote>
      <p>The dark is not to be feared - it is to be archived.</p>
    </blockquote>
    <h3>A small table</h3>
    <table>
      <thead>
        <tr>
          <th>Theme</th>
          <th>Mood</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Nightfall</td>
          <td>Deep navy</td>
        </tr>
        <tr>
          <td>Dracula</td>
          <td>Soft purple</td>
        </tr>
      </tbody>
    </table>
    <hr />
    <p>
      Press <kbd>Ctrl</kbd> + <kbd>K</kbd> and <mark>highlight</mark> what
      matters.
    </p>
  </>
);

export const Default: Story = {
  render: (args) => <Prose {...args}>{content}</Prose>,
};

export const DropCap: Story = {
  args: { dropCap: true },
  render: (args) => <Prose {...args}>{content}</Prose>,
};

export const Large: Story = {
  args: { size: "lg" },
  render: (args) => <Prose {...args}>{content}</Prose>,
};
