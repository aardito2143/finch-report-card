/**
 * Individual Data Types
 * 
 * Type definitions for individual employee data from the Finch API.
 * 
 * Key types:
 * - FinchIndividualDetail: Detailed data about a single employee
 * - Email/PhoneTypes: Contact information structures
 * - Residence: Address information structure
 */

export interface Email {
  type: string;
  data: string;
}

export interface PhoneNumber {
  type: string;
  data: string;
}

export interface Residence {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface FinchIndividualDetail {
  id: string;
  first_name: string;
  middle_name?: string | null;
  last_name: string;
  preferred_name?: string | null;
  emails: Email[];
  phone_numbers?: PhoneNumber[] | null;
  gender?: string | null;
  ethnicity?: string | null;
  dob?: string | null;
  residence: Residence;
  ssn?: string;
  [key: string]: any;  // Allow for additional fields that might be returned
}

// Types for batch individual request/response
export interface BatchIndividualRequest {
  individual_id: string;
}

export interface BatchIndividualResponse {
  individual_id: string;
  code: number;
  body: FinchIndividualDetail;
}