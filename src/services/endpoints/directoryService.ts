import axios from 'axios';
import { FinchIndividual } from '../../types';

const PROXY_URL = 'http://localhost:3001/api/finch';

/**
 * Fetches employee directory from the Finch API
 */
export const fetchDirectoryData = async (token: string): Promise<FinchIndividual[]> => {
  try {
    const response = await axios.post(PROXY_URL, {
      endpoint: '/employer/directory',
      token,
      method: 'GET'  // Explicitly set method to GET
    });
    
    return response.data.individuals;
  } catch (error) {
    console.error('Error fetching directory data:', error);
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(`API Error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
    }
    throw new Error('Failed to fetch directory data from Finch API');
  }
};