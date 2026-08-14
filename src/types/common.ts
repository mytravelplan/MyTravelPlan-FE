export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: ErrorResponse;
}

export interface FieldError {
  field: string;
  rejectedValue: unknown;
  message: string;
}

export interface ErrorResponse {
  code: string;
  message: string;
  fieldErrors?: FieldError[];
}

export interface OffsetPage<T> {
  totalCount: number;
  page: number;
  size: number;
  totalPages: number;
  first: boolean;
  last: boolean;
  hasPrevious: boolean;
  hasNext: boolean;
  content: T[];
}

export interface CursorPage<T> {
  content: T[];
  nextCursor: string | null;
  hasNext: boolean;
}
