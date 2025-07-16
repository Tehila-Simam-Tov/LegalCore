import { apiClient } from './api';
import { ApiResponse, Cohort, CohortEvent } from '@base-project/shared';

export interface CohortWithEvents {
  cohort: Cohort; 
  events: CohortEvent[];
}

//get past events details for the current active cohort
export async function fetchPastEventsDetails(): Promise<ApiResponse<CohortWithEvents>> {
  const res = await apiClient.get<ApiResponse<CohortWithEvents>>('/events');
  if (!res.data.success) {
    throw new Error(res.data.error || 'Failed to fetch past events');
  }
  return res.data;
}