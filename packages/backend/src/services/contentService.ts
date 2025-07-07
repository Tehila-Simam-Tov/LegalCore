
// import { createClient } from '@supabase/supabase-js';
// import { ContentItem } from '@base-project/shared/src/models/Content';

// const supabase = createClient(
//   process.env.SUPABASE_URL!,
//   process.env.SUPABASE_ANON_KEY!
// );

// const TABLE_NAME = 'content';

// // קבלת כל התכנים
// export const getAllContent = async (): Promise<ContentItem[]> => {
//   const { data, error } = await supabase.from(TABLE_NAME).select('*');
//   if (error) throw error;
//   return data as ContentItem[];
// };

// // קבלת תוכן לפי מזהה
// export const getContentById = async (id: string): Promise<ContentItem | null> => {
//   const { data, error } = await supabase
//     .from(TABLE_NAME)
//     .select('*')
//     .eq('id', id)
//     .single();

//   if (error) {
//     console.error('Error fetching content by ID:', error.message);
//     return null;
//   }

//   return data as ContentItem;
// };

// // יצירת תוכן חדש
// export const createContent = async (
//   content: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>
// ): Promise<ContentItem> => {
//   const newContent = {
//     ...content,
//     createdAt: new Date(),
//     updatedAt: new Date(),
//   };

//   const { data, error } = await supabase
//     .from(TABLE_NAME)
//     .insert(newContent)
//     .select()
//     .single();

//   if (error) throw error;
//   return data as ContentItem;
// };

// // עדכון תוכן קיים
// export const updateContent = async (
//   id: string,
//   updates: Partial<ContentItem>
// ): Promise<ContentItem | null> => {
//   const { data, error } = await supabase
//     .from(TABLE_NAME)
//     .update({ ...updates, updatedAt: new Date() })
//     .eq('id', id)
//     .select()
//     .single();

//   if (error) {
//     console.error('Error updating content:', error.message);
//     return null;
//   }

//   return data as ContentItem;
// };

// // מחיקת תוכן
// export const deleteContent = async (id: string): Promise<boolean> => {
//   const { error } = await supabase
//     .from(TABLE_NAME)
//     .delete()
//     .eq('id', id);

//   if (error) {
//     console.error('Error deleting content:', error.message);
//     return false;
//   }

//   return true;
// };

import { createClient } from '@supabase/supabase-js';
import { ContentItem, ContentCategory, ContentStatus, ContentType } from '@base-project/shared/src/models/Content';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

const TABLE_NAME = 'content';

/// 🗺️ מיפוי enums ל־IDs
const categoryMap = {
  research_papers: 1,
  industry_news: 2,
  case_studies: 3,
  toolkits_guides: 4,
  webinars: 5
};

const typeMap = {
  article: 1,
  link: 2,
  document: 3,
  video: 4,
  webinar: 5
};

const statusMap = {
  draft: 1,
  published: 2,
  archived: 3
};

const reverseCategoryMap = Object.fromEntries(Object.entries(categoryMap).map(([k, v]) => [v, k])) as Record<number, ContentCategory>;
const reverseTypeMap = Object.fromEntries(Object.entries(typeMap).map(([k, v]) => [v, k])) as Record<number, ContentType>;
const reverseStatusMap = Object.fromEntries(Object.entries(statusMap).map(([k, v]) => [v, k])) as Record<number, ContentStatus>;

// 🛠️ mapping functions

const mapDbToContentItem = (dbItem: any): ContentItem => ({
  id: dbItem.id,
  title: dbItem.title,
  description: dbItem.description,
  content: dbItem.content,
  category: reverseCategoryMap[dbItem.categoryid],
  type: reverseTypeMap[dbItem.typeid],
  status: reverseStatusMap[dbItem.statusid],
  authorId: dbItem.authorid,
  publishedAt: dbItem.publishedat ? new Date(dbItem.publishedat) : undefined,
  externalUrl: dbItem.externalurl,
  downloadUrl: dbItem.downloadurl,
  attachmentUrls: dbItem.attachmenturls,
  thumbnailUrl: dbItem.thumbnailurl,
  tags: dbItem.tags,
  metadata: dbItem.metadata,
  createdAt: new Date(dbItem.createdat),
  updatedAt: new Date(dbItem.updatedat),
});
// const mapDbToContentItem = (dbItem: any): ContentItem => {
//   if (!reverseCategoryMap[dbItem.categoryid]) {
//     console.warn('⚠️ Unknown categoryid:', dbItem.categoryid);
//   }
//   if (!reverseTypeMap[dbItem.typeid]) {
//     console.warn('⚠️ Unknown typeid:', dbItem.typeid);
//   }
//   if (!reverseStatusMap[dbItem.statusid]) {
//     console.warn('⚠️ Unknown statusid:', dbItem.statusid);
//   }

//   return {
//     id: dbItem.id,
//     title: dbItem.title,
//     description: dbItem.description,
//     content: dbItem.content,
//     category: reverseCategoryMap[dbItem.categoryid] || 'unknown',
//     type: reverseTypeMap[dbItem.typeid] || 'unknown',
//     status: reverseStatusMap[dbItem.statusid] || 'unknown',
//     authorId: dbItem.authorid,
//     publishedAt: dbItem.publishedat ? new Date(dbItem.publishedat) : undefined,
//     externalUrl: dbItem.externalurl,
//     downloadUrl: dbItem.downloadurl,
//     attachmentUrls: dbItem.attachmenturls,
//     thumbnailUrl: dbItem.thumbnailurl,
//     tags: dbItem.tags,
//     metadata: dbItem.metadata,
//     createdAt: new Date(dbItem.createdat),
//     updatedAt: new Date(dbItem.updatedat),
//   };
// };


const mapContentToDb = (content: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>) => ({
  title: content.title,
  description: content.description,
  content: content.content,
  categoryid: categoryMap[content.category],
  typeid: typeMap[content.type],
  statusid: statusMap[content.status],
  authorid: content.authorId,
  publishedat: content.publishedAt || null,
  externalurl: content.externalUrl,
  downloadurl: content.downloadUrl,
  attachmenturls: content.attachmentUrls,
  thumbnailurl: content.thumbnailUrl,
  tags: content.tags,
  metadata: content.metadata,
  createdat: new Date(),
  updatedat: new Date(),
});

// 📄 getting all content
export const getAllContent = async (): Promise<ContentItem[]> => {
  const { data, error } = await supabase.from(TABLE_NAME).select('*');
  console.log('DATA:', data);
  console.log('ERROR:', error);
  if (error) throw error;
  return (data || []).map(mapDbToContentItem);
};
// export const getAllContent = async (): Promise<ContentItem[]> => {
//   const { data, error } = await supabase.from(TABLE_NAME).select('*');
  
//   if (error) {
//     console.error('❌ ERROR fetching content:', error);
//     throw new Error('❌ Failed to fetch content: ' + error.message);
//   }

//   console.log('✅ DATA:', data);
  
//   return (data || []).map(mapDbToContentItem);
// };



/// 🔍 קבלת תוכן לפי מזהה
export const getContentById = async (id: string): Promise<ContentItem | null> => {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching content by ID:', error.message);
    return null;
  }

  return mapDbToContentItem(data);
};

// /// ➕ יצירת תוכן חדש
// export const createContent = async (
//   content: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>
// ): Promise<ContentItem> => {
//   const newContent = mapContentToDb(content);

//   const { data, error } = await supabase
//     .from(TABLE_NAME)
//     .insert(newContent)
//     .select()
//     .single();

//   if (error) throw error;

//   return mapDbToContentItem(data);
// };
/// ➕ יצירת תוכן חדש
export const createContent = async (
  content: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>
): Promise<ContentItem> => {
  console.log('🚀 createContent called');  // <-- כאן מדפיסים כדי לוודא שהפונקציה נקראת

  const newContent = mapContentToDb(content);

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert(newContent)
    .select()
    .single();

  if (error) {
    console.error('❌ Error inserting content:', error.message);
    throw error;
  }

  console.log('✅ Content inserted successfully:', data);

  return mapDbToContentItem(data);
};



/// ✏️ עדכון תוכן קיים
export const updateContent = async (
  id: string,
  updates: Partial<Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<ContentItem | null> => {
  const mappedUpdates: any = {
    ...('title' in updates && { title: updates.title }),
    ...('description' in updates && { description: updates.description }),
    ...('content' in updates && { content: updates.content }),
    ...('category' in updates && { categoryid: categoryMap[updates.category!] }),
    ...('type' in updates && { typeid: typeMap[updates.type!] }),
    ...('status' in updates && { statusid: statusMap[updates.status!] }),
    ...('authorId' in updates && { authorid: updates.authorId }),
    ...('publishedAt' in updates && { publishedat: updates.publishedAt }),
    ...('externalUrl' in updates && { externalurl: updates.externalUrl }),
    ...('downloadUrl' in updates && { downloadurl: updates.downloadUrl }),
    ...('attachmentUrls' in updates && { attachmenturls: updates.attachmentUrls }),
    ...('thumbnailUrl' in updates && { thumbnailurl: updates.thumbnailUrl }),
    ...('tags' in updates && { tags: updates.tags }),
    ...('metadata' in updates && { metadata: updates.metadata }),
    updatedat: new Date(),
  };

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update(mappedUpdates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating content:', error.message);
    return null;
  }

  return mapDbToContentItem(data);
};

/// ❌ מחיקת תוכן
export const deleteContent = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting content:', error.message);
    return false;
  }

  return true;
};
