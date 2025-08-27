import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Box } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import Tooltip from '@mui/material/Tooltip';
// Remove CSS import
// // Removed during MUI migration: import "../../../styles/components/forms.css";

interface TokenInputProps {
  onSubmit: (token: string) => void;
}

const TokenInput: React.FC<TokenInputProps> = ({ onSubmit }) => {
  const [token, setToken] = useState<string>('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (token.trim()) {
      onSubmit(token.trim());
    }
  };
  
  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Paper sx={{ p: 3, borderRadius: 1 }}>
        <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
          Enter Finch API Access Token
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Please provide your Finch API token to fetch and review your company and employee data.
          <Tooltip title="Get a sandbox token from the Finch developer portal" arrow>
            <InfoIcon fontSize="small" sx={{ ml: 1, verticalAlign: 'middle', cursor: 'help' }} />
          </Tooltip>
        </Typography>
        
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            variant="outlined"
            label="Access Token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Enter your Finch API token here"
            sx={{ mb: 3 }}
          />
          
          <Button 
            type="submit" 
            variant="contained" 
            color="primary" 
            disabled={!token.trim()}
            fullWidth
            sx={{ mt: 1 }}
          >
            Submit
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default TokenInput;