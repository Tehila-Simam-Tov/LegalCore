// ATJ Organization related types

export interface ATJOrg {
  id: number;
  name: string;
  country: string;
  representativesName: string;
  representativesTitle: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateATJOrgRequest {
  name: string;
  country: string;
  representativesName: string;
  representativesTitle: string;
}

export interface UpdateATJOrgRequest {
  name?: string;
  country?: string;
  representativesName?: string;
  representativesTitle?: string;
}

export interface ATJOrgSearchFilters {
  name?: string;
  country?: string;
  representativesName?: string;
  representativesTitle?: string;
  limit?: number;
  offset?: number;
}

export interface ATJOrgSearchResult {
  items: ATJOrg[];
  totalCount: number;
  page: number;
  pageSize: number;
}
