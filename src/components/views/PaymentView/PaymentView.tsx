import React, { useState, useEffect } from 'react';
import { FinchPayment } from '../../../types/models/payment';
import Table from '../../common/Table';
import { DataQualityMetrics } from "../../common/DataQuality";
import { calculateDataQualityMetrics } from '../../../utils/dataQualityUtils';
import { getDisplayNameForField } from '../../../utils/dataFormatters';
import { flattenObject } from '../../../utils/dataHelpers';
// // Removed during MUI migration: import "./styles.css"; - Removed during MUI migration

interface PaymentViewProps {
  paymentData: FinchPayment[];
}

const PaymentView: React.FC<PaymentViewProps> = ({ paymentData = [] }) => {
  const [formattedData, setFormattedData] = useState<Record<string, string>[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [rawHeaders, setRawHeaders] = useState<string[]>([]);
  
  // Process payment data for display
  useEffect(() => {
    if (!paymentData || !paymentData.length) return;
    
    // Flatten nested payment data for tabular display
    const flattenedData = paymentData.map(payment => {
      return {
        id: payment.id || '',
        pay_period_start: payment.pay_period?.start_date || '',
        pay_period_end: payment.pay_period?.end_date || '',
        pay_date: payment.pay_date || '',
        debit_date: payment.debit_date || '',
        company_debit_amount: payment.company_debit?.amount?.toString() || '',
        company_debit_currency: payment.company_debit?.currency || '',
        gross_pay_amount: payment.gross_pay?.amount?.toString() || '',
        gross_pay_currency: payment.gross_pay?.currency || '',
        net_pay_amount: payment.net_pay?.amount?.toString() || '',
        net_pay_currency: payment.net_pay?.currency || '',
        employer_taxes_amount: payment.employer_taxes?.amount?.toString() || '',
        employer_taxes_currency: payment.employer_taxes?.currency || '',
        employee_taxes_amount: payment.employee_taxes?.amount?.toString() || '',
        employee_taxes_currency: payment.employee_taxes?.currency || '',
        individual_count: payment.individual_ids?.length?.toString() || ''
      };
    });
    
    // Define priority headers
    const priority = [
      'id', 
      'pay_date', 
      'pay_period_start', 
      'pay_period_end', 
      'gross_pay_amount', 
      'net_pay_amount',
      'individual_count'
    ];
    
    // Get all available fields
    const allFields = new Set<string>();
    flattenedData.forEach(payment => {
      Object.keys(payment).forEach(key => allFields.add(key));
    });
    
    // Order headers with priority fields first
    const orderedHeaders = [
      ...priority,
      ...Array.from(allFields).filter(field => !priority.includes(field))
    ];
    
    setRawHeaders(orderedHeaders);
    setHeaders(orderedHeaders.map(header => getDisplayNameForField(header)));
    setFormattedData(flattenedData);
  }, [paymentData]);
  
  // Calculate data quality metrics
  const qualityMetrics = calculateDataQualityMetrics(formattedData, rawHeaders);
  
  return (
    <div className="payment-view">
      <h2>Payment Data</h2>
      <p className="description">
        Viewing {formattedData.length} payment{formattedData.length !== 1 ? 's' : ''} from the Finch API payment endpoint
      </p>
      
      {formattedData.length > 0 ? (
        <>
          <DataQualityMetrics metrics={qualityMetrics} />
          <Table 
            headers={headers} 
            rawHeaders={rawHeaders}
            rows={formattedData} 
          />
        </>
      ) : (
        <p>No payment data available</p>
      )}
    </div>
  );
};

export default PaymentView;