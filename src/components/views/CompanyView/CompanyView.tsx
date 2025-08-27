import React, { useMemo } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { FinchCompany } from '../../../types';
import { calculateDataQualityMetrics } from '../../../utils/dataQualityUtils';
import { getDisplayNameForField } from '../../../utils/dataFormatters';
import { flattenObject } from '../../../utils/dataHelpers';
import { DataQualitySection } from "../../common/DataQuality";
import SearchableTable from '../../common/SearchableTable';
import PageLayout from '../../common/PageLayout';
import { SPACING } from '../../../theme/spacing';

interface CompanyViewProps {
  company?: FinchCompany;
}

const CompanyView: React.FC<CompanyViewProps> = ({ company }) => {
  // Format data for display
  const flattenedData = useMemo(() => {
    if (!company) return [];
    
    // Create a deep copy of the company object to avoid mutating the original
    const companyCopy = JSON.parse(JSON.stringify(company)) as FinchCompany;
    
    // Flatten the object but preserve arrays
    const flattened = flattenObject(companyCopy, { preserveArrays: true });
    
    // Convert any undefined values to empty strings, but keep arrays as arrays
    return [Object.fromEntries(
      Object.entries(flattened).map(([key, value]) => {
        if (Array.isArray(value)) {
          return [key, value];
        }
        return [key, value === undefined ? '' : String(value || '')];
      })
    )];
  }, [company]);
  
  // Extract headers for the table
  const headers = useMemo(() => {
    if (!flattenedData.length) return [];
    return Object.keys(flattenedData[0]);
  }, [flattenedData]);
  
  // Create display headers (formatted for UI)
  const displayHeaders = useMemo(() => {
    return headers.map(header => getDisplayNameForField(header));
  }, [headers]);

  if (!company) {
    return (
      <Box sx={{ textAlign: 'center', py: SPACING.XL }}>
        <CircularProgress />
      </Box>
    );
  }
  
  // Calculate data quality metrics
  const qualityMetrics = calculateDataQualityMetrics(flattenedData, headers);
  
  return (
    <PageLayout
      title="Company Information"
      description="Viewing company data"
      dataCount={1}
      endpoint="company"
    >      
      <>
        <DataQualitySection 
          metrics={qualityMetrics} 
          title="Company Data Quality"
          showDetails={false}
        />
        
        <SearchableTable
          headers={displayHeaders}
          rawHeaders={headers}
          data={flattenedData}
          searchPlaceholder="Search company information..."
          emptyMessage="No company data available"
          highlightNulls={true}
        />
      </>
    </PageLayout>
  );
};

export default CompanyView;