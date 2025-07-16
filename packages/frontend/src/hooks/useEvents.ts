import { useEffect, useState,useCallback  } from 'react';
import { ApiResponse, Cohort, CohortEvent } from '@base-project/shared';
import { fetchPastEventsDetails } from '../services/eventService';

export interface CohortWithEvents {
  cohort: Cohort; 
  events: CohortEvent[];
}

//fetch past events details for current active cohort
export function usePastEvents() {
  const [events, setEvents] = useState<CohortEvent[] | null>(null);
  const [cohort, setCohort]=useState<Cohort|null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
useEffect(() => {
    setLoading(true);
    fetchPastEventsDetails()
      .then((res: ApiResponse<CohortWithEvents>) => {
        if (!res.success) {
          throw new Error(res.error ?? 'Unknown server error');
        }
        setEvents(res.data?.events!);
        setCohort(res.data?.cohort!)
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
},[])

  debugger
  return { events,cohort, loading, error };
}