import React, { useEffect, useState, useRef } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { SPACING } from '../../../theme/spacing';

// Update the StandardDebug interface to accept a potentially null ref
interface StandardDebugProps {
  endpoint?: string;
  componentRef?: React.RefObject<HTMLDivElement | null>;  // Changed from HTMLDivElement to HTMLDivElement | null
  showBoxDimensions?: boolean;
}

/**
 * A standardized debug component that shows consistent layout information
 * across all pages to help with debugging UI layout issues.
 */
const StandardDebug: React.FC<StandardDebugProps> = ({
  endpoint,
  componentRef,
  showBoxDimensions = true
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);
  const [containerHeight, setContainerHeight] = useState<number | null>(null);
  const [paperWidth, setPaperWidth] = useState<number | null>(null);
  const [paperHeight, setPaperHeight] = useState<number | null>(null);

  useEffect(() => {
    // Function to update measurements
    const updateMeasurements = () => {
      setWindowWidth(window.innerWidth);
      
      // Main container (layout container)
      const container = document.querySelector('div[data-endpoint]');
      if (container) {
        setContainerWidth(container.clientWidth);
        setContainerHeight(container.clientHeight);
      }
      
      // Current component's paper
      if (containerRef.current) {
        setPaperWidth(containerRef.current.clientWidth);
        setPaperHeight(containerRef.current.clientHeight);
      }
      
      // Component ref passed in props
      if (componentRef?.current) {
        setPaperWidth(componentRef.current.clientWidth);
        setPaperHeight(componentRef.current.clientHeight);
      }
    };
    
    // Initial measurement - run on a slight delay to ensure DOM is fully rendered
    setTimeout(updateMeasurements, 0);
    
    // Update on resize
    window.addEventListener('resize', updateMeasurements);
    
    // Use ResizeObserver for more accurate measurements
    const resizeObserver = new ResizeObserver(updateMeasurements);
    
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    
    if (componentRef?.current) {
      resizeObserver.observe(componentRef.current);
    }
    
    return () => {
      window.removeEventListener('resize', updateMeasurements);
      resizeObserver.disconnect();
    };
  }, [componentRef]);

  return (
    <Paper 
      ref={containerRef}
      elevation={0}
      sx={{ 
        mb: SPACING.MD, 
        p: SPACING.SM,
        border: '1px dashed #888', 
        borderRadius: 1,
        backgroundColor: 'rgba(200, 200, 200, 0.1)',
        width: '100%',
        boxSizing: 'border-box',
        overflow: 'auto'
      }}
    >
      <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 500 }}>
        Layout Debug
      </Typography>
      
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box>
          <Typography variant="caption" display="block">
            Window width: <Box component="span" sx={{ fontWeight: 'bold' }}>{windowWidth}px</Box>
          </Typography>
          
          <Typography variant="caption" display="block">
            Container width: <Box component="span" sx={{ fontWeight: 'bold' }}>
              {containerWidth ? `${containerWidth}px` : 'unknown'}
            </Box>
          </Typography>
          
          {showBoxDimensions && (
            <>
              <Typography variant="caption" display="block">
                Container height: <Box component="span" sx={{ fontWeight: 'bold' }}>
                  {containerHeight ? `${containerHeight}px` : 'unknown'}
                </Box>
              </Typography>
              
              <Typography variant="caption" display="block">
                Paper width: <Box component="span" sx={{ fontWeight: 'bold' }}>
                  {paperWidth ? `${paperWidth}px` : 'unknown'}
                </Box>
              </Typography>
              
              <Typography variant="caption" display="block">
                Paper height: <Box component="span" sx={{ fontWeight: 'bold' }}>
                  {paperHeight ? `${paperHeight}px` : 'unknown'}
                </Box>
              </Typography>
            </>
          )}
        </Box>
        
        {endpoint && (
          <Box>
            <Typography variant="caption" display="block">
              Endpoint: <Box component="span" sx={{ fontWeight: 'bold' }}>{endpoint}</Box>
            </Typography>
          </Box>
        )}
      </Box>
    </Paper>
  );
};

export default StandardDebug;