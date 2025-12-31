import { useEffect, useState } from "react";
import { CustomeTable, type Column } from "./dashboardContainer";
import type {
  AggregateCampaignInsights,
  Campaign,
} from "@/types/dashboarTypes";
import {
  getCampaignInsights,
  getCampaigns,
} from "@/service/dashboard/dashboradService";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/helperCompoenets";
import { Badge } from "@/components/ui/badge";
import CampaignGraph from "../../components/dashboard/dashBoardModal";
import { ChartBar, ChartNetwork, Eye } from "lucide-react";
import { CampaignInsightsCard } from "../../components/dashboard/insightCard";
import { CampaignBudgetBarChart } from "../../components/dashboard/campagianBarChart";

function DashBoard() {
  const [campaignData, setCampaignData] = useState<Campaign[]>([]);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(
    null
  );
  const [dialogType, setDialogType] = useState<"insight" | "stream" | "view">(
    "view"
  );
  const [insightsData, setInsightsData] = useState<AggregateCampaignInsights>();
  const getCampaignData = async () => {
    try {
      const respone = await getCampaigns();

      if (respone.status) {
        setCampaignData(respone.data.campaigns);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getInsigtsData = async () => {
    try {
      const respone = await getCampaignInsights();
      console.log(respone.data.insights);
      if (respone.status) {
        setInsightsData(respone.data.insights);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCampaignData();
    getInsigtsData();
  }, []);

  const campaignColumns: Column<Campaign>[] = [
    {
      header: "Sl/No",
      cell: (_, index) => index + 1,
    },
    {
      header: "Campaign",
      accessor: "name",
      className: "text-start",
    },
    {
      header: "Status",
      cell: (row) => <StatusBadge status={row.status} />,
      className: "text-center",
    },
    {
      header: "Platform",
      cell: (row) => (
        <div className="flex gap-1">
          {row.platforms.map((p) => (
            <Badge key={p} variant="secondary">
              {p}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      header: "Budget",
      cell: (row) => `₹${row.budget.toLocaleString()}`,
    },
    {
      header: "Daily Budget",
      cell: (row) => `₹${row.daily_budget.toLocaleString()}`,
    },
    {
      header: "Created",
      cell: (row) => new Date(row.created_at).toLocaleDateString(),
    },
    {
      header: "Actions",
      cell: (row) => (
        <div className="flex flex-row gap-2">
          <Button
            size="sm"
            onClick={() => {
              setSelectedCampaignId(row.id), setDialogType("view");
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            onClick={() => {
              setSelectedCampaignId(row.id), setDialogType("insight");
            }}
          >
            <ChartNetwork className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            onClick={() => {
              setSelectedCampaignId(row.id), setDialogType("stream");
            }}
          >
            <ChartBar className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="flex flex-col gap-3">
        <div className="flex flex-row gap-2">
          <CampaignBudgetBarChart campaigns={campaignData} />
          {insightsData && <CampaignInsightsCard insights={insightsData} />}
        </div>
        <CustomeTable
          columns={campaignColumns}
          data={campaignData}
          rowKey={(row) => row.id}
        />
        <CampaignGraph
          id={selectedCampaignId}
          onClose={() => setSelectedCampaignId(null)}
          type={dialogType}
        />
      </div>
    </>
  );
}

export default DashBoard;

const insights = {
  timestamp: "2025-11-22T14:00:00Z",
  total_campaigns: 14,
  active_campaigns: 8,
  paused_campaigns: 4,
  completed_campaigns: 2,
  total_impressions: 350000,
  total_clicks: 15000,
  total_conversions: 750,
  total_spend: 28500.5,
  avg_ctr: 4.29,
  avg_cpc: 1.9,
  avg_conversion_rate: 5,
};
