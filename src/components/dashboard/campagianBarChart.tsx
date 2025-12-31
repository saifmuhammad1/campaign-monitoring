import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

type CampaignChartProps = {
  campaigns: Campaign[];
};

export function CampaignBudgetBarChart({ campaigns }: CampaignChartProps) {
  const chartData = React.useMemo(
    () => transformCampaignsToChartData(campaigns),
    [campaigns]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Campaign Budgets</CardTitle>
        <CardDescription>Budget vs Daily Budget by campaign</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={chartData}>
            <CartesianGrid vertical={false} />

            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />

            <ChartTooltip content={<ChartTooltipContent />} />

            <Bar dataKey="budget" fill="var(--color-budget)" radius={4} />
            <Bar
              dataKey="daily_budget"
              fill="var(--color-daily_budget)"
              radius={4}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

const chartConfig = {
  budget: {
    label: "Total Budget",
    color: "var(--chart-1)",
  },
  daily_budget: {
    label: "Daily Budget",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

type Campaign = {
  id: string;
  name: string;
  status: "active" | "paused" | "completed";
  budget: number;
  daily_budget: number;
  created_at: string;
};

export const transformCampaignsToChartData = (campaigns: Campaign[]) => {
  return campaigns.map((c) => ({
    name: c.name,
    date: new Date(c.created_at).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    budget: c.budget,
    daily_budget: c.daily_budget,
    status: c.status,
  }));
};
