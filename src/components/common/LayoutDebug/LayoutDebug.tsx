import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';

const LayoutDebug: React.FC = () => {
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  useEffect(() => {
    // Find the parent Box with maxWidth: 1200px
    const container = document.querySelector('div[data-endpoint]');
    if (container) {
      setContainerWidth(container.clientWidth);
      
      // Optional: Add resize listener to update width on window resize
      const handleResize = () => setContainerWidth(container.clientWidth);
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return (
    <Box 
      sx={{ 
        mb: 2, 
        p: 2, 
        border: '1px dashed #888', 
        bgcolor: 'background.paper',
        display: 'block'
      }}
    >
      <Typography variant="subtitle2" gutterBottom>Layout Debug</Typography>
      <Typography variant="caption" display="block">
        Window width: <Box component="span" sx={{ fontWeight: 'bold' }}>{window.innerWidth}px</Box>
      </Typography>
      <Typography variant="caption" display="block">
        Container width: <Box component="span" sx={{ fontWeight: 'bold' }}>
          {containerWidth ? `${containerWidth}px` : 'unknown'}
        </Box>
      </Typography>
    </Box>
  );
};

export default LayoutDebug;