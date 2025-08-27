import axios from 'axios';

const PROXY_URL = 'http://localhost:3001/api/finch';

/**
 * Fetches payment data from the Finch API
 */
export const fetchPaymentData = async (token: string) => {
  try {
    const response = await axios.post(PROXY_URL, {
      endpoint: '/employer/payment',
      token
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching payment data:', error);
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(`API Error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
    }
    throw new Error('Failed to fetch payment data from Finch API');
  }
};