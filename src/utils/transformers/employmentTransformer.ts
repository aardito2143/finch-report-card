import { BatchEmploymentResponse } from '../../types/models/employment';
import logger from '../logger';

/**
 * Transforms raw employment data into a consistent, display-friendly format
 */
export const transformEmploymentData = (response: BatchEmploymentResponse): Record<string, string> => {
  try {
    const employment = response.body;
    
    return {
      id: employment.id || '',
      first_name: employment.first_name || '',
      last_name: employment.last_name || '',
      title: employment.title || '',
      department: employment.department?.name || '',
      manager_id: employment.manager?.id || '',
      employment_type: employment.employment?.type || '',
      employment_subtype: employment.employment?.subtype || '',
      start_date: employment.employment?.start_date || '',
      end_date: employment.employment?.end_date || '',
      is_active: employment.employment?.is_active?.toString() || '',
      income_amount: employment.income?.amount?.toString() || '',
      income_unit: employment.income?.unit || '',
      income_currency: employment.income?.currency || '',
      location_city: employment.work_location?.city || employment.employment?.location?.city || '',
      location_state: employment.work_location?.state || employment.employment?.location?.state || '',
      location_postal_code: employment.work_location?.postal_code || employment.employment?.location?.postal_code || ''
    };
  } catch (error) {
    logger.error('Error transforming employment data', { 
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