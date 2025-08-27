export interface FinchDepartment {
  id: string;
  name: string;
  parent?: {
    id: string;
  };
}

export interface FinchLocation {
  id: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface FinchCompany {
  id: string;
  legal_name: string;
  entity: {
    type: string;
    subtype: string;
  };
  ein: string;
  primary_email: string;
  primary_phone_number: string;
  departments: FinchDepartment[];
  locations: FinchLocation[];
  accounts: any[];
}