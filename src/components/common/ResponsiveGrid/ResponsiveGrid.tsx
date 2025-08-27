import React, { ReactNode } from 'react';
import { Box } from '@mui/material';
import { SPACING } from '../../../theme/spacing';

interface ResponsiveGridProps {
  children: ReactNode;
  columns?: {
    xs?: number;
    sm?: number; 
    md?: number;
    lg?: number;
  };
  spacing?: number;
}

const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  children,
  columns = { xs: 1, sm: 2, md: 3, lg: 4 },
  spacing = SPACING.MD
}) => {
  // Create responsive template columns based on breakpoints
  const getGridTemplateColumns = () => {
    const result: Record<string, string> = {};
    
    if (columns.xs) result.xs = `repeat(${columns.xs}, 1fr)`;
    if (columns.sm) result.sm = `repeat(${columns.sm}, 1fr)`;
    if (columns.md) result.md = `repeat(${columns.md}, 1fr)`;
    if (columns.lg) result.lg = `repeat(${columns.lg}, 1fr)`;
    
    return result;
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gap: spacing,
        gridTemplateColumns: getGridTemplateColumns()
      }}
    >
      {children}
    </Box>
  );
};

export default ResponsiveGrid;