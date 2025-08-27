import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { SPACING } from '../../../theme/spacing';

interface EmptyStateProps {
  message: string;
  icon?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({ 
  message, 
  icon 
}) => {
  return (
    <Paper 
      sx={{ 
        p: SPACING.LG, 
        textAlign: 'center', 
        color: 'text.secondary', 
        borderRadius: 1 
      }}
    >
      {icon && (
        <Box sx={{ mb: SPACING.MD }}>
          {icon}
        </Box>
      )}
      <Typography variant="body1">
        {message}
      </Typography>
    </Paper>
  );
};

export default EmptyState;