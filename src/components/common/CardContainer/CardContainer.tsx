import React, { useRef, ReactNode, useEffect, useState } from 'react';
import { Box, Paper, Typography, SxProps, Theme } from '@mui/material';
import { SPACING } from '../../../theme/spacing';
import StandardDebug from '../StandardDebug';

interface CardContainerProps {
  children: ReactNode;
  title?: string;
  showDebug?: boolean;
  sx?: SxProps<Theme>;
  minHeight?: number | string;
}

const CardContainer: React.FC<CardContainerProps> = ({ 
  children, 
  title,
  showDebug = false,
  sx = {},
  minHeight = 'auto'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRendered, setIsRendered] = useState(false);
  
  // Use effect to set isRendered after mount
  useEffect(() => {
    setIsRendered(true);
  }, []);
  
  return (
    <Paper 
      ref={containerRef}
      elevation={0} 
      sx={{ 
        p: SPACING.MD, 
        borderRadius: 1, 
        border: '1px solid',
        borderColor: 'divider',
        width: '100%',
        maxWidth: '100%',
        boxSizing: 'border-box',
        mb: SPACING.MD,
        overflow: 'visible',
        height: 'auto',
        minHeight: minHeight === 'auto' ? undefined : minHeight,
        ...sx
      }}
    >
      {title && (
        <Typography variant="h6" component="h3" sx={{ mb: SPACING.MD }}>
          {title}
        </Typography>
      )}
      
      {/* Render debug component always, it will handle its own ref use */}
      {showDebug && (
        <StandardDebug componentRef={containerRef} />
      )}
      
      <Box sx={{ width: '100%', maxWidth: '100%' }}>
        {children}
      </Box>
    </Paper>
  );
};

export default CardContainer;