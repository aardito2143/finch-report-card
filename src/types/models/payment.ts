export interface FinchPayment {
  id: string;
  pay_period: {
    start_date: string;
    end_date: string;
  };
  pay_date: string;
  debit_date?: string;
  company_debit?: {
    amount: number;
    currency: string;
  };
  gross_pay?: {
    amount: number;
    currency: string;
  };
  net_pay?: {
    amount: number;
    currency: string;
  };
  employer_taxes?: {
    amount: number;
    currency: string;
  };
  employee_taxes?: {
    amount: number;
    currency: string;
  };
  individual_ids: string[];
}