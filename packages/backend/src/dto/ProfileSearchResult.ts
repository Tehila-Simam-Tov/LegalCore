import { UserProfile } from './UserProfile.class';

export class ProfileSearchResult {
  constructor(
    public profiles: UserProfile[],
    public total_count: number,
    public page: number,
    public page_size: number
  ) {}
}
