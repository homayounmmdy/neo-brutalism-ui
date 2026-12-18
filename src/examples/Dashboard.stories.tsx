import type { Meta, StoryObj } from "@storybook/react-vite";
import {
   Badge,
   Button,
   Card,
   Progress,
   SectionHeader,
   Stat,
   Table,
   Tabs,
   ThemeToggle,
} from "../index";
import type { TableColumn } from "../index";

type User = { id: number; name: string; plan: "Free" | "Pro" | "Team"; seats: number };

const users: User[] = [
   { id: 1, name: "Ada Lovelace", plan: "Team", seats: 12 },
   { id: 2, name: "Alan Turing", plan: "Pro", seats: 1 },
   { id: 3, name: "Grace Hopper", plan: "Team", seats: 30 },
   { id: 4, name: "Katherine Johnson", plan: "Free", seats: 1 },
];

const planColor = { Free: "neutral", Pro: "cyan", Team: "pink" } as const;

const columns: TableColumn<User>[] = [
   { key: "name", header: "Customer" },
   {
      key: "plan",
      header: "Plan",
      render: (u) => (
         <Badge size="sm" color={planColor[u.plan]}>
            {u.plan}
         </Badge>
      ),
   },
   { key: "seats", header: "Seats", align: "right" },
];

function Dashboard() {
   return (
      <div style={{ display: "grid", gap: "2rem", maxWidth: 1100 }}>
         <div
            style={{
               display: "flex",
               justifyContent: "space-between",
               alignItems: "flex-start",
               gap: "1rem",
               flexWrap: "wrap",
            }}
         >
            <SectionHeader
               as="h1"
               title="Dashboard"
               subtitle="December at a glance"
               color="yellow"
            />
            <div className="sb-row">
               <ThemeToggle />
               <Button color="lime">New report</Button>
            </div>
         </div>
         <div className="sb-grid">
            <Stat label="Revenue" value="$48.9k" change="+12.4%" color="lime" />
            <Stat label="Customers" value="1,284" change="+3.1%" color="cyan" />
            <Stat label="Churn" value="1.9%" change="-0.4%" color="pink" />
            <Stat label="Open tickets" value="37" hint="12 urgent" color="yellow" />
         </div>
         <div
            style={{
               display: "grid",
               gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
               gap: "2rem",
               alignItems: "start",
            }}
         >
            <Table
               columns={columns}
               data={users}
               getRowKey={(u) => u.id}
               color="violet"
               caption="Top customers"
            />
            <Card title="Goals" shadow="lg">
               <div className="sb-stack" style={{ maxWidth: "none" }}>
                  <Progress label="Quarterly revenue" value={72} showValue color="lime" />
                  <Progress label="New customers" value={45} showValue color="cyan" />
                  <Progress label="Support under 1h" value={90} showValue color="pink" />
               </div>
            </Card>
         </div>
         <Tabs
            color="orange"
            label="Reports"
            items={[
               {
                  value: "week",
                  label: "This week",
                  content: "Signups peaked on Tuesday after the newsletter went out.",
               },
               {
                  value: "month",
                  label: "This month",
                  content: "Team plan upgrades doubled compared with November.",
               },
               { value: "year", label: "This year", content: "Revenue grew 3.4× since January." },
            ]}
         />
      </div>
   );
}

const meta = {
   title: "Examples/Dashboard",
   component: Dashboard,
   tags: ["!autodocs"],
   parameters: { layout: "padded" },
} satisfies Meta<typeof Dashboard>;

export default meta;
export const Overview: StoryObj<typeof meta> = {};
