import API from "./axiosConfig";
import type {
  DashboardSummaryResponse,
  SkillBreakdownResponse,
  TrendResponse,
  WeeklyProgressResponse,
} from "@/types/dashboard.types";

export const getDashboardSummary =
  async (): Promise<DashboardSummaryResponse> => {
    const response = await API.get<DashboardSummaryResponse>("/dashboard");
    return response.data;
  };

export const getSkillBreakdown = async (): Promise<
  SkillBreakdownResponse[]
> => {
  const response = await API.get<SkillBreakdownResponse[]>(
    "/dashboard/by-skill",
  );
  return response.data;
};

export const getTrend = async (): Promise<TrendResponse[]> => {
  const response = await API.get<TrendResponse[]>("/dashboard/trend");
  return response.data;
};

export const getWeeklyProgress = async (): Promise<
  WeeklyProgressResponse[]
> => {
  const response = await API.get<WeeklyProgressResponse[]>(
    "/dashboard/weekly-progress",
  );
  return response.data;
};
