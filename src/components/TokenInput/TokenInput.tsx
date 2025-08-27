import React, { useState } from 'react';
import { TextField, Button, Paper, Box, Typography } from '@mui/material';
// Styles are now imported in main.css, no need for component-specific import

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
    <Paper elevation={2} className="token-input-container">
      <Typography variant="h6" component="h2" gutterBottom>
        Enter Finch Access Token
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        Provide your Finch API access token to retrieve and review employee data
      </Typography>
      
      <form onSubmit={handleSubmit} className="token-form">
        <TextField
          fullWidth
          label="Access Token"
          variant="outlined"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Enter your Finch access token"
          margin="normal"
          required
        />
        <Box sx={{ mt: 2 }}>
          <Button 
            variant="contained" 
            color="primary" 
            type="submit" 
            disabled={!token.trim()}
          >
            Fetch Data
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default TokenInput;