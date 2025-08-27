import { BatchIndividualResponse } from '../../types/models/individual';
import logger from '../logger';

/**
 * Transforms raw individual data into a consistent, display-friendly format
 */
export const transformIndividualData = (response: BatchIndividualResponse): Record<string, string> => {
  try {
    const individual = response.body;
    
    return {
      id: individual.id || '',
      first_name: individual.first_name || '',
      middle_name: individual.middle_name || '',
      last_name: individual.last_name || '',
      preferred_name: individual.preferred_name || '',
      dob: individual.dob || '',
      gender: individual.gender || '',
      work_email: individual.emails?.find(e => e.type === 'work')?.data || '',
      personal_email: individual.emails?.find(e => e.type === 'personal')?.data || '',
      phone_number: individual.phone_numbers?.[0]?.data || '',
      address: individual.residence ? 
        `${individual.residence.line1 || ''} ${individual.residence.line2 || ''}, ${individual.residence.city || ''}, ${individual.residence.state || ''} ${individual.residence.postal_code || ''}` : '',
      ssn: individual.ssn ? `****-**-${individual.ssn.substring(Math.max(0, individual.ssn.length - 4))}` : ''
    };
  } catch (error) {
    logger.error('Error transforming individual data', { 
      error, 
      responseId: response.individual_id 
    });
    
    // Return a minimal valid object on error
    return {
      id: response.individual_id || 'unknown',
      first_name: '',
      last_name: '',
      error: 'Data transformation error'
    };
  }
};