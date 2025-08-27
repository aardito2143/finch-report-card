import React from 'react';
import { Box, Button } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { SPACING } from "../../../../theme/spacing";

interface ExpandButtonProps {
  expanded: boolean;
  isAnimating: boolean;
  onToggle: () => void;
  remainingCount: number;
}

export const ExpandButton: React.FC<ExpandButtonProps> = ({
  expanded,
  isAnimating,
  onToggle,
  remainingCount
}) => {
  return (
    <Box sx={{ 
      mt: SPACING.LG, 
      textAlign: 'center',
      position: 'relative',
      zIndex: 1,
      width: '100%'
    }}>
      <Button
        variant="text"
        color="primary"
        onClick={onToggle}
        endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        disabled={isAnimating}
        sx={{ fontWeight: 500 }}
      >
        {expanded ? 'Show Less' : `Show ${Math.max(0, remainingCount)} More Fields`}
      </Button>
    </Box>
  );
};