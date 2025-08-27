import React from 'react';
import { 
  Table, TableBody, TableHead, TableRow, 
  TableCell, TableContainer, Paper
} from '@mui/material';
import TableCellContent from './TableCell';

interface StandardTableProps {
  headers: string[];
  rawHeaders: string[];
  data: Record<string, any>[];
  columnWidths: number[];
  onRowClick?: (row: Record<string, any>) => void;
  selectedRowId?: string;
  highlightNulls?: boolean;
}

/**
 * Standard table component for smaller datasets without virtualization
 */
const StandardTable: React.FC<StandardTableProps> = ({
  headers,
  rawHeaders,
  data,
  columnWidths,
  onRowClick,
  selectedRowId,
  highlightNulls = true
}) => {
  // Calculate total table width
  const tableWidth = columnWidths.reduce((sum, width) => sum + width, 0);

  return (
    <TableContainer 
      component={Paper} 
      sx={{ maxHeight: '600px', overflow: 'auto' }}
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
          {data.map((row, rowIndex) => {
            const isSelected = !!(selectedRowId && row[rawHeaders[0]] === selectedRowId);
            
            return (
              <TableRow
                key={rowIndex}
                onClick={() => onRowClick && onRowClick(row)}
                hover={!!onRowClick}
                selected={isSelected}
                sx={{
                  cursor: onRowClick ? 'pointer' : 'default',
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
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default React.memo(StandardTable);