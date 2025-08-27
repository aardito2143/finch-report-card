import React from 'react';
import { ColumnMetric } from '../../../../utils/dataQualityUtils';
import BoxGrid from '../../layout/BoxGrid';
import FieldMetricCard from '../components/FieldMetricCard';
import { motion, AnimatePresence } from 'framer-motion';

interface FieldCardsGridProps {
  visibleMetrics: ColumnMetric[];
  isAnimating: boolean;
  isCollapsing: boolean;
  useFramerMotion: boolean;
  currentColumnCount: number;
}

export const FieldCardsGrid: React.FC<FieldCardsGridProps> = ({
  visibleMetrics,
  isAnimating,
  isCollapsing,
  useFramerMotion,
  currentColumnCount
}) => {
  return (
    <BoxGrid 
      columns={getResponsiveColumns(currentColumnCount)}
      spacing={3}
      sx={{
        opacity: isAnimating ? (isCollapsing ? 0.6 : 0.9) : 1,
        transition: isCollapsing ? 'opacity 0.6s ease-in' : 'opacity 0.45s ease-out'
      }}
    >
      <AnimatePresence mode="sync">
        {visibleMetrics.map((metric) => (
          <motion.div 
            key={metric.field || metric.name}
            layout={useFramerMotion}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ 
              opacity: { duration: 0.25 },
              scale: { duration: 0.25 },
              layout: { duration: 0.4 }
            }}
          >
            <FieldMetricCard metric={metric} />
          </motion.div>
        ))}
      </AnimatePresence>
    </BoxGrid>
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