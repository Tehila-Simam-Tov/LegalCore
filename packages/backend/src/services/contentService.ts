// import { supabase } from './database';
import {supabase} from './supabaseClient'
import fs from 'fs';
import path from 'path';

// נתיב לקובץ התגיות
const TAGS_PATH = path.join(__dirname, '../../utils/tags.json');

// טיפוסים
type Tag = { tag: string; usage_count: number };

// פונקציות עזר לניהול תגיות
function readTags(): Tag[] {
  if (!fs.existsSync(TAGS_PATH)) return [];
  const raw = fs.readFileSync(TAGS_PATH, 'utf-8');
  const data = JSON.parse(raw);
  return data.tags || [];
}

function writeTags(tags: Tag[]) {
  fs.writeFileSync(TAGS_PATH, JSON.stringify({ tags }, null, 2), 'utf-8');
}

// עדכון usage_count של תגית בודדת
function incrementTagUsage(tagName: string) {
  let tags = readTags();
  const idx = tags.findIndex(t => t.tag === tagName);
  if (idx !== -1) {
    tags[idx].usage_count += 1;
    writeTags(tags);
  } else {
    // אם התגית לא קיימת, צור אותה
    tags.push({ tag: tagName, usage_count: 1 });
    writeTags(tags);
  }
}

function decrementTagUsage(tagName: string) {
  let tags = readTags();
  const idx = tags.findIndex(t => t.tag === tagName);
  if (idx !== -1 && tags[idx].usage_count > 0) {
    tags[idx].usage_count -= 1;
    writeTags(tags);
  }
}

// עדכון usage_count למספר תגיות (עבור יצירת/עדכון תוכן)
function updateTagsUsage(newTags: string[], oldTags: string[] = []) {
  // הסר מונים עבור תגיות ישנות
  oldTags.forEach(tag => decrementTagUsage(tag));
  // הוסף מונים עבור תגיות חדשות
  newTags.forEach(tag => incrementTagUsage(tag));
}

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
    
    // עדכן usage_count עבור התגיות החדשות
    if (item.tags && Array.isArray(item.tags)) {
      updateTagsUsage(item.tags);
    }
    
    return data;
  },

  update: async (id: string, updates: any) => {
    // קבל את התוכן הישן כדי לדעת איזה תגיות להסיר
    const oldContent = await supabase.from('content_items').select('tags').eq('id', id).single();
    
    const { data, error } = await supabase.from('content_items').update(updates).eq('id', id).select().single();
    if (error) throw error;
    
    // עדכן usage_count עבור שינוי בתגיות
    if (updates.tags && Array.isArray(updates.tags)) {
      const oldTags = oldContent.data?.tags || [];
      updateTagsUsage(updates.tags, oldTags);
    }
    
    return data;
  },

  delete: async (id: string) => {
    // קבל את התגיות לפני המחיקה כדי לעדכן מונים
    const content = await supabase.from('content_items').select('tags').eq('id', id).single();
    
    const { error } = await supabase.from('content_items').delete().eq('id', id);
    
    if (!error && content.data?.tags) {
      // הפחת מונים עבור כל התגיות של התוכן שנמחק
      updateTagsUsage([], content.data.tags);
    }
    
    return !error;
  },

  // פונקציות נוספות לניהול תגיות
  incrementTagUsage,
  decrementTagUsage,
  updateTagsUsage
};