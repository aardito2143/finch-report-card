/**
 * Base interface for all data items
 */
export interface BaseDataItem {
  id: string;
  individual_id?: string;
  [key: string]: any;
}

/**
 * Base interface for all API responses
 */
export interface ApiResponse {
  code: number;
  body: any;
}

/**
 * Base interface for all batch responses
 */
export interface BatchResponse extends ApiResponse, BaseDataItem {
  individual_id: string;
}

/**
 * Standard error response structure
 */
export interface ApiError {
  message: string;
  code?: string;
  details?: any;
  timestamp?: string;
}