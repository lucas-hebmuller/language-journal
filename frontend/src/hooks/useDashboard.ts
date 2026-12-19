import {
  getDashboardSummary,
  getSkillBreakdown,
  getTrend,
  getWeeklyProgress,
} from "@/api/dashboardApi";
import { useQuery } from "@tanstack/react-query";

export function useDashboard() {
  const summary = useQuery({
    queryKey: ["dashboard", "summary"],
    queryFn: getDashboardSummary,
  });

  const weeklyProgress = useQuery({
    queryKey: ["dashboard", "weekly-progress"],
    queryFn: getWeeklyProgress,
  });

  const trend = useQuery({
    queryKey: ["dashboard", "trend"],
    queryFn: getTrend,
  });

  const skillBreakdown = useQuery({
    queryKey: ["dashboard", "by-skill"],
    queryFn: getSkillBreakdown,
  });

  const isLoading =
    summary.isLoading ||
    weeklyProgress.isLoading ||
    trend.isLoading ||
    skillBreakdown.isLoading;

  return { summary, weeklyProgress, trend, skillBreakdown, isLoading };
}
