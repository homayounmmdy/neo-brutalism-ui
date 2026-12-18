import type { Meta, StoryObj } from "@storybook/react-vite";
import { COLORS } from "../../lib/types";
import { Badge } from "../Badge/Badge";
import { Table } from "./Table";
import type { TableColumn } from "./Table";

type Order = {
   id: number;
   customer: { name: string };
   total: number;
   status: "Paid" | "Pending" | "Refunded";
};

const orders: Order[] = [
   { id: 1042, customer: { name: "Ada Lovelace" }, total: 129, status: "Paid" },
   { id: 1043, customer: { name: "Alan Turing" }, total: 54.5, status: "Pending" },
   { id: 1044, customer: { name: "Grace Hopper" }, total: 310, status: "Paid" },
   { id: 1045, customer: { name: "Linus Torvalds" }, total: 18, status: "Refunded" },
];

const statusColor = { Paid: "green", Pending: "yellow", Refunded: "red" } as const;

const columns: TableColumn<Order>[] = [
   { key: "id", header: "Order" },
   { key: "customer.name", header: "Customer" },
   { key: "total", header: "Total", align: "right", render: (o) => `$${o.total.toFixed(2)}` },
   {
      key: "status",
      header: "Status",
      render: (o) => (
         <Badge color={statusColor[o.status]} size="sm">
            {o.status}
         </Badge>
      ),
   },
];

const meta = {
   title: "Data/Table",
   component: Table<Order>,
   args: { columns, data: orders, getRowKey: (o: Order) => o.id, caption: "Recent orders" },
   argTypes: { color: { control: "select", options: COLORS } },
} satisfies Meta<typeof Table<Order>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Loading: Story = { args: { isLoading: true } };

export const Empty: Story = { args: { data: [], emptyMessage: "No orders yet." } };

export const Error: Story = { args: { error: "Couldn't load orders. Try again in a minute." } };

export const Plain: Story = { args: { striped: false, color: "yellow" } };
