/**
 * DataQualityMetrics Component
 * 
 * Displays visual metrics about data completeness for a given dataset,
 * including both overall statistics and field-specific breakdowns.
 */

import React, { useRef } from 'react';
import { Box } from '@mui/material';
import { ColumnMetric } from '../../../utils/dataQualityUtils';
import { OverallQualitySection } from './sections/OverallQualitySection';
import { FieldQualitySection } from './sections/FieldQualitySection';
import { MetricsHeader } from './sections/MetricsHeader';
import { useEvenRowsGrid } from '../../../hooks/useEvenRowsGrid';
import { SPACING } from '../../../theme/spacing';

interface DataQualityMetricsProps {
  metrics: ColumnMetric[];
  title?: string;
  description?: string;
  statsData?: {
    total: number;
    complete: number;
    missing: number;
  };
  showOverall?: boolean;
  onExpandChange?: (expanded: boolean) => void;
  maxRowsBeforeExpand?: number;
  initialFieldLimit?: number; // Keep for backward compatibility
  isAnimating?: boolean;
  isCollapsing?: boolean; 
  useFramerMotion?: boolean;
  rowHeight?: number;
  disableVirtualization?: boolean;
}

/**
 * Main component for displaying data quality metrics
 */
const DataQualityMetrics: React.FC<DataQualityMetricsProps> = ({
  metrics,
  title = 'Data Quality Metrics',
  description,
  showOverall = true,
  statsData,
  onExpandChange,
  maxRowsBeforeExpand = 2,
  initialFieldLimit = 6,
  isAnimating = false,
  isCollapsing = false, 
  useFramerMotion = false,
  rowHeight = 180,
  disableVirtualization = false,
}) => {
  // Container ref for measuring
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Use either the new prop or the old one, prioritizing the new one
  const effectiveRowsBeforeExpand = maxRowsBeforeExpand || 
    (initialFieldLimit ? Math.ceil(initialFieldLimit / 3) : 2);
  
  // Use our new even rows grid hook
  const { 
    visibleLimit,
    canExpand,
    expanded,
    toggleExpanded,
    remainingCount,
    cardsPerRow
  } = useEvenRowsGrid({
    containerRef: containerRef as React.RefObject<HTMLElement>,
    itemCount: metrics.length,
    maxRowsBeforeExpand: effectiveRowsBeforeExpand
  });
  
  // Calculate data quality metrics
  const overallQualityPercentage = metrics.length
    ? Math.round(
        (metrics.reduce((sum, metric) => sum + metric.completeness, 0) / metrics.length) * 100
      )
    : 0;
    
  const qualityLevel = overallQualityPercentage >= 80 ? 'high' : 
                       overallQualityPercentage >= 60 ? 'medium' : 'low';
  
  // Sort metrics by completeness (lowest first)
  const sortedMetrics = [...metrics].sort((a, b) => 
    (a.completeness * 100) - (b.completeness * 100)
  );
  
  // Get visible metrics based on expanded state
  const visibleMetrics = expanded 
    ? sortedMetrics 
    : sortedMetrics.slice(0, visibleLimit);
    
  // Determine if virtualization should be used
  const shouldVirtualize = !disableVirtualization && visibleMetrics.length > 12;
  
  // Handle expand/collapse
  const handleExpandToggle = () => {
    toggleExpanded();
    if (onExpandChange) {
      onExpandChange(!expanded);
    }
  };

  return (
    <Box sx={{ width: '100%' }} ref={containerRef}>
      {/* Header section with title and description */}
      <MetricsHeader 
        title={title} 
        description={description} 
      />

      {/* Overall quality section with stats and meter */}
      {showOverall && (
        <OverallQualitySection 
          statsData={statsData}
          overallQualityPercentage={overallQualityPercentage}
          qualityLevel={qualityLevel as 'high' | 'medium' | 'low'}
        />
      )}

      {/* Field-level quality section with cards */}
      {metrics.length > 0 && (
        <Box sx={{ mt: SPACING.MD }}>
          <FieldQualitySection
            metrics={metrics}
            visibleMetrics={visibleMetrics}
            parentRef={containerRef}
            shouldVirtualize={shouldVirtualize}
            isAnimating={isAnimating}
            isCollapsing={isCollapsing}
            useFramerMotion={useFramerMotion}
            rowHeight={rowHeight}
            canExpand={canExpand}
            expanded={expanded}
            cardsPerRow={cardsPerRow}
            remainingCount={remainingCount}
            onExpandToggle={handleExpandToggle}
          />
        </Box>
      )}
    </Box>
  );
};

export default React.memo(DataQualityMetrics);