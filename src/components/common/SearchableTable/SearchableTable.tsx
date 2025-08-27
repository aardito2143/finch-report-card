import React, { useState, useRef, useMemo } from 'react';
import { Box, SxProps, Theme } from '@mui/material';
import { SPACING } from '../../../theme/spacing';
import { useVirtualizer } from '@tanstack/react-virtual';
import SearchControls from './components/SearchControls';
import VirtualizedTable from './components/VirtualizedTable';
import StandardTable from './components/StandardTable';
import EmptyState from './components/EmptyState';

interface SearchableTableProps {
  headers: string[];
  rawHeaders: string[];
  data: Record<string, any>[];
  searchPlaceholder?: string;
  emptyMessage?: string;
  onRowClick?: (row: Record<string, any>) => void;
  selectedRowId?: string;
  highlightNulls?: boolean;
  sx?: SxProps<Theme>;
  disableVirtualization?: boolean;
}

/**
 * SearchableTable component that displays data in a searchable, filterable table
 * with support for virtualization for large datasets
 */
const SearchableTable: React.FC<SearchableTableProps> = ({
  headers,
  rawHeaders,
  data,
  searchPlaceholder = "Search...",
  emptyMessage = "No data available",
  onRowClick,
  selectedRowId,
  highlightNulls = true,
  sx,
  disableVirtualization = false
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showOnlyNulls, setShowOnlyNulls] = useState(false);
  const tableContainerRef = useRef<HTMLDivElement>(null);

  // Memoize filtered data to prevent unnecessary recalculations
  const filteredData = useMemo(() => {
    let filtered = [...data];
    
    // Apply null/blank filter if enabled
    if (showOnlyNulls) {
      filtered = filtered.filter(row => {
        return rawHeaders.some(field => {
          const value = row[field];
          return value === null || value === undefined || value === '' || 
                 (Array.isArray(value) && value.length === 0);
        });
      });
    }
    
    // Apply search term filter
    if (searchTerm.trim()) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(row => {
        return Object.values(row).some(
          value => value && String(value).toLowerCase().includes(lowerSearchTerm)
        );
      });
    }
    
    return filtered;
  }, [data, searchTerm, showOnlyNulls, rawHeaders]);

  // Calculate column widths based on content type
  const columnWidths = useMemo(() => 
    rawHeaders.map(header => {
      const field = header.toLowerCase();
      if (field === 'id') return 180;
      if (field.includes('name')) return 150;
      if (field === 'department') return 150;
      if (field === 'manager' || field.includes('manager_id')) return 180;
      if (field === 'title') return 150;
      if (field.includes('date')) return 120;
      return 150; // Default width
    }),
  [rawHeaders]);

  // Determine if virtualization should be used
  const shouldUseVirtualization = !disableVirtualization && filteredData.length > 50;

  return (
    <Box sx={{ width: '100%', maxWidth: '100%', ...sx }}>
      {/* Search controls and filters */}
      <SearchControls 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        showOnlyNulls={showOnlyNulls}
        setShowOnlyNulls={setShowOnlyNulls}
        resultCount={filteredData.length}
        searchPlaceholder={searchPlaceholder}
      />
      
      {filteredData.length > 0 ? (
        shouldUseVirtualization ? (
          <VirtualizedTable
            headers={headers}
            rawHeaders={rawHeaders}
            data={filteredData}
            columnWidths={columnWidths}
            onRowClick={onRowClick}
            selectedRowId={selectedRowId}
            highlightNulls={highlightNulls}
            tableContainerRef={tableContainerRef}
          />
        ) : (
          <StandardTable 
            headers={headers}
            rawHeaders={rawHeaders}
            data={filteredData}
            columnWidths={columnWidths}
            onRowClick={onRowClick}
            selectedRowId={selectedRowId}
            highlightNulls={highlightNulls}
          />
        )
      ) : (
        <EmptyState 
          message={searchTerm || showOnlyNulls ? 'No results match your filter criteria.' : emptyMessage}
        />
      )}
    </Box>
  );
};

export default React.memo(SearchableTable);