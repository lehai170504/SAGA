export interface AuditLogItem {
  id: string;
  actorId: string;
  actionType: string;
  targetEntityId?: string;
  details?: Record<string, unknown>;
  createdAt: string;
}

export interface SortItem {
  direction?: string;
  nullHandling?: string;
  ascending?: boolean;
  property?: string;
  ignoreCase?: boolean;
}

export interface PageableInfo {
  pageSize: number;
  pageNumber: number;
  paged?: boolean;
  unpaged?: boolean;
  offset?: number;
  sort?: SortItem[];
}

export interface AuditLogPageResponse {
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
  pageable: PageableInfo;
  numberOfElements: number;
  size: number;
  content: AuditLogItem[];
  number: number;
  sort?: SortItem[];
  empty: boolean;
}

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

export interface AuditLogQueryParams {
  page?: number;
  size?: number;
  actionType?: string;
  actorId?: string;
}
