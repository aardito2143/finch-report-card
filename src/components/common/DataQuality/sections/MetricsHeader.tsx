import React from 'react';
import { Typography, Box } from '@mui/material';
import { SPACING } from "../../../../theme/spacing";

interface MetricsHeaderProps {
  title?: string;
  description?: string;
}

export const MetricsHeader: React.FC<MetricsHeaderProps> = ({ title, description }) => {
  if (!title && !description) return null;
  
  return (
    <Box sx={{ mb: SPACING.MD }}>
      {title && (
        <Typography variant="h6" component="h3" sx={{ mb: description ? SPACING.XS : 0 }}>
          {title}
        </Typography>
      )}
      
      {description && (
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      )}
    </Box>
  );
};