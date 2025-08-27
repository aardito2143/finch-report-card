import React, { useState, useRef } from 'react';
import { Box } from '@mui/material';
import { ColumnMetric } from '../../../utils/dataQualityUtils';
import DataQualityMetrics from "./DataQualityMetrics";
import CardContainer from '../CardContainer';
import { SPACING } from "../../../theme/spacing";
import { SxProps, Theme } from '@mui/system';
import { motion, AnimatePresence } from 'framer-motion';

interface DataQualitySectionProps {
  metrics: ColumnMetric[];
  title?: string;
  showDetails?: boolean;
  sx?: SxProps<Theme>;
  rowHeight?: number;
  disableVirtualization?: boolean; // Add this prop
}

/**
 * Standardized component for displaying data quality metrics across all pages
 * Maintains consistent sizing, placement and appearance
 * Uses Framer Motion for smooth animations
 */
const DataQualitySection: React.FC<DataQualitySectionProps> = ({
  metrics,
  title = 'Data Quality',
  showDetails = true,
  sx,
  rowHeight,
  disableVirtualization = false // Default to false
}) => {
  // State to track if expanded fields are showing
  const [isExpanded, setIsExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // Calculate statistics
  const totalCells = metrics.reduce((sum, metric) => sum + metric.totalCount, 0);
  const missingCells = metrics.reduce((sum, metric) => sum + metric.missingCount, 0);
  const completeCells = totalCells - missingCells;
  
  // Function to handle expansion state changes - passed to DataQualityMetrics
  const handleExpandChange = (expanded: boolean) => {
    setIsExpanded(expanded);
  };
  
  // Calculate min height based on screen size
  const minHeight = metrics.length <= 3 ? 400 : 480;
  
  return (
    <Box 
      sx={{ 
        width: '100%',
        mb: SPACING.LG,
        ...(sx || {}) 
      }}
    >
      <CardContainer 
        title={title}
        sx={{ 
          minHeight: 'auto',
          overflow: 'hidden'
        }}
      >
        <motion.div
          ref={contentRef}
          animate={{ 
            height: isExpanded ? 'auto' : minHeight,
            opacity: 1
          }}
          initial={false}
          transition={{ 
            height: { 
              duration: 0.5,
              ease: [0.4, 0, 0.2, 1] // Matches cubic-bezier from previous implementation
            },
            opacity: { duration: 0.3 }
          }}
          style={{ 
            overflow: 'hidden',
            position: 'relative',
            minHeight: minHeight
          }}
        >
          <DataQualityMetrics 
            metrics={metrics} 
            title="" 
            description="" 
            onExpandChange={handleExpandChange}
            statsData={{
              total: totalCells,
              complete: completeCells,
              missing: missingCells
            }}
            initialFieldLimit={6}
            useFramerMotion={true}
            rowHeight={rowHeight}
            disableVirtualization={disableVirtualization} // Pass it through
          />
        </motion.div>
      </CardContainer>
    </Box>
  );
};

export default DataQualitySection;