export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  createdAt: string;
  read?: boolean;
  isRead?: boolean;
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

export interface NotificationPageResponse {
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
  pageable: PageableInfo;
  numberOfElements: number;
  size: number;
  content: NotificationItem[];
  number: number;
  sort?: SortItem[];
  empty: boolean;
}

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}
