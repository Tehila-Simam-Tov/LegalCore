// ATJ Individual related types - based on database schema

export interface ATJ {
  id: number;
  name: string;
  country: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface CreateATJRequest {
  name: string;
  country: string;
}

export interface UpdateATJRequest {
  name?: string;
  country?: string;
}

export interface ATJSearchFilters {
  name?: string;
  country?: string;
  limit?: number;
  offset?: number;
}

export interface ATJSearchResult {
  items: ATJ[];
  totalCount: number;
  page: number;
  pageSize: number;
}
