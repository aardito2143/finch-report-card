import axios from 'axios';

/**
 * Custom API error class with additional information about status codes
 */
export class APIError extends Error {
  status: number;
  
  constructor(message: string, status: number) {
    super(message);
    this.name = 'APIError';
    this.status = status;
  }
}

/**
 * Standardized API error handler that creates consistent error messages
 */
export function handleApiError(error: any): Error {
  if (axios.isAxiosError(error) && error.response) {
    const status = error.response.status;
    const message = error.response.data?.message || 'Unknown error';
    const requestDetails = error.config?.url ? ` (URL: ${error.config.url})` : '';
    
    return new APIError(
      `API Error: ${status} - ${message}${requestDetails}`,
      status
    );
  }
  
  // Network errors or other issues
  if (error instanceof Error) {
    return error;
  }
  
  return new Error('Network error or server unavailable');
}