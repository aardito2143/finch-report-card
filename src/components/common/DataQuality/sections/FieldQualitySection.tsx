import React, { useState, useEffect } from 'react';
import { Box, Typography, Tooltip } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import { ColumnMetric } from '../../../../utils/dataQualityUtils';
import { SPACING } from "../../../../theme/spacing";
import { useVirtualizer } from '@tanstack/react-virtual';
import { FieldCardsGrid } from './FieldCardsGrid';
import { VirtualizedFieldCards } from './VirtualizedFieldCards';
import { ExpandButton } from './ExpandButton';

interface FieldQualitySectionProps {
  metrics: ColumnMetric[];
  visibleMetrics: ColumnMetric[];
  parentRef: React.RefObject<HTMLDivElement | null>;
  shouldVirtualize: boolean;
  isAnimating: boolean;
  isCollapsing: boolean;
  useFramerMotion: boolean;
  rowHeight: number;
  canExpand: boolean;
  expanded: boolean;
  cardsPerRow: number;
  remainingCount: number;
  onExpandToggle: () => void;
}

export const FieldQualitySection: React.FC<FieldQualitySectionProps> = ({
  metrics,
  visibleMetrics,
  parentRef,
  shouldVirtualize,
  isAnimating,
  isCollapsing,
  useFramerMotion,
  rowHeight,
  canExpand,
  expanded,
  cardsPerRow,
  remainingCount,
  onExpandToggle
}) => {
  // Set up virtualizer for large datasets
  const rowVirtualizer = useVirtualizer({
    count: Math.ceil(visibleMetrics.length / cardsPerRow),
    getScrollElement: () => parentRef.current || null,
    estimateSize: () => rowHeight,
    overscan: 3,
    measureElement: element => {
      return element?.getBoundingClientRect()?.height + 16 || rowHeight;
    }
  });

  return (
    <>
      {/* Single header for field level quality */}
      <Typography variant="subtitle2" sx={{ 
        mb: SPACING.MD, 
        display: 'flex', 
        alignItems: 'center'  
      }}>
        Field-Level Data Quality
        <Tooltip title="Shows completeness percentage for each data field">
          <InfoIcon fontSize="small" sx={{ 
            ml: SPACING.SM, 
            color: 'text.secondary', 
            fontSize: '16px' 
          }} />
        </Tooltip>
      </Typography>

      <Box 
        ref={parentRef} 
        sx={{ 
          height: shouldVirtualize ? '500px' : 'auto', 
          overflow: shouldVirtualize ? 'auto' : 'visible',
          position: 'relative'
        }}
      >
        {shouldVirtualize ? (
          <VirtualizedFieldCards
            rowVirtualizer={rowVirtualizer}
            visibleMetrics={visibleMetrics}
            currentColumnCount={cardsPerRow}
            isAnimating={isAnimating}
            isCollapsing={isCollapsing}
            useFramerMotion={useFramerMotion}
          />
        ) : (
          <FieldCardsGrid
            visibleMetrics={visibleMetrics}
            isAnimating={isAnimating}
            isCollapsing={isCollapsing}
            useFramerMotion={useFramerMotion}
            currentColumnCount={cardsPerRow}
          />
        )}
      </Box>
      
      {/* Show the expand button only if we have more metrics than fit in the specified rows */}
      {canExpand && (
        <ExpandButton
          expanded={expanded}
          isAnimating={isAnimating}
          onToggle={onExpandToggle}
          remainingCount={remainingCount}
        />
      )}
    </>
  );
};