// import { supabase } from './database';
import {supabase} from './supabaseClient'




export const contentService = {
  getAll: async () => {
    const { data } = await supabase.from('content_items').select('*');
    return data;
  },
  
  getById: async (id: string) => {
    const { data } = await supabase.from('content_items').select('*').eq('id', id).single();
    return data;
  },

  create: async (item: any) => {
    const { data, error } = await supabase.from('content_items').insert([item]).select().single();
    if (error) throw error;
    return data;
  },

  update: async (id: string, updates: any) => {
    const { data, error } = await supabase.from('content_items').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },

  delete: async (id: string) => {
    const { error } = await supabase.from('content_items').delete().eq('id', id);
    return !error;
  }
};