import type { Meta, StoryObj } from "@storybook/react";
import { Table } from "./Table";
import type { TableColumn } from "./Table";
import { Badge } from "../Badge/Badge";

interface Row {
  name: string;
  category: string;
  size: number;
  status: "stable" | "beta";
}

const data: Row[] = [
  { name: "Button", category: "Actions", size: 6.2, status: "stable" },
  { name: "Dropdown", category: "Forms", size: 14.8, status: "stable" },
  { name: "Globe", category: "Effects", size: 22.4, status: "beta" },
  { name: "Toast", category: "Feedback", size: 5.1, status: "stable" },
  { name: "Comments", category: "Blog", size: 17.3, status: "beta" },
];

const columns: TableColumn<Row>[] = [
  { key: "name", header: "Component", sortable: true },
  { key: "category", header: "Category", sortable: true },
  {
    key: "size",
    header: "Size (KB)",
    sortable: true,
    numeric: true,
    align: "end",
  },
  {
    key: "status",
    header: "Status",
    render: (row) => (
      <Badge
        size="sm"
        variant={row.status === "stable" ? "success" : "warning"}
      >
        {row.status}
      </Badge>
    ),
  },
];

const meta = {
  title: "Components/Table",
  component: Table,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    striped: { control: "boolean" },
    hoverable: { control: "boolean" },
    dense: { control: "boolean" },
    stickyHeader: { control: "boolean" },
  },
  args: {
    striped: false,
    hoverable: true,
    dense: false,
    stickyHeader: false,
  },
  decorators: [
    (Story) => (
      <div className="w-[560px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Table<Row>
      {...args}
      caption="Components"
      columns={columns}
      data={data}
      rowKey={(row) => row.name}
      defaultSort={{ key: "name", direction: "asc" }}
    />
  ),
};

export const Striped: Story = {
  render: (args) => (
    <Table<Row> {...args} striped dense columns={columns} data={data} />
  ),
};

export const Empty: Story = {
  render: (args) => <Table<Row> {...args} columns={columns} data={[]} />,
};

export const PlainMarkup: Story = {
  render: (args) => (
    <Table {...args} striped>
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
    </Table>
  ),
};
