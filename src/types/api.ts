export interface ApiResponse<T> {
  data: T;
  meta: {
    timestamp: string;
    source: 'mock' | 'api';
  };
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}
