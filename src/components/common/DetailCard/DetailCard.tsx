import React from 'react';
import { 
  Box, 
  Card, 
  CardContent, 
  CardHeader, 
  Typography, 
  Divider
} from '@mui/material';

interface DetailCardProps {
  title: string;
  data: Record<string, any>;
}

const DetailCard: React.FC<DetailCardProps> = ({ title, data }) => {
  if (!data) return null;
  
  return (
    <Card 
      variant="outlined" 
      sx={{ 
        mb: 3,
        borderRadius: 1,
        boxShadow: 0,
        border: '1px solid',
        borderColor: 'divider'
      }}
    >
      <CardHeader 
        title={title} 
        sx={{ 
          p: 2, 
          pb: 1, 
          '& .MuiCardHeader-title': { 
            fontSize: '1.1rem', 
            fontWeight: 500 
          } 
        }} 
      />
      <Divider />
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {Object.entries(data).map(([key, value]) => (
            <Box key={key} sx={{ display: 'flex' }}>
              <Typography 
                variant="body2" 
                sx={{ 
                  flex: '0 0 220px', 
                  fontWeight: 500,
                  color: 'text.secondary'
                }}
              >
                {key}:
              </Typography>
              <Typography variant="body2" sx={{ flex: 1 }}>
                {value !== null && value !== undefined
                  ? String(value)
                  : <Typography component="span" sx={{ fontStyle: 'italic', color: 'text.disabled' }}>
                      Not provided
                    </Typography>
                }
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default DetailCard;