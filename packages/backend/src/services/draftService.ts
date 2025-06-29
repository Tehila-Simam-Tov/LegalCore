
// טיפוס טיוטה
export interface Draft {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string | null;
  versionId: number;
}

// מערך טיוטות בזיכרון השרת
const drafts: Draft[] = [];

// פונקציה לשמירת טיוטה עם בדיקת קונפליקט (בשרת בלבד)
export const saveDraftWithConflict = async (
  draftId: number, 
  content: string,
  lastUpdated: string,
  override: boolean
) => {
  // שליפת טיוטה קיימת מהזיכרון
  const existingDraft = drafts.find(d => d.id === draftId);

  // בדיקת קונפליקט
  if (
    existingDraft &&
    !override &&
    existingDraft.updatedAt !== lastUpdated
  ) {
    return {
      conflict: true,
      serverDraft: existingDraft
    };
  }

  // חישוב versionId
  const versionId = existingDraft ? existingDraft.versionId + 1 : 1;
  const now = new Date().toISOString();

  if (existingDraft) {
    // עדכון טיוטה קיימת
    existingDraft.content = content;
    existingDraft.updatedAt = now;
    existingDraft.versionId = versionId;
    return { conflict: false, lastUpdated: existingDraft.updatedAt };
  } else {
    // יצירת טיוטה חדשה
    const draft: Draft = {
      id: draftId,
      content,
      createdAt: now,
      updatedAt: now,
      versionId,
    };
    drafts.push(draft);
    return { conflict: false, lastUpdated: draft.updatedAt };
  }
};