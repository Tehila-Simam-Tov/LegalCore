import { createClient } from '@supabase/supabase-js';
import { ContentItem, ContentCategory, ContentStatus, ContentType } from '@base-project/shared/src/models/Content';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

const TABLE_NAME = 'content';

// מיפוי enums ל־IDs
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

// מיפוי ממבנה DB לאובייקט ContentItem
const mapDbToContentItem = (dbItem: any): ContentItem => ({
  id: dbItem.id,
  title: dbItem.title,
  description: dbItem.description,
  content: dbItem.content,
  categoryid: dbItem.categoryid,
  typeid: dbItem.typeid,
  statusid: dbItem.statusid,
  authorid: dbItem.authorid,
  publishedat: dbItem.publishedat ? new Date(dbItem.publishedat) : undefined,
  externalurl: dbItem.externalurl,
  downloadurl: dbItem.downloadurl,
  attachmenturls: dbItem.attachmenturls,
  thumbnailurl: dbItem.thumbnailurl,
  tags: dbItem.tags,
  metadata: dbItem.metadata,
  createdat: new Date(dbItem.createdat),
  updatedat: dbItem.updatedat ? new Date(dbItem.updatedat) : undefined,
});

// מיפוי מ־ContentItem ל־DB
const mapContentToDb = (content: Omit<ContentItem, 'id' | 'createdat' | 'updatedat'>) => ({
  title: content.title,
  description: content.description,
  content: content.content,
  categoryid: content.categoryid,
  typeid: content.typeid,
  statusid: content.statusid,
  authorid: content.authorid,
  publishedat: content.publishedat || null,
  externalurl: content.externalurl,
  downloadurl: content.downloadurl,
  attachmenturls: content.attachmenturls,
  thumbnailurl: content.thumbnailurl,
  tags: content.tags,
  metadata: content.metadata,
  createdat: new Date(),
  updatedat: new Date(),
});

// 📄 קבלת כל התוכן
export const getAllContent = async (): Promise<ContentItem[]> => {
  const { data, error } = await supabase.from(TABLE_NAME).select('*');
  if (error) throw error;
  return (data || []).map(mapDbToContentItem);
};

// 🔍 לפי מזהה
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

// ➕ יצירה
export const createContent = async (
  content: Omit<ContentItem, 'id' | 'createdat' | 'updatedat'>
): Promise<ContentItem> => {
  const newContent = mapContentToDb(content);

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert(newContent)
    .select()
    .single();

  if (error) throw error;

  return mapDbToContentItem(data);
};

// ✏️ עדכון
export const updateContent = async (
  id: string,
  updates: Partial<Omit<ContentItem, 'id' | 'createdat' | 'updatedat'>>
): Promise<ContentItem | null> => {
  const mappedUpdates: any = {
    ...(updates.title && { title: updates.title }),
    ...(updates.description && { description: updates.description }),
    ...(updates.content && { content: updates.content }),
    ...(updates.categoryid && { categoryid: updates.categoryid }),
    ...(updates.typeid && { typeid: updates.typeid }),
    ...(updates.statusid && { statusid: updates.statusid }),
    ...(updates.authorid && { authorid: updates.authorid }),
    ...(updates.publishedat && { publishedat: updates.publishedat }),
    ...(updates.externalurl && { externalurl: updates.externalurl }),
    ...(updates.downloadurl && { downloadurl: updates.downloadurl }),
    ...(updates.attachmenturls && { attachmenturls: updates.attachmenturls }),
    ...(updates.thumbnailurl && { thumbnailurl: updates.thumbnailurl }),
    ...(updates.tags && { tags: updates.tags }),
    ...(updates.metadata && { metadata: updates.metadata }),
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

// ❌ מחיקה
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
