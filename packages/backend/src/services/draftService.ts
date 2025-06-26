
import { databaseService } from './database';

// Function to save a draft with conflict resolution using Supabase
export const saveDraftWithConflict = async (
  draftId: number, 
  content: string,
  lastUpdated: string,
  override: boolean
) => {
  // Fetch the existing draft from the database
  const existingDraft = await databaseService.getDraftById(draftId);

  // Conflict check: if exists, not override, and lastUpdated is different
  if (
    existingDraft &&
    !override &&
    existingDraft.updatedAt !== lastUpdated // 
  ) {
    return {
      conflict: true,
      serverDraft: existingDraft
    };
  }

  // Calculate versionId
  const versionId = existingDraft ? existingDraft.versionId + 1 : 1;

  // Save or update the draft in the database
  const savedDraft = await databaseService.saveDraft(
    draftId,
    content,
    versionId,
    !existingDraft // isNew
  );

  // Return success and the new lastUpdated value
  return { conflict: false, lastUpdated: savedDraft.updatedAt };
};