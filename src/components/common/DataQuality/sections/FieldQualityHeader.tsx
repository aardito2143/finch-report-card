import React from 'react';
import { Typography, Tooltip } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import { SPACING } from "../../../../theme/spacing";

export const FieldQualityHeader: React.FC = () => {
  return (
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
  );
};