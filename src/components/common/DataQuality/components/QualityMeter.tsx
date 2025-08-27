import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { SPACING } from "../../../../theme/spacing";

interface QualityMeterProps {
  percentage: number;
  showPercentage?: boolean;
  showLabel?: boolean;
  height?: number;
}

const QualityMeter: React.FC<QualityMeterProps> = ({
  percentage,
  showPercentage = true,
  showLabel = true,
  height = 10,
}) => {
  const theme = useTheme();
  
  // Determine quality level and color based on percentage
  const qualityLevel = percentage >= 80 ? 'high' : 
                       percentage >= 60 ? 'medium' : 'low';
  
  const color = theme.palette[
    qualityLevel === 'high' ? 'secondary' : 
    qualityLevel === 'medium' ? 'warning' : 'error'
  ].main;

  return (
    <Box>
      {showPercentage && (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography
            variant="h6"
            component="span"
            sx={{ 
              fontWeight: 600, 
              fontSize: 24,
              color
            }}
          >
            {Math.round(percentage)}%
          </Typography>
          
          {showLabel && (
            <Typography
              variant="body2"
              component="span"
              sx={{ ml: SPACING.XS, color: 'text.secondary' }}
            >
              Complete
            </Typography>
          )}
        </Box>
      )}
      
      <Box
        sx={{
          height: `${height}px`,
          bgcolor: 'rgba(0, 0, 0, 0.1)',
          borderRadius: `${height / 2}px`,
          my: SPACING.SM,
          overflow: 'hidden'
        }}
      >
        <Box
          sx={{
            height: '100%',
            width: `${percentage}%`,
            borderRadius: `${height / 2}px`,
            bgcolor: color,
            transition: 'width 0.5s ease'
          }}
        />
      </Box>
    </Box>
  );
};

export default QualityMeter;