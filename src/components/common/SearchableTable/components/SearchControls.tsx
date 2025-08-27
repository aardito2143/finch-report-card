import React from 'react';
import { 
  Box, TextField, Typography, FormControlLabel, 
  Checkbox, Tooltip
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { SPACING } from '../../../../theme/spacing';

interface SearchControlsProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  showOnlyNulls: boolean;
  setShowOnlyNulls: (show: boolean) => void;
  resultCount: number;
  searchPlaceholder: string;
}

/**
 * Search controls for filtering table data
 */
const SearchControls: React.FC<SearchControlsProps> = ({
  searchTerm,
  setSearchTerm,
  showOnlyNulls,
  setShowOnlyNulls,
  resultCount,
  searchPlaceholder
}) => {
  return (
    <Box sx={{ 
      display: 'flex', 
      alignItems: 'center',
      mb: SPACING.MD,
      flexWrap: 'wrap',
      gap: 1
    }}>
      <TextField
        placeholder={searchPlaceholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        InputProps={{
          startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
          sx: { borderRadius: 1 }
        }}
        size="small"
        sx={{ flex: 1, minWidth: '200px', maxWidth: '400px' }}
      />
      
      <Tooltip title="Show only rows containing empty values or null data">
        <FormControlLabel
          control={
            <Checkbox
              checked={showOnlyNulls}
              onChange={(e) => setShowOnlyNulls(e.target.checked)}
              size="small"
              color="primary"
            />
          }
          label="Show rows with empty values"
          sx={{ ml: 1 }}
        />
      </Tooltip>
      
      {(searchTerm || showOnlyNulls) && (
        <Typography variant="caption" color="text.secondary" sx={{ ml: SPACING.SM }}>
          Found {resultCount} result{resultCount !== 1 ? 's' : ''}
        </Typography>
      )}
    </Box>
  );
};

export default SearchControls;