import React from 'react';
import { Paper, Typography } from '@mui/material';
import { SPACING } from '../../../../theme/spacing';

interface EmptyStateProps {
  message: string;
}

/**
 * Empty state component to display when there's no data
 */
const EmptyState: React.FC<EmptyStateProps> = ({ message }) => {
  return (
    <Paper sx={{ p: SPACING.MD, textAlign: 'center', color: 'text.secondary', borderRadius: 1, width: '100%' }}>
      <Typography variant="body2">{message}</Typography>
    </Paper>
  );
};

export default EmptyState;