export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ApiSuccess<T> = {
  success: true;
  statusCode: number;
  message: string;
  data: T;
  meta?: PaginationMeta;
};

export type ApiFailure = {
  success: false;
  message: string;
  // A list for invalid form fields, plain text for everything else.
  errorDetails?: { path: string; message: string }[] | string;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export type Paginated<T> = {
  items: T[];
  meta: PaginationMeta;
};
