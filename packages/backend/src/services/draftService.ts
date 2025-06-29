
// // import { databaseService } from './database';

// // Function to save a draft with conflict resolution using Supabase
// export const saveDraftWithConflict = async (
//   draftId: number, 
//   content: string,
//   lastUpdated: string,
//   override: boolean
// ) => {
//   // Fetch the existing draft from the database
//   const existingDraft = await databaseService.getDraftById(draftId);

//   // Conflict check: if exists, not override, and lastUpdated is different
//   if (
//     existingDraft &&
//     !override &&
//     existingDraft.updatedAt !== lastUpdated // 
//   ) {
//     return {
//       conflict: true,
//       serverDraft: existingDraft
//     };
//   }

//   // Calculate versionId
//   const versionId = existingDraft ? existingDraft.versionId + 1 : 1;

//   // Save or update the draft in the database
//   const savedDraft = await databaseService.saveDraft(
//     draftId,
//     content,
//     versionId,
//     !existingDraft // isNew
//   );

//   // Return success and the new lastUpdated value
//   return { conflict: false, lastUpdated: savedDraft.updatedAt };
// };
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