import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { SPACING } from '../../../theme/spacing';

interface LoadingIndicatorProps {
  message?: string;
  size?: 'small' | 'medium' | 'large';
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ 
  message = 'Loading data...',
  size = 'medium'
}) => {
  // Convert size name to pixel value
  const getSize = () => {
    switch (size) {
      case 'small': return 24;
      case 'large': return 48;
      default: return 40;
    }
  };

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center', 
        justifyContent: 'center',
        py: SPACING.XL
      }}
    >
      <CircularProgress size={getSize()} />
      {message && (
        <Typography 
          variant="body2" 
          color="text.secondary" 
          sx={{ mt: SPACING.MD }}
        >
          {message}
        </Typography>
      )}
    </Box>
  );
};

export default LoadingIndicator;