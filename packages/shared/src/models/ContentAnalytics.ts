export interface ContentAnalytics {
  contentId: string;
  views: number;
  downloads: number;
  shares: number;
  lastViewedAt?: Date;
  popularityScore: number;
  createdAt: Date;
  updatedAt: Date;
}