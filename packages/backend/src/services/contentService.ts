// import { supabase } from './database';
import {supabase} from './supabaseClient'




export const contentService = {
 getAll: async () => {
  const { data, error } = await supabase.from('content').select('*');
  if (error) {
    console.error('Supabase error:', error);
  }
  return data;
},
  
  getById: async (id: string) => {
    const { data } = await supabase.from('content').select('*').eq('id', id).single();
    return data;
  },
  getByCategoryId: async (categoryId: string) => {
    const { data, error } = await supabase
        .from('content')
        .select('*')
        .eq('categoryid', categoryId); 

    if (error) {
        throw new Error(error.message);
    }

    return data;
},

getCategoryIdByName: async (categoryName: string) => {
    const { data, error } = await supabase
        .from('contentcategory')
        .select('id')
        .eq('name', categoryName) // הנחה שיש עמודה בשם name
        .single(); // מחזיר אובייקט בודד

    if (error) {
        throw new Error(error.message);
    }

    if (!data) {
        throw new Error('Category not found');
    }

    return data.id; // מחזיר את ה-ID של הקטגוריה
},


  create: async (item: any) => {
    const { data, error } = await supabase.from('content').insert([item]).select().single();
    if (error) throw error;
    return data;
  },

  update: async (id: string, updates: any) => {
    const { data, error } = await supabase.from('content').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },

  delete: async (id: string) => {
    const { error } = await supabase.from('content').delete().eq('id', id);
    return !error;
  },

  getByCategoryNames: async (categoryNames: string[]) => {
    // שלב 1: שליפת כל ה-id של הקטגוריות
    const { data: categories, error: catError } = await supabase
      .from('contentcategory')
      .select('id, name')
      .in('name', categoryNames);
    if (catError) throw new Error(catError.message);
    if (!categories || categories.length === 0) return [];
    const categoryIds = categories.map((cat: any) => cat.id);
    // שלב 2: שליפת כל המאמרים עם categoryid מתאים
    const { data: articles, error: artError } = await supabase
      .from('content')
      .select('*')
      .in('categoryid', categoryIds);
    if (artError) throw new Error(artError.message);
    return articles || [];
  }
};