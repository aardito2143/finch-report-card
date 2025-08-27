import React, { ReactNode } from 'react';
import { Box, SxProps, Theme } from '@mui/material';

interface BoxGridProps {
  children: ReactNode;
  columns?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  spacing?: number;
  sx?: SxProps<Theme>;
}

/**
 * A responsive grid layout based on CSS Grid using the Box component.
 * Replaces the MUI Grid component with a simpler alternative.
 */
const BoxGrid: React.FC<BoxGridProps> = ({ 
  children, 
  columns = { xs: 1, sm: 2, md: 3 },
  spacing = 2,
  sx = {}
}) => {
  // Convert column numbers to grid template columns
  const gridTemplateColumns = Object.entries(columns).reduce(
    (acc, [breakpoint, count]) => {
      acc[breakpoint as 'xs' | 'sm' | 'md' | 'lg' | 'xl'] = `repeat(${count}, 1fr)`;
      return acc;
    },
    {} as Record<string, string>
  );

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns,
        gap: spacing,
        ...sx
      }}
    >
      {children}
    </Box>
  );
};

export default BoxGrid;