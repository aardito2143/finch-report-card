import React from 'react';
import { 
  Table, TableBody, TableHead, TableRow, 
  TableCell, TableContainer, Paper
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useVirtualizer } from '@tanstack/react-virtual';
import TableCellContent from './TableCell';

// Create a styled container for virtual rows
const VirtualTableBody = styled('div')({
  position: 'relative',
  width: '100%'
});

interface VirtualizedTableProps {
  headers: string[];
  rawHeaders: string[];
  data: Record<string, any>[];
  columnWidths: number[];
  onRowClick?: (row: Record<string, any>) => void;
  selectedRowId?: string;
  highlightNulls?: boolean;
  // Fix the ref type to accept nullable ref
  tableContainerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Virtualized table component that only renders visible rows
 */
const VirtualizedTable: React.FC<VirtualizedTableProps> = ({
  headers,
  rawHeaders,
  data,
  columnWidths,
  onRowClick,
  selectedRowId,
  highlightNulls = true,
  tableContainerRef
}) => {
  // Calculate total table width
  const tableWidth = columnWidths.reduce((sum, width) => sum + width, 0);
  
  // Set up row virtualization
  const rowVirtualizer = useVirtualizer({
    count: data.length,
    // Handle potential null ref safely
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => 48, // Consistent row height
    overscan: 5, // Number of items to render before/after visible area
    initialOffset: 0 // Start at the top
  });

  return (
    <TableContainer 
      component={Paper} 
      sx={{ maxHeight: '600px', overflow: 'auto' }}
      ref={tableContainerRef}
    >
      <Table 
        size="small" 
        sx={{ 
          tableLayout: 'auto', // Change from 'fixed' to 'auto' to respect content size
          minWidth: `${tableWidth}px` // Set minimum width but allow expansion
        }}
      >
        <TableHead>
          <TableRow>
            {headers.map((header, index) => (
              <TableCell 
                key={index} 
                component="th" 
                scope="col"
                className={rawHeaders[index].toLowerCase() === 'id' ? 'id-column' : ''}
                sx={{ 
                  width: `${columnWidths[index]}px`,
                  minWidth: `${columnWidths[index]}px`,
                  maxWidth: `${columnWidths[index]}px`,
                  backgroundColor: theme => theme.palette.mode === 'light' ? '#f8f9fa' : '#343a40',
                  fontWeight: 600
                }}
              >
                {header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell 
              colSpan={headers.length} 
              style={{ 
                height: `${rowVirtualizer.getTotalSize()}px`, 
                padding: 0,
                border: 'none'
              }}
            >
              <VirtualTableBody>
                {rowVirtualizer.getVirtualItems().map(virtualRow => {
                  const row = data[virtualRow.index];
                  const isSelected = !!(selectedRowId && row[rawHeaders[0]] === selectedRowId);
                  
                  return (
                    <TableRow
                      key={virtualRow.key}
                      onClick={() => onRowClick && onRowClick(row)}
                      hover={!!onRowClick}
                      selected={isSelected}
                      sx={{
                        cursor: onRowClick ? 'pointer' : 'default',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: `${virtualRow.size}px`,
                        transform: `translateY(${virtualRow.start}px)`,
                        '&:nth-of-type(odd)': {
                          bgcolor: theme => theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.02)' : 'rgba(255, 255, 255, 0.02)'
                        }
                      }}
                    >
                      {rawHeaders.map((header, cellIndex) => {
                        const value = row[header];
                        const isEmpty = value === null || value === undefined || value === '' || 
                                     (Array.isArray(value) && value.length === 0);
                        const isIdColumn = header.toLowerCase() === 'id';
                        
                        return (
                          <TableCellContent 
                            key={cellIndex}
                            value={value}
                            isEmpty={isEmpty}
                            isIdColumn={isIdColumn}
                            highlightNulls={highlightNulls}
                            width={columnWidths[cellIndex]}
                          />
                        );
                      })}
                    </TableRow>
                  );
                })}
              </VirtualTableBody>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default React.memo(VirtualizedTable);