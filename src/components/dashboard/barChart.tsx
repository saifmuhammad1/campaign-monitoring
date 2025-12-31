import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LabelList,
} from "recharts";

import { Card } from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

import type { CampaignInsights } from "@/types/dashboarTypes";

interface CampaignBarChartProps {
  insights: CampaignInsights;
}

export function CampaignBarChart({ insights }: CampaignBarChartProps) {
  const chartData = [
    { metric: "Impressions", value: insights.impressions },
    { metric: "Clicks", value: insights.clicks },
    { metric: "Conversions", value: insights.conversions },
    { metric: "Spend", value: insights.spend },
  ];

  return (
    <Card>
      <ChartContainer config={chartConfig}>
        <BarChart data={chartData} layout="vertical" margin={{ right: 24 }}>
          <CartesianGrid horizontal={false} />

          <YAxis
            dataKey="metric"
            type="category"
            tickLine={false}
            axisLine={false}
            width={110}
          />

          <XAxis type="number" hide />

          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />

          <Bar
            dataKey="value"
            fill="var(--chart-1)"
            radius={6}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="metric"
              position="insideLeft"
              offset={8}
              className="fill-background font-medium"
              fontSize={12}
            />

            <LabelList
              dataKey="value"
              position="right"
              offset={8}
              className="fill-foreground"
              fontSize={12}
            />
          </Bar>
        </BarChart>
      </ChartContainer>
    </Card>
  );
}

const chartConfig = {
  value: {
    label: "Value",
  },
} satisfies ChartConfig;
