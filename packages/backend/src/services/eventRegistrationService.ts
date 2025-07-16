import { EventRegistration } from '@base-project/shared/src/models/EventRegistration'
import { camelToSnake, snakeToCamel } from '../utils/convertCase'
import snakecaseKeys from "snakecase-keys";
import { supabase } from './supabaseClient';

// export function snakeToCamel<T extends Record<string, any>>(obj: T): any {
//     const ret: any = {};
//     for (const key in obj) {
//         const camel = key.replace(/_([a-z])/g, (_, c) => c.toUppercase())
//         ret[camel] = obj[key];
//     }
//     return ret;
// }
// export function camelToSnake<T extends Record<string, any>>(obj: T): any {
//     const ret: any = {};
//     for (const key in obj) {
//         const snake = key.replace(/[A-Z]/g, c => '_' + c.toLowerCase());
//         ret[snake] = obj[key];
//     }
//     return ret;
// }

export const eventRegistrationService = {
    getAll: async () => {
        const { data, error } = await supabase.from('event_registrations').select('*');
        if (error) throw error;
        if (!data) {
            console.log('No event registrations found');
        }
        const camelData = (data || []).map(snakeToCamel) as EventRegistration[];
        return camelData;
    },
    add: async (registration: EventRegistration) => {
        // const snakeRegistration = camelToSnake(registration);
        // const { data, error } = await supabase.from('event_registrations').insert([snakeRegistration]).select().single();
        // if (error) throw error;
        // return data;
        const payload = snakecaseKeys(registration as unknown as Record<string, unknown>, { deep: true })
        const { data, error } = await supabase
            .from('event_registrations')
            .insert(payload)
            .select()
            .single();
        if (error) throw error;
        return data;
    },
    delete: async (id: string) => {
        const { data, error } = await supabase
            .from('event_registrations')
            .delete()
            .eq('id', id)
            .select()
            .single();
        if (error) throw error;
        return data ? snakeToCamel(data) as EventRegistration : null;
    },
    update: async (id: string, registration: EventRegistration) => {
        const payload = snakecaseKeys(registration as unknown as Record<string, unknown>, { deep: true });
        const { data, error } = await supabase
            .from('event_registrations')
            .update(payload)
            .eq('id', id)
            .select()
            .single();
        if (error) throw error;
        return data ? snakeToCamel(data) as EventRegistration : null;
    }
}