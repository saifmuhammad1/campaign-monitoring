import api from "../axios";

export const getCampaigns = () => api.get("/campaigns");

export const getCampaignById = (id: string) => api.get(`/campaigns/${id}`);

export const getCampaignInsights = () => api.get("/campaigns/insights");

export const getCampaignInsightsById = (id: string) =>
  api.get(`/campaigns/${id}/insights`);

export const getCampaignStremById = (id: string) =>
  api.get(`/campaigns/${id}/insights/stream`);
