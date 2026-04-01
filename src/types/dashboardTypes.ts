import type { Activity } from "./activityTypes";

export interface Dashboard {
  properties_count: number;
  units_count: number;
  tenants_count: number;
  monthly_income: string;
  pending_dues: string;
  total_expense: string;
  recent_activities: Activity[];
  activity_count: number;
}
