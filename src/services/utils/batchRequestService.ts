/**
 * Batch Request Service
 * 
 * Provides a reusable pattern for making batch requests to Finch API endpoints.
 * 
 * Key responsibilities:
 * - Handle batched requests following Finch's batch API pattern
 * - Process responses maintaining the same order as requests
 * - Handle errors at both batch and individual record levels
 */
import axios from 'axios';
import { API_CONFIG } from '../../config/api';

// Replace all occurrences of hardcoded URL
const { PROXY_URL } = API_CONFIG;

export interface BatchRequestItem {
  [key: string]: string;  // Flexible structure for different endpoint requirements
}

export interface BatchResponseItem<T> {
  code: number;
  body: T;
  [key: string]: any;  // Some responses include request identifiers like individual_id
}

/**
 * Makes a batch request to a Finch API endpoint
 */
export async function makeBatchRequest<T>(
  token: string,
  endpoint: string,
  requests: BatchRequestItem[],
  idField: string
): Promise<BatchResponseItem<T>[]> {
  try {
    console.log(`Making batch request to ${endpoint} with ${requests.length} items`);
    
    // Ensure the endpoint starts with /employer/
    let normalizedEndpoint = endpoint;
    if (!normalizedEndpoint.startsWith('/')) {
      normalizedEndpoint = `/${normalizedEndpoint}`;
    }
    if (!normalizedEndpoint.startsWith('/employer/')) {
      normalizedEndpoint = `/employer${normalizedEndpoint}`;
    }

    // Format exactly according to Finch API docs
    const requestData = {
      requests: requests.map(req => ({ [idField]: req[idField] }))
    };
    
    // Construct and log the full Finch API URL for debugging
    const fullUrl = `https://api.tryfinch.com${normalizedEndpoint}`;
    console.log('Full Finch API URL:', fullUrl);
    console.log('Formatted request data:', JSON.stringify(requestData, null, 2));

    // Ensure we're explicitly setting the method to POST
    const response = await axios.post(PROXY_URL, {
      endpoint: normalizedEndpoint,
      token,
      method: 'POST', // Must be uppercase
      data: requestData
    });
    
    if (!response.data || !response.data.responses) {
      throw new Error(`Invalid response format from ${endpoint}`);
    }
    
    return response.data.responses;
  } catch (error) {
    console.error(`Error making batch request to ${endpoint}:`, error);
    if (axios.isAxiosError(error) && error.response) {
      // Extract request details from the error
      const requestDetails = {
        method: error.config?.method,
        url: error.config?.url,
        baseURL: error.config?.baseURL,
        headers: error.config?.headers ? Object.keys(error.config.headers) : [],
        data: error.config?.data
      };
      
      console.error('Failed request details:', requestDetails);
      console.error('Axios error response:', {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data
      });
      
      // Send this info back to the UI
      throw new Error(`API Error: ${error.response.status} - ${error.response.data?.message || error.response.data || 'Unknown error'} (URL: ${requestDetails.url}, Method: ${requestDetails.method})`);
    }
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    throw new Error(`Failed to fetch batch data from ${endpoint}: ${errorMessage}`);
  }
}