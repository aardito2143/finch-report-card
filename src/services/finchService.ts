import axios from 'axios';
import { fetchCompanyData } from './endpoints/companyService';
import { fetchDirectoryData } from './endpoints/directoryService';
import { FinchData } from '../types';
import { FinchIntrospectResponse } from '../types/models/introspect';

const PROXY_URL = 'http://localhost:3001/api/finch';

/**
 * Fetches individual data by ID from Finch API
 */
export const fetchIndividualDataById = async (token: string, individualId: string) => {
  try {
    const response = await axios.post(PROXY_URL, {
      endpoint: `/employer/individual?individual_id=${individualId}`,
      token
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching individual data:', error);
    handleApiError(error);
  }
};

/**
 * Fetches introspect data from Finch API
 */
export const fetchIntrospectData = async (token: string): Promise<FinchIntrospectResponse> => {
  try {
    const response = await axios.post(PROXY_URL, {
      endpoint: '/introspect',
      token,
      method: 'GET'
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching introspect data:', error);
    throw handleApiError(error);
  }
};

/**
 * Main function to fetch all Finch data
 */
export const fetchFinchData = async (token: string): Promise<FinchData> => {
  try {
    // Fetch company information
    const company = await fetchCompanyData(token);
    
    // Fetch employee directory
    const employees = await fetchDirectoryData(token);
    
    return {
      company,
      employees
    };
  } catch (error) {
    console.error('Error fetching Finch data:', error);
    throw error;
  }
};

// Helper function to handle API errors
const handleApiError = (error: any) => {
  if (axios.isAxiosError(error) && error.response) {
    throw new Error(`API Error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
  }
  throw new Error('Failed to fetch data from Finch API');
};

// Export all endpoint services
export { fetchCompanyData } from './endpoints/companyService';
export { fetchDirectoryData } from './endpoints/directoryService';
export type { FinchData };