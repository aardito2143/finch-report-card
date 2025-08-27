import React from 'react';
import { Box, Typography } from '@mui/material';
import { SPACING } from "../../../../theme/spacing";

interface StatsDisplayProps {
  total: number;
  complete: number;
  missing: number;
}

const StatsDisplay: React.FC<StatsDisplayProps> = ({ total, complete, missing }) => {
  return (
    <Box 
      sx={{ 
        width: '100%',
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: SPACING.SM
      }}
    >
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: SPACING.XS }}>
          Total Cells
        </Typography>
        <Typography variant="body1" fontWeight="medium">
          {total}
        </Typography>
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box sx={{ textAlign: 'center', flex: 1 }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: SPACING.XS }}>
            Complete
          </Typography>
          <Typography variant="body2" fontWeight="medium">
            {complete}
            <Typography component="span" variant="caption" color="text.secondary" sx={{ ml: SPACING.XS }}>
              ({Math.round(complete / (total || 1) * 100)}%)
            </Typography>
          </Typography>
        </Box>
        
        <Box sx={{ textAlign: 'center', flex: 1 }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: SPACING.XS }}>
            Missing
          </Typography>
          <Typography variant="body2" fontWeight="medium" color={missing > 0 ? 'error.main' : 'text.primary'}>
            {missing}
            <Typography component="span" variant="caption" color="text.secondary" sx={{ ml: SPACING.XS }}>
              ({Math.round(missing / (total || 1) * 100)}%)
            </Typography>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default StatsDisplay;