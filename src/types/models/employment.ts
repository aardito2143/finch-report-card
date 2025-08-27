/**
 * Employment type definitions
 * 
 * Contains type definitions for employment data returned by the Finch API
 * https://developer.tryfinch.com/docs/reference/b811fdc2542ca-employment
 */

/**
 * Employment data structure as returned from the Finch API
 */
export interface FinchEmployment {
  id: string;
  first_name: string;
  middle_name?: string;
  last_name: string;
  title: string;
  manager?: {
    id: string;
  };
  department?: {
    name: string;
  };
  employment?: {
    type: 'employee' | 'contractor' | string;
    subtype?: string;
    start_date: string;
    end_date?: string;
    is_active: boolean;
    class_code?: string;
    location?: {
      line1: string;
      line2?: string;
      city: string;
      state: string;
      postal_code: string;
      country?: string;
    };
  };
  income?: {
    unit: 'yearly' | 'monthly' | 'biweekly' | 'weekly' | 'daily' | 'hourly' | string;
    amount: number;
    currency: string;
    effective_date?: string;
  };
  work_location?: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postal_code: string;
    country?: string;
  };
  custom_fields?: Record<string, string>;
  source_id?: string;
}

/**
 * EmploymentResponse is the response structure for the batch endpoint 
 */
export interface EmploymentResponse {
  code: number;
  body: FinchEmployment;
}

/**
 * BatchEmploymentResponse combines the response with request metadata
 */
export type BatchEmploymentResponse = EmploymentResponse & {
  individual_id: string;
};