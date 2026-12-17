export interface DashboardSummaryResponse {
  totalMinutesThisWeek: number;
  totalMinutesThisMonth: number;
  currentStreak: number;
  totalSessions: number;
}

export interface SkillBreakdownResponse {
  skillName: string;
  totalMinutes: number;
}

export interface TrendResponse {
  date: string;
  totalMinutes: number;
}

export interface WeeklyProgressResponse {
  languageId: number;
  languageName: string;
  targetMinutes: number;
  actualMinutes: number;
}
