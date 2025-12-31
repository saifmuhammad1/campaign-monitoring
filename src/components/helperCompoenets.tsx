import type { CampaignStatus } from "@/types/dashboarTypes";
import { Badge } from "./ui/badge";

export function StatusBadge({ status }: { status: CampaignStatus }) {
  const variants: Record<CampaignStatus, "default" | "secondary" | "outline"> =
    {
      active: "default",
      paused: "secondary",
      completed: "outline",
    };

  return <Badge variant={variants[status]}>{status}</Badge>;
}
