import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function CampaignInsightsCard({ insights }: { insights: any }) {
  console.log(insights);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Campaign Insights</CardTitle>
        <p className="text-sm text-muted-foreground">
          {new Date(insights.timestamp).toLocaleString()}
        </p>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Metric label="Total Campaigns" value={insights.total_campaigns} />
          <Metric label="Active Campaigns" value={insights.active_campaigns} />
          <Metric label="Paused Campaigns" value={insights.paused_campaigns} />
          <Metric
            label="Completed Campaigns"
            value={insights.completed_campaigns}
          />

          <Metric
            label="Total Impressions"
            value={insights.total_impressions.toLocaleString()}
          />
          <Metric
            label="Total Clicks"
            value={insights.total_clicks.toLocaleString()}
          />
          <Metric label="Conversions" value={insights.total_conversions} />

          <Metric
            label="Total Spend"
            value={`₹${insights.total_spend.toLocaleString()}`}
          />
          <Metric label="Avg CTR" value={`${insights.avg_ctr}%`} />
          <Metric label="Avg CPC" value={`₹${insights.avg_cpc}`} />
          <Metric
            label="Avg Conversion Rate"
            value={`${insights.avg_conversion_rate}%`}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: any }) {
  return (
    <div className="rounded-lg border p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  );
}
