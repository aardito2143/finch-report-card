import React from 'react';
import { Box } from '@mui/material';
import { ColumnMetric } from '../../../../utils/dataQualityUtils';
import { motion } from 'framer-motion';
// Update the import to accept a more flexible Virtualizer type
import { Virtualizer } from '@tanstack/react-virtual';
import BoxGrid from '../../layout/BoxGrid';
import FieldMetricCard from '../components/FieldMetricCard';

interface VirtualizedFieldCardsProps {
  // Make the rowVirtualizer more flexible with the generic type
  rowVirtualizer: Virtualizer<any, any>; 
  visibleMetrics: ColumnMetric[];
  currentColumnCount: number;
  isAnimating: boolean;
  isCollapsing: boolean;
  useFramerMotion: boolean;
}

export const VirtualizedFieldCards: React.FC<VirtualizedFieldCardsProps> = ({
  rowVirtualizer,
  visibleMetrics,
  currentColumnCount,
  isAnimating,
  isCollapsing,
  useFramerMotion
}) => {
  return (
    <Box 
      sx={{ 
        height: `${rowVirtualizer.getTotalSize()}px`,
        width: '100%',
        position: 'relative'
      }}
    >
      {rowVirtualizer.getVirtualItems().map(virtualRow => {
        const rowStartIndex = virtualRow.index * currentColumnCount;
        const rowEndIndex = Math.min(rowStartIndex + currentColumnCount, visibleMetrics.length);
        const rowMetrics = visibleMetrics.slice(rowStartIndex, rowEndIndex);
        
        return (
          <Box
            key={virtualRow.index}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: virtualRow.size,
              transform: `translateY(${virtualRow.start}px)`,
              paddingBottom: '16px'
            }}
          >
            <BoxGrid 
              columns={getResponsiveColumns(currentColumnCount)}
              spacing={3}
              sx={{
                opacity: isAnimating ? (isCollapsing ? 0.6 : 0.9) : 1,
                transition: isCollapsing ? 'opacity 0.6s ease-in' : 'opacity 0.45s ease-out'
              }}
            >
              {rowMetrics.map((metric) => (
                <motion.div
                  key={metric.field || metric.name}
                  layout={useFramerMotion}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    opacity: { duration: 0.25 },
                    scale: { duration: 0.25 }
                  }}
                >
                  <FieldMetricCard metric={metric} />
                </motion.div>
              ))}
            </BoxGrid>
          </Box>
        );
      })}
    </Box>
  );
};

// Helper function to get responsive column configuration
function getResponsiveColumns(count: number) {
  return { 
    xs: 1, 
    sm: Math.min(2, count), 
    md: Math.min(3, count), 
    lg: Math.min(4, count), 
    xl: Math.min(5, count)
  };
}