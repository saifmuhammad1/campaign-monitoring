import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { CardContent } from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { Campaign, CampaignInsights } from "@/types/dashboarTypes";
import {
  getCampaignById,
  getCampaignInsightsById,
  getCampaignStremById,
} from "@/service/dashboard/dashboradService";
import { CampaignBarChart } from "./barChart";
import { LabelList, RadialBar, RadialBarChart } from "recharts";
import { CampaignViewCard } from "./campagianViewCard";
interface ChartMetric {
  metric: "impressions" | "clicks" | "conversions" | "spend";
  value: number;
  fill: string;
}

const CampaignGraph = ({
  id,
  onClose,
  type,
}: {
  id: string | null;
  onClose: () => void;
  type: "insight" | "stream" | "view";
}) => {
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState<ChartMetric[]>([]);
  const [insights, setInsights] = useState<CampaignInsights | null>(null);
  const [campaignData, setCampaignData] = useState<Campaign | null>(null);

  const open = Boolean(id);

  const fetchDataInsights = async (id: string) => {
    setLoading(true);
    try {
      const response = await getCampaignInsightsById(id);
      const insights = response.data.insights;

      setChartData([
        {
          metric: "impressions",
          value: insights.impressions,
          fill: "var(--chart-1)",
        },
        { metric: "clicks", value: insights.clicks, fill: "var(--chart-2)" },
        {
          metric: "conversions",
          value: insights.conversions,
          fill: "var(--chart-3)",
        },
        { metric: "spend", value: insights.spend, fill: "var(--chart-4)" },
      ]);
      setInsights(insights);
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async (id: string) => {
    setLoading(true);
    try {
      const response = await getCampaignById(id);

      setCampaignData(response.data.campaign);
      // setInsights(insights);
    } finally {
      setLoading(false);
    }
  };

  const fetchDataInsightsStreams = async (id: string) => {
    setLoading(true);
    try {
      const response = await getCampaignStremById(id);
      const insights = response.data;

      setChartData([
        {
          metric: "impressions",
          value: insights.impressions,
          fill: "var(--chart-1)",
        },
        { metric: "clicks", value: insights.clicks, fill: "var(--chart-2)" },
        {
          metric: "conversions",
          value: insights.conversions,
          fill: "var(--chart-3)",
        },
        { metric: "spend", value: insights.spend, fill: "var(--chart-4)" },
      ]);
      setInsights(insights);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!id) return;
    if (type == "insight") {
      fetchDataInsights(id);
      return;
    } else if (type === "stream") {
      fetchDataInsightsStreams(id);
      return;
    } else fetchData(id);
  }, [id]);

  return (
    <Dialog open={open} onOpenChange={(open: any) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Campaign{" "}
            {type === "insight"
              ? "Insights"
              : type == "stream"
              ? " Insight Stream"
              : "View"}
          </DialogTitle>
        </DialogHeader>
        {type != "view" && (
          <CardContent className="flex-1 pb-0">
            {type == "insight" &&
              (loading ? (
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  Loading campaign insights...
                </div>
              ) : (
                <ChartContainer config={chartConfig} className="flex flex-row">
                  <RadialBarChart
                    data={chartData}
                    startAngle={-90}
                    endAngle={270}
                    innerRadius={30}
                    outerRadius={110}
                  >
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent nameKey="metric" />}
                    />
                    <RadialBar dataKey="value" background>
                      <LabelList
                        dataKey="metric"
                        position="insideStart"
                        className="fill-white capitalize"
                        fontSize={11}
                      />
                    </RadialBar>
                  </RadialBarChart>
                </ChartContainer>
              ))}

            {type == "stream" &&
              (loading ? (
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  Loading campaign insights...
                </div>
              ) : (
                insights && <CampaignBarChart insights={insights} />
              ))}
          </CardContent>
        )}
        {type === "view" &&
          campaignData &&
          (loading ? (
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              Loading campaign insights...
            </div>
          ) : (
            <CampaignViewCard campaign={campaignData} />
          ))}
      </DialogContent>
    </Dialog>
  );
};

export default CampaignGraph;

export const description = "A radial chart with a label";

const chartConfig = {
  value: {
    label: "Metric Value",
  },
  impressions: {
    label: "Impressions",
    color: "var(--chart-1)",
  },
  clicks: {
    label: "Clicks",
    color: "var(--chart-2)",
  },
  conversions: {
    label: "Conversions",
    color: "var(--chart-3)",
  },
  spend: {
    label: "Spend",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;
