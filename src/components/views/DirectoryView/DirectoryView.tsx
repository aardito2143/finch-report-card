import React, { useMemo } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { FinchIndividual } from '../../../types';
import { getDisplayNameForField } from '../../../utils/dataFormatters';
import { calculateDataQualityMetrics } from '../../../utils/dataQualityUtils';
import { DataQualitySection } from "../../common/DataQuality";
import SearchableTable from '../../common/SearchableTable';
import PageLayout from '../../common/PageLayout';
import { SPACING } from '../../../theme/spacing';

interface DirectoryViewProps {
  employees?: FinchIndividual[];
}

const DirectoryView: React.FC<DirectoryViewProps> = ({ employees = [] }) => {
  // Process data for display
  const formattedEmployees = useMemo(() => {
    if (!employees.length) return [];
    
    return employees.map(employee => ({
      id: employee.id || '',
      first_name: employee.first_name || '',
      last_name: employee.last_name || '',
      department: employee.department?.name || '',
      manager: employee.manager?.id || '',
    }));
  }, [employees]);

  // Define column headers
  const rawHeaders = ['id', 'first_name', 'last_name', 'department', 'manager'];
  const displayHeaders = rawHeaders.map(header => getDisplayNameForField(header));
  
  // Calculate data quality metrics
  const qualityMetrics = calculateDataQualityMetrics(formattedEmployees, rawHeaders);

  if (employees === undefined) {
    return (
      <Box sx={{ textAlign: 'center', py: SPACING.XL }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <PageLayout
      title="Employee Directory"
      description="Viewing employee data"
      dataCount={formattedEmployees.length}
      endpoint="directory"
    >      
      {formattedEmployees.length > 0 ? (
        <Box sx={{ width: '100%' }}>
          <DataQualitySection 
            metrics={qualityMetrics} 
            title="Directory Data Quality"
            showDetails={false}
          />
          
          <SearchableTable
            headers={displayHeaders}
            rawHeaders={rawHeaders}
            data={formattedEmployees}
            searchPlaceholder="Search employees by name, ID, or department..."
            emptyMessage="No employee data available"
            highlightNulls={true}
          />
        </Box>
      ) : (
        <Box sx={{ p: SPACING.MD, textAlign: 'center', color: 'text.secondary' }}>
          No employee data available
        </Box>
      )}
    </PageLayout>
  );
};

export default DirectoryView;