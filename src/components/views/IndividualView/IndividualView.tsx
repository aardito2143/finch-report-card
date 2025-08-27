import React, { useState, useEffect } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { FinchIndividualDetail, BatchIndividualResponse } from '../../../types';
import { DataQualitySection } from "../../common/DataQuality";
import { calculateDataQualityMetrics } from '../../../utils/dataQualityUtils';
import { getDisplayNameForField } from '../../../utils/dataFormatters';
import { flattenObject } from '../../../utils/dataHelpers';
import SearchableTable from '../../common/SearchableTable';
import { transformIndividualData } from '../../../utils/transformers/individualTransformer';
import PageLayout from '../../common/PageLayout';
import { SPACING } from '../../../theme/spacing';

interface IndividualViewProps {
  data?: FinchIndividualDetail | BatchIndividualResponse[];
  isBatchData?: boolean;
}

const IndividualView: React.FC<IndividualViewProps> = ({ 
  data, 
  isBatchData = false 
}) => {
  const [formattedData, setFormattedData] = useState<Record<string, string>[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [rawHeaders, setRawHeaders] = useState<string[]>([]);

  // Process data - handle both batch and direct data formats
  useEffect(() => {
    if (!data) return;
    
    let processed: Record<string, string>[] = [];
    
    if (isBatchData && Array.isArray(data)) {
      // Process batch data
      processed = (data as BatchIndividualResponse[])
        .filter(item => item.code === 200) // Only include successful responses
        .map(item => {
          // Transform batch individual data
          const transformed = transformIndividualData(item);
          return Object.fromEntries(
            Object.entries(transformed).map(([key, value]) => [key, String(value || '')])
          );
        });
    } else if (!isBatchData && !Array.isArray(data)) {
      // Process direct individual data
      const individualData = data as FinchIndividualDetail;
      
      // Flatten and transform individual data for display
      const flattened = flattenObject(individualData);
      
      // Extract work and personal emails
      const workEmail = individualData.emails?.find(e => e.type === 'work')?.data || '';
      const personalEmail = individualData.emails?.find(e => e.type === 'personal')?.data || '';
      
      // Add explicit email fields
      flattened.work_email = workEmail;
      flattened.personal_email = personalEmail;
      
      // Convert to array format for SearchableTable
      const sanitizedFlattened = Object.fromEntries(
        Object.entries(flattened).map(([key, value]) => [key, String(value ?? '')])
      );
      
      processed = [sanitizedFlattened];
    }
    
    // Define important fields to show first
    const priority = [
      'id', 
      'first_name', 
      'middle_name', 
      'last_name', 
      'preferred_name',
      'work_email',
      'personal_email', 
      'dob',
      'gender'
    ];
    
    // Get all other fields
    const otherFields = new Set<string>();
    
    processed.forEach(item => {
      Object.keys(item).forEach(key => {
        if (!priority.includes(key)) {
          otherFields.add(key);
        }
      });
    });
    
    // Combine priority fields with other fields
    const allHeaders = [...priority, ...Array.from(otherFields)].filter(header => 
      processed.some(item => item[header] !== undefined)
    );
    
    setRawHeaders(allHeaders);
    setHeaders(allHeaders.map(h => getDisplayNameForField(h)));
    setFormattedData(processed);
  }, [data, isBatchData]);
  
  // Calculate data quality metrics
  const qualityMetrics = calculateDataQualityMetrics(formattedData, rawHeaders);

  if (!data) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <PageLayout
      title="Individual Details"
      description="Viewing employee individual data"
      dataCount={formattedData.length}
      endpoint="individual"
    > 
      {formattedData.length > 0 ? (
        <>
          <DataQualitySection 
            metrics={qualityMetrics} 
            title="Individual Data Quality"
            showDetails={false}
          />
          
          <SearchableTable
            headers={headers}
            rawHeaders={rawHeaders}
            data={formattedData}
            searchPlaceholder="Search individual details..."
            emptyMessage="No individual data available"
          />
        </>
      ) : (
        <Box sx={{ p: SPACING.MD, textAlign: 'center', color: 'text.secondary' }}>
          No individual data available
        </Box>
      )}
    </PageLayout>
  );
};

export default IndividualView;