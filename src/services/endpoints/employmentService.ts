/**
 * Employment Service
 * 
 * Handles API requests to the Finch /employer/employment endpoint for retrieving
 * employment information about employees.
 * 
 * Key responsibilities:
 * - Fetch employment details for a single individual by ID
 * - Batch fetch employment details for multiple individuals
 * - Handle error responses from the Finch API
 */
import axios from 'axios';
import { FinchEmployment } from '../../types/models/employment';
import { makeBatchRequest, BatchResponseItem } from '../utils/batchRequestService';

const PROXY_URL = 'http://localhost:3001/api/finch';

/**
 * Fetches employment data for all employees from the Finch API
 */
export const fetchEmploymentData = async (token: string): Promise<FinchEmployment[]> => {
  try {
    const response = await axios.post(PROXY_URL, {
      endpoint: '/employer/employment',
      token
    });
    
    return response.data.individuals;
  } catch (error) {
    console.error('Error fetching employment data:', error);
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(`API Error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
    }
    throw new Error('Failed to fetch employment data from Finch API');
  }
};

/**
 * Type for employment batch response item
 */
export type EmploymentBatchResponseItem = BatchResponseItem<FinchEmployment> & {
  individual_id: string;
};

/**
 * Fetches data for multiple employments in a single batch request
 */
export const fetchBatchEmploymentData = async (
  token: string, 
  individualIds: string[]
): Promise<EmploymentBatchResponseItem[]> => {
  console.log(`Making batch employment request for ${individualIds.length} employees`);
  
  // Create request items with individual_id for each employee
  const requests = individualIds.map(id => ({ individual_id: id }));
  
  // Use the generic batch request utility
  const batchResponse = await makeBatchRequest<FinchEmployment>(
    token,
    '/employer/employment',
    requests,
    'individual_id'
  );

  // Map the response to include the individual_id property
  return batchResponse.map((item, index) => ({
    ...item,
    individual_id: individualIds[index]
  }));
};