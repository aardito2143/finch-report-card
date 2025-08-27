export interface PaymentItem {
  type: string;
  name: string;
  amount: number;
  currency: string;
}

export interface FinchPayStatement {
  individual_id: string;
  type: string;
  payment_method?: string;
  total_hours?: number;
  gross_pay: {
    amount: number;
    currency: string;
  };
  net_pay: {
    amount: number;
    currency: string;
  };
  earnings: PaymentItem[];
  taxes: PaymentItem[];
  employee_deductions: PaymentItem[];
  employer_contributions: PaymentItem[];
}