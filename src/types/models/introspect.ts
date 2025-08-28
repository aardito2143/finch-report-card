export interface FinchConnectionStatus {
  status: string;
  message: string;
  last_successful_sync?: string;
}

export interface FinchAuthenticationMethod {
  type: string;
  connection_status: FinchConnectionStatus;
  products: string[];
}

export interface FinchIntrospectResponse {
  id: string;
  connection_id: string;
  connection_status: FinchConnectionStatus;
  client_id: string;
  client_type: string;
  connection_type: string;
  company_id: string;
  account_id: string;
  customer_id: string;
  customer_name: string;
  customer_email: string;
  authentication_methods: FinchAuthenticationMethod[];
  products: string[];
  username: string;
  provider_id: string;
  payroll_provider_id: string;
  manual: boolean;
}
