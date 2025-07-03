import { Profile } from './UserProfile.model';

export interface ProfileSearchResult {
  profiles: Profile[];
  total_count: number;
  page: number;
  page_size: number;
}
