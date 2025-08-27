import React, { ReactNode } from 'react';
import { Paper, Typography, Box } from '@mui/material';

interface ViewLayoutProps {
  title: string;
  description?: string;
  dataCount?: number;
  endpoint?: string;
  children: ReactNode;
}

const ViewLayout: React.FC<ViewLayoutProps> = ({
  title,
  description,
  dataCount,
  endpoint,
  children
}) => {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" component="h2" sx={{ mb: 1 }}>
        {title}
      </Typography>
      
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {description}
        {dataCount !== undefined && (
          <> (Viewing {dataCount} record{dataCount !== 1 ? 's' : ''})</>
        )}
        {endpoint && (
          <> from the Finch API {endpoint} endpoint</>
        )}
      </Typography>
      
      <Box sx={{ mt: 3 }}>
        {children}
      </Box>
    </Box>
  );
};

export default ViewLayout;