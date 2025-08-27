import React, { useState, useEffect } from 'react';
import { FinchPayStatement } from '../../../types/models/payStatement';
import Table from '../../common/Table';
import { DataQualityMetrics } from "../../common/DataQuality";
import { calculateDataQualityMetrics } from '../../../utils/dataQualityUtils';
import { getDisplayNameForField } from '../../../utils/dataFormatters';
import { flattenObject } from '../../../utils/dataHelpers';
// // Removed during MUI migration: import "./styles.css"; - Removed during MUI migration

interface PayStatementViewProps {
  payStatements: FinchPayStatement[];
  paymentId?: string;
}

const PayStatementView: React.FC<PayStatementViewProps> = ({ 
  payStatements = [], 
  paymentId 
}) => {
  const [formattedData, setFormattedData] = useState<Record<string, string>[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [rawHeaders, setRawHeaders] = useState<string[]>([]);
  
  // Process pay statement data for display
  useEffect(() => {
    if (!payStatements || !payStatements.length) return;
    
    // Create a flattened representation of each pay statement
    const processed = payStatements.map(statement => {
      const base = {
        individual_id: statement.individual_id || '',
        type: statement.type || '',
        payment_method: statement.payment_method || '',
        total_hours: statement.total_hours?.toString() || '',
        gross_pay_amount: statement.gross_pay?.amount?.toString() || '',
        gross_pay_currency: statement.gross_pay?.currency || '',
        net_pay_amount: statement.net_pay?.amount?.toString() || '',
        net_pay_currency: statement.net_pay?.currency || '',
        earnings_count: statement.earnings?.length?.toString() || '',
        taxes_count: statement.taxes?.length?.toString() || '',
        deductions_count: statement.employee_deductions?.length?.toString() || '',
        contributions_count: statement.employer_contributions?.length?.toString() || ''
      };
      
      // Add totals for each category
      const earningsTotal = statement.earnings?.reduce(
        (sum, item) => sum + (item.amount || 0), 0
      )?.toString() || '';
      
      const taxesTotal = statement.taxes?.reduce(
        (sum, item) => sum + (item.amount || 0), 0
      )?.toString() || '';
      
      const deductionsTotal = statement.employee_deductions?.reduce(
        (sum, item) => sum + (item.amount || 0), 0
      )?.toString() || '';
      
      const contributionsTotal = statement.employer_contributions?.reduce(
        (sum, item) => sum + (item.amount || 0), 0
      )?.toString() || '';
      
      return {
        ...base,
        earnings_total: earningsTotal,
        taxes_total: taxesTotal,
        deductions_total: deductionsTotal,
        contributions_total: contributionsTotal
      };
    });
    
    // Define priority headers
    const priority = [
      'individual_id',
      'type',
      'gross_pay_amount',
      'net_pay_amount',
      'earnings_total',
      'taxes_total',
      'deductions_total'
    ];
    
    // Get all available fields
    const allFields = new Set<string>();
    processed.forEach(statement => {
      Object.keys(statement).forEach(key => allFields.add(key));
    });
    
    // Order headers with priority fields first
    const orderedHeaders = [
      ...priority,
      ...Array.from(allFields).filter(field => !priority.includes(field))
    ];
    
    setRawHeaders(orderedHeaders);
    setHeaders(orderedHeaders.map(header => getDisplayNameForField(header)));
    setFormattedData(processed);
  }, [payStatements]);
  
  // Calculate data quality metrics
  const qualityMetrics = calculateDataQualityMetrics(formattedData, rawHeaders);
  
  return (
    <div className="pay-statement-view">
      <h2>Pay Statements</h2>
      <p className="description">
        Viewing {formattedData.length} pay statement{formattedData.length !== 1 ? 's' : ''}
        {paymentId ? ` for payment ${paymentId}` : ''} from the Finch API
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
        <p>No pay statement data available</p>
      )}
    </div>
  );
};

export default PayStatementView;