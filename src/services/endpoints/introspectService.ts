import axios from 'axios';
import { FinchIntrospectResponse } from '../../types/models/introspect';

const PROXY_URL = 'http://localhost:3001/api/finch';

/**
 * Fetches introspect data from the Finch API
 * This endpoint provides account information including payroll_provider_id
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
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(`API Error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
    }
    throw new Error('Failed to fetch introspect data from Finch API');
  }
};
