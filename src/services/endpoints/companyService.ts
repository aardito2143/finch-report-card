import axios from 'axios';
import { FinchCompany } from '../../types';

const PROXY_URL = 'http://localhost:3001/api/finch';

/**
 * Fetches company data from the Finch API
 */
export const fetchCompanyData = async (token: string): Promise<FinchCompany> => {
  try {
    const response = await axios.post(PROXY_URL, {
      endpoint: '/employer/company',
      token,
      method: 'GET'  // Explicitly set method to GET
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching company data:', error);
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(`API Error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
    }
    throw new Error('Failed to fetch company data from Finch API');
  }
};