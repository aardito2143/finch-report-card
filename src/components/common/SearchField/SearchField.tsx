import React from 'react';
import { TextField, Box, Typography, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface SearchFieldProps {
  searchTerm: string;
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  resultCount: number;
}

const SearchField: React.FC<SearchFieldProps> = ({ 
  searchTerm, 
  onSearchChange, 
  resultCount 
}) => {
  return (
    <Box sx={{ mb: 2, maxWidth: 500 }}>
      <TextField
        fullWidth
        placeholder="Search..."
        value={searchTerm}
        onChange={onSearchChange}
        variant="outlined"
        size="small"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
      {searchTerm && (
        <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
          Found {resultCount} result{resultCount !== 1 ? 's' : ''}
        </Typography>
      )}
    </Box>
  );
};

export default SearchField;