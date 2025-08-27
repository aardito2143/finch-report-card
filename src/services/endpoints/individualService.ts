/**
 * Individual Service
 * 
 * Handles API requests to the Finch /employer/individual endpoint for retrieving
 * detailed information about employees.
 * 
 * Key responsibilities:
 * - Fetch details for a single individual by ID
 * - Batch fetch details for multiple individuals
 * - Handle error responses from the Finch API
 */
import axios from 'axios';
import { FinchIndividualDetail } from '../../types';
import { makeBatchRequest, BatchResponseItem } from '../utils/batchRequestService';
import { BatchIndividualResponse } from '../../types/models/individual';

// Export BatchIndividualResponse for use in other files
export type { BatchIndividualResponse };

const PROXY_URL = 'http://localhost:3001/api/finch';

/**
 * Fetches individual employee data by ID from the Finch API
 */
export const fetchIndividualData = async (token: string, individualId: string): Promise<FinchIndividualDetail> => {
  try {
    console.log('Making individual request for ID:', individualId);

    // Use the batch format for consistency with Finch API
    const response = await axios.post(PROXY_URL, {
      endpoint: '/employer/individual',
      token,
      method: 'POST',
      data: { 
        requests: [{ individual_id: individualId }] 
      }
    });
    
    // Extract the first response from the batch response
    if (response.data && response.data.responses && response.data.responses.length > 0) {
      const individualResponse = response.data.responses[0];
      
      if (individualResponse.code === 200) {
        return individualResponse.body;
      } else {
        throw new Error(`Individual API Error: ${individualResponse.code}`);
      }
    }
    
    throw new Error('Invalid response format from individual endpoint');
  } catch (error) {
    console.error('Error fetching individual data:', error);
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(`API Error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
    }
    throw new Error('Failed to fetch individual data from Finch API');
  }
};

/**
 * Type for individual batch response item
 */
export type IndividualBatchResponseItem = BatchResponseItem<FinchIndividualDetail> & {
  individual_id: string;
};

/**
 * Fetches data for multiple individuals in a single batch request
 */
export const fetchBatchIndividualData = async (
  token: string, 
  individualIds: string[]
): Promise<IndividualBatchResponseItem[]> => {
  console.log(`Making batch individual request for ${individualIds.length} employees`);
  
  // Create request items with individual_id for each employee
  const requests = individualIds.map(id => ({ individual_id: id }));
  
  // Use the generic batch request utility
  const batchResponse = await makeBatchRequest<FinchIndividualDetail>(
    token,
    '/employer/individual',
    requests,
    'individual_id'
  );

  // Map the response to include the individual_id property
  return batchResponse.map((item, index) => ({
    ...item,
    individual_id: individualIds[index]
  }));
};