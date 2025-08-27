import React from 'react';
import { Box } from '@mui/material';
import SearchableTable from './common/SearchableTable/SearchableTable';
import { SPACING } from '../theme/spacing';

interface DataTableProps {
  headers: string[];
  rawHeaders: string[];
  data: Record<string, any>[];
  searchPlaceholder?: string;
  emptyMessage?: string;
  onRowClick?: (row: Record<string, any>) => void;
  selectedRowId?: string;
  highlightNulls?: boolean;
}

const DataTable: React.FC<DataTableProps> = ({
  headers,
  rawHeaders,
  data,
  searchPlaceholder = 'Search...',
  emptyMessage = 'No data available',
  onRowClick,
  selectedRowId,
  highlightNulls = true,
}) => {
  return (
    <Box sx={{ width: '100%', mb: SPACING.LG }}>
      <SearchableTable
        headers={headers}
        rawHeaders={rawHeaders}
        data={data}
        searchPlaceholder={searchPlaceholder}
        emptyMessage={emptyMessage}
        onRowClick={onRowClick}
        selectedRowId={selectedRowId}
        highlightNulls={highlightNulls}
      />
    </Box>
  );
};

export default DataTable;