export interface ContentMetadata {
  readTime?: number; // Estimated read time in minutes
  fileSize?: number; // For downloadable content
  fileType?: string; // PDF, DOCX, etc.
  videoLength?: number; // For video content in seconds
  webinarDate?: Date; // For webinar content
  source?: string; // Original source if aggregated content
  language: string;
}
