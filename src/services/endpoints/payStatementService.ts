import axios from 'axios';

const PROXY_URL = 'http://localhost:3001/api/finch';

/**
 * Fetches pay statement data for a specific payment from the Finch API
 */
export const fetchPayStatementData = async (token: string, paymentId: string) => {
  try {
    const response = await axios.post(PROXY_URL, {
      endpoint: `/employer/payment/${paymentId}/pay-statement`,
      token
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching pay statement data:', error);
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(`API Error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
    }
    throw new Error('Failed to fetch pay statement data from Finch API');
  }
};