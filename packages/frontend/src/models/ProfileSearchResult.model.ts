import { UserProfile } from './UserProfile.model';

export interface ProfileSearchResult {
  profiles: UserProfile[];
  total_count: number;
  page: number;
  page_size: number;
}
