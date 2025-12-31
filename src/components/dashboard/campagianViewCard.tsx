import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Wallet, Layers } from "lucide-react";

import type { Campaign } from "@/types/dashboarTypes";
import { StatusBadge } from "@/components/helperCompoenets";

interface CampaignViewCardProps {
  campaign: Campaign;
}

export function CampaignViewCard({ campaign }: CampaignViewCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{campaign.name}</CardTitle>
          <StatusBadge status={campaign.status} />
        </div>
      </CardHeader>

      <CardContent className="space-y-4 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Brand ID</span>
          <span className="font-medium">{campaign.brand_id}</span>
        </div>

        <Separator />

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Wallet className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Total Budget</p>
              <p className="font-medium">₹{campaign.budget.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Wallet className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Daily Budget</p>
              <p className="font-medium">
                ₹{campaign.daily_budget.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Layers className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Platforms</span>
          </div>

          <div className="flex gap-2 flex-wrap">
            {campaign.platforms.map((platform) => (
              <Badge key={platform} variant="secondary">
                {platform}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Created on</span>
          <span className="font-medium">
            {new Date(campaign.created_at).toLocaleDateString()}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
