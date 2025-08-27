import React, { useState, useEffect } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { FinchEmployment, BatchEmploymentResponse } from '../../../types';
import { DataQualitySection } from "../../common/DataQuality";
import { calculateDataQualityMetrics } from '../../../utils/dataQualityUtils';
import { getDisplayNameForField } from '../../../utils/dataFormatters';
import SearchableTable from '../../common/SearchableTable';
import { transformEmploymentData } from '../../../utils/transformers/employmentTransformer';
import PageLayout from '../../common/PageLayout';
import { SPACING } from '../../../theme/spacing';

interface EmploymentViewProps {
  data: FinchEmployment[] | BatchEmploymentResponse[];
  isBatchData?: boolean;
}

const EmploymentView: React.FC<EmploymentViewProps> = ({ 
  data, 
  isBatchData = false 
}) => {
  const [formattedData, setFormattedData] = useState<Record<string, string>[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [rawHeaders, setRawHeaders] = useState<string[]>([]);

  // Process data - handle both batch and direct data formats
  useEffect(() => {
    if (!data || !data.length) return;
    
    let processed: Array<Record<string, string>> = [];
    
    if (isBatchData) {
      // Process batch data
      processed = (data as BatchEmploymentResponse[])
        .filter(item => item.code === 200) // Only include successful responses
        .map(item => {
          // Ensure all properties are strings to match Record<string, string>
          const transformed = transformEmploymentData(item);
          return Object.fromEntries(
            Object.entries(transformed).map(([key, value]) => [key, String(value || '')])
          );
        });
    } else {
      // Process direct employment data
      processed = (data as FinchEmployment[]).map(emp => ({
        id: emp.id || '',
        first_name: emp.first_name || '',
        last_name: emp.last_name || '',
        title: emp.title || '',
        manager_id: emp.manager?.id || '',
        department: emp.department?.name || '',
        employment_type: emp.employment?.type || '',
        employment_subtype: emp.employment?.subtype || '',
        start_date: emp.employment?.start_date || '',
        end_date: emp.employment?.end_date || '',
        is_active: emp.employment?.is_active ? 'Yes' : 'No',
        income_amount: emp.income?.amount?.toString() || '',
        income_unit: emp.income?.unit || '',
        income_currency: emp.income?.currency || '',
      }));
    }
    
    const priority = ['id', 'first_name', 'last_name', 'title', 'department', 'employment_type'];
    const otherFields = new Set<string>();
    
    processed.forEach(item => {
      Object.keys(item).forEach(key => {
        if (!priority.includes(key)) {
          otherFields.add(key);
        }
      });
    });
    
    const allHeaders = [...priority, ...Array.from(otherFields)];
    setRawHeaders(allHeaders);
    setHeaders(allHeaders.map(h => getDisplayNameForField(h)));
    setFormattedData(processed);
  }, [data, isBatchData]);
  
  // Calculate data quality metrics
  const qualityMetrics = calculateDataQualityMetrics(formattedData, rawHeaders);

  if (!data || !data.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <PageLayout
      title="Employment Data"
      description="Viewing employment information"
      dataCount={formattedData.length}
      endpoint="employment"
    >      
      {formattedData.length > 0 ? (
        <>
          <DataQualitySection 
            metrics={qualityMetrics} 
            title="Employment Data Quality"
            showDetails={false}
            rowHeight={220} // Higher row height for Employment data
            disableVirtualization={true} // Add this prop to disable virtualization for Employment view
          />
          
          <SearchableTable
            headers={headers}
            rawHeaders={rawHeaders}
            data={formattedData}
            searchPlaceholder="Search employment details..."
            emptyMessage="No employment data available"
          />
        </>
      ) : (
        <Box sx={{ p: SPACING.MD, textAlign: 'center', color: 'text.secondary' }}>
          No employment data available
        </Box>
      )}
    </PageLayout>
  );
};

export default EmploymentView;