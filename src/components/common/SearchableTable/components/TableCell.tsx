import React from 'react';
import { TableCell, Typography, Tooltip, Box, useTheme } from '@mui/material';

interface TableCellContentProps {
  value: any;
  isEmpty: boolean;
  isIdColumn: boolean;
  highlightNulls: boolean;
  width: number;
}

/**
 * Styled table cell with proper formatting for different data types
 * Ensures full content visibility for ID fields and optimizes display for other content
 */
const TableCellContent: React.FC<TableCellContentProps> = ({
  value,
  isEmpty,
  isIdColumn,
  highlightNulls,
  width
}) => {
  const theme = useTheme();
  
  // Special handling for ID columns to show full content
  if (isIdColumn && !isEmpty) {
    return (
      <TableCell 
        className="id-column"
        sx={{
          // Set minimum width but allow expansion
          width: `${width}px`,
          minWidth: `${width}px`,
          padding: '6px 12px',
          // Critical changes to show full ID without truncation
          whiteSpace: 'normal',
          wordBreak: 'break-all', 
          overflow: 'visible'
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontFamily: 'monospace',
            fontSize: '0.75rem',
            // Ensure the text breaks rather than overflows
            wordBreak: 'break-all',
            overflow: 'visible'
          }}
        >
          {String(value)}
        </Typography>
      </TableCell>
    );
  }

  // For all non-ID columns, create cells that expand to fit content
  return (
    <TableCell 
      className={isIdColumn ? 'id-column' : ''}
      sx={{
        bgcolor: highlightNulls && isEmpty ? 'rgba(255, 0, 0, 0.05)' : 'inherit',
        // Set minimum width but allow content to determine actual width
        minWidth: `${width}px`,
        padding: '6px 12px',
        // Allow content to wrap if needed
        whiteSpace: 'normal',
        overflow: 'visible',
        // Word breaking strategy based on content type
        wordBreak: 'break-word'
      }}
      title={!isEmpty ? String(value) : ''}
    >
      {isEmpty ? (
        <Typography 
          variant="body2" 
          sx={{ 
            color: 'text.disabled', 
            fontStyle: 'italic',
            fontSize: '0.75rem'
          }}
        >
          {highlightNulls ? '—' : ''}
        </Typography>
      ) : (
        <Typography
          variant="body2"
          sx={{
            // Use more specific font for email addresses
            fontFamily: String(value).includes('@') ? 'monospace' : 'inherit',
            fontSize: String(value).includes('@') ? '0.75rem' : 'inherit',
            // Ensure content is fully visible
            wordBreak: 'break-word',
            overflow: 'visible'
          }}
        >
          {String(value)}
        </Typography>
      )}
    </TableCell>
  );
};

export default React.memo(TableCellContent);