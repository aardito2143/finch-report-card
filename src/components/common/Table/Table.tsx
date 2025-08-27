/**
 * Table Component
 * 
 * Renders tabular data with support for special formatting, 
 * empty cell highlighting, and row selection.
 */
import React, { useCallback } from 'react';
import { Box, Paper, useTheme, Button } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { SPACING } from '../../../theme/spacing';
import { alpha } from '@mui/material/styles';
import { useTableRowExpansion } from '../../../hooks/useTableRowExpansion';

interface TableProps {
  headers: string[];
  rawHeaders: string[];
  rows: any[];
  onRowClick?: (row: any) => void;
  selectedRowId?: string;
  highlightNulls?: boolean;
}

const Table: React.FC<TableProps> = ({ 
  headers, 
  rawHeaders, 
  rows, 
  onRowClick,
  selectedRowId,
  highlightNulls = true,
}) => {
  const theme = useTheme();
  const { 
    toggleRowExpansion,
    isRowExpanded
  } = useTableRowExpansion();
  
  // Function to handle row click
  const handleRowClick = useCallback((row: any) => {
    if (onRowClick) {
      onRowClick(row);
    }
  }, [onRowClick]);

  // Helper function to format array values
  const formatArrayValue = (value: any, isExpanded: boolean = false): React.ReactNode => {
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return <span style={{ fontStyle: 'italic', color: theme.palette.text.disabled }}>Empty array</span>;
      }
      
      // If not expanded, show summary instead of full array
      if (!isExpanded && value.length > 1) {
        return (
          <Box sx={{ color: theme.palette.text.secondary }}>
            {value.length} items
          </Box>
        );
      }
      
      return (
        <ul style={{ 
          margin: 0, 
          paddingLeft: '16px',
          listStyleType: 'disc',
          marginTop: isExpanded ? '8px' : 0
        }}>
          {value.map((item, idx) => (
            <li key={idx} style={{ marginBottom: '4px' }}>
              {typeof item === 'object' && item !== null ? 
                Object.entries(item).map(([key, val]) => (
                  <div key={key}>
                    <strong>{key}:</strong> {val === null || val === undefined ? '' : String(val)}
                  </div>
                ))
                : 
                String(item)
              }
            </li>
          ))}
        </ul>
      );
    }
    return value;
  };

  if (!rows.length || !headers.length) {
    return <Box sx={{ p: SPACING.MD, textAlign: 'center', color: 'text.secondary' }}>No data available</Box>;
  }

  // Calculate column widths - distribute evenly but give ID columns less space
  const getColumnWidth = (header: string) => {
    // Set explicit minimum widths that will ensure total exceeds container
    if (header.toLowerCase() === 'id') return '200px'; // Make IDs wider
    if (header.toLowerCase() === 'manager') return '200px'; // Make manager column wider
    if (header.toLowerCase().includes('name')) return '150px';
    if (header.toLowerCase() === 'department') return '150px';
    return '150px'; // Default minimum width
  };

  return (
    <Box
      sx={{
        width: '100%',
        position: 'relative',
        mb: SPACING.MD,
      }}
    >
      <Paper 
        elevation={0}
        sx={{ 
          overflow: 'auto',
          overflowX: 'scroll', // Force scrollbar to always show
          overflowY: 'auto',
          maxHeight: '600px',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          width: '100%',
        }}
      >
        <table style={{ 
          width: 'auto', // Allow table to grow beyond container
          minWidth: '100%', // Ensure table is at least as wide as container
          borderCollapse: 'collapse',
          fontSize: '0.875rem',
          fontFamily: theme.typography.fontFamily,
          tableLayout: 'fixed', // Keep this fixed for consistency
        }}>
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th 
                  key={`header-${index}`}
                  style={{
                    width: getColumnWidth(rawHeaders[index]),
                    padding: `${theme.spacing(SPACING.XS)} ${theme.spacing(SPACING.SM)}`,
                    textAlign: 'left',
                    fontWeight: 600,
                    backgroundColor: theme.palette.mode === 'light' ? '#f3f4f6' : '#3f474e',
                    borderBottom: '1px solid',
                    borderBottomColor: theme.palette.mode === 'light' ? '#e5e7eb' : '#495057',
                    position: 'sticky',
                    top: 0,
                    zIndex: 1,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    fontSize: '0.875rem',
                  }}
                  title={header} // Add tooltip
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr 
                key={row.id || `row-${rowIndex}`}
                onClick={onRowClick ? () => handleRowClick(row) : undefined}
                style={{ 
                  cursor: onRowClick ? 'pointer' : 'default',
                  backgroundColor: (selectedRowId && row.id === selectedRowId) 
                    ? (theme.palette.mode === 'light' ? '#e3f0ff' : '#3f474e')
                    : 'inherit'
                }}
              >
                {rawHeaders.map((field, colIndex) => {
                  const value = row[field];
                  const isEmpty = value === undefined || value === null || value === '';
                  const rowId = row.id || `row-${rowIndex}`;
                  const isArray = Array.isArray(value);
                  const expanded = isArray && value.length > 1 ? isRowExpanded(rowId, field) : false;
                  
                  const handleCellClick = (e: React.MouseEvent) => {
                    if (isArray && value.length > 1) {
                      e.stopPropagation();
                    }
                  };
                  
                  let cellContent;
                  let cellStyle: React.CSSProperties = {
                    width: getColumnWidth(field),
                    padding: `${theme.spacing(SPACING.XS)} ${theme.spacing(SPACING.SM)}`,
                    borderBottom: '1px solid',
                    borderBottomColor: theme.palette.mode === 'light' ? '#e5e7eb' : '#495057',
                    verticalAlign: 'middle',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    lineHeight: 1.3,
                    fontSize: '0.875rem'
                  };
                  
                  if (isEmpty) {
                    if (highlightNulls) {
                      cellContent = (
                        <span style={{ 
                          display: 'inline-block',
                          padding: '1px 5px',
                          backgroundColor: alpha(theme.palette.error.main, 0.1), 
                          color: theme.palette.error.main,
                          borderRadius: '3px',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                        }}>
                          blank
                        </span>
                      );
                    } else {
                      cellContent = <span style={{ fontStyle: 'italic', color: theme.palette.text.disabled }}>Not provided</span>;
                    }
                  } else if (field === 'id') {
                    cellContent = (
                      <span 
                        style={{ fontFamily: theme.typography.fontFamily, fontSize: '90%' }}
                        title={value}
                      >
                        {value}
                      </span>
                    );
                  } else if (isArray) {
                    // Special handling for array values
                    if (value.length > 1) {
                      cellContent = (
                        <Box onClick={handleCellClick} sx={{ whiteSpace: expanded ? 'normal' : 'nowrap' }}> 
                          <Button 
                            size="small" 
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleRowExpansion(rowId, field);
                            }} 
                            startIcon={expanded ? <KeyboardArrowUpIcon fontSize="small" /> : <KeyboardArrowDownIcon fontSize="small" />}
                            sx={{ 
                              textTransform: 'none',
                              mb: expanded ? 1 : 0,
                              fontSize: '0.75rem',
                              p: '2px 8px' 
                            }}
                          >
                            {expanded ? "Hide" : `Show ${value.length} items`}
                          </Button>
                          
                          {expanded && formatArrayValue(value, true)}
                        </Box>
                      );
                    } else {
                      cellContent = formatArrayValue(value);
                    }
                    
                    if (expanded) {
                      cellStyle = {
                        ...cellStyle,
                        padding: `${theme.spacing(SPACING.SM)} ${theme.spacing(SPACING.MD)}`,
                        whiteSpace: 'normal' // Allow wrapping when expanded
                      };
                    }
                  } else if (typeof value === 'object' && value !== null) {
                    cellContent = (
                      <div>
                        {Object.entries(value).map(([key, val]) => (
                          <div key={key} style={{ marginBottom: '4px' }}>
                            <strong>{key}:</strong> {String(val || '')}
                          </div>
                        ))}
                      </div>
                    );
                  } else {
                    // For string values, make them accessible via tooltip
                    cellContent = (
                      <span title={typeof value === 'string' ? value : ''}>
                        {value}
                      </span>
                    );
                  }
                  
                  return (
                    <td 
                      key={`cell-${rowIndex}-${colIndex}`} 
                      style={cellStyle}
                      title={typeof value === 'string' ? value : ''}
                    >
                      {cellContent}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Paper>
    </Box>
  );
};

export default Table;