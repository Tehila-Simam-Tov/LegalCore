import { snakeToCamel } from "../utils/convertCase";
import { CohortEvent } from "@base-project/shared/src/models/CohortEvent"
import snakecaseKeys from "snakecase-keys";
import { supabase } from "./supabaseClient";

export const cohortEventService = {
    getAll: async () => {
        const { data, error } = await supabase.from('cohort_events').select('*');
        if (error) {
            console.error('Error fetching cohort events:', error);
            throw error;
        }
        const camelData = (data || []).map(snakeToCamel) as CohortEvent[];
        return camelData;
    },
    add: async (cohortEvent: CohortEvent) => {
        const payload = snakecaseKeys(cohortEvent as unknown as Record<string, unknown>, { deep: true });
        const { data, error } = await supabase
            .from('cohort_events')
            .insert(payload)
            .select()
            .single();
        if (error) {
            console.error('Error adding cohort event:', error);
            throw error;
        }
        return data ? snakeToCamel(data) as CohortEvent : null;
    },
    delete: async (id: string) => {
        const { data, error } = await supabase
            .from('cohort_events')
            .delete()
            .eq('id', id)
            .select()
            .single();
        if (error) {
            console.error('Error deleting cohort event:', error);
            throw error;
        }
        return data ? snakeToCamel(data) as CohortEvent : null;
    },
    update: async (id: string, cohortEvent: CohortEvent) => {
        const payload = snakecaseKeys(cohortEvent as unknown as Record<string, unknown>, { deep: true });
        const { data, error } = await supabase
            .from('cohort_events')
            .update(payload)
            .eq('id', id)
            .select()
            .single();
        if (error) {
            console.error('Error updating cohort event:', error);
            throw error;
        }
        return data ? snakeToCamel(data) as CohortEvent : null;
    }
}