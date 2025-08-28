/**
 * Main App Component
 *
 * Entry point and primary container for the Finch Data Review application.
 * Manages authentication, data fetching, and view selection.
 */
import React, { useState, lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { FinchData } from './types';
import { fetchFinchData, fetchIntrospectData } from './services/finchService';
import TokenInput from './components/common/TokenInput';
import ErrorBoundary from './components/common/ErrorBoundary/ErrorBoundary';
import { Box, Alert, Typography, Chip } from '@mui/material';
import Header from './components/common/Header/Header';
import { BatchIndividualResponse } from './types/models/individual';
import { BatchEmploymentResponse } from './types/models/employment';
import { FinchIntrospectResponse } from './types/models/introspect';
import logger from './utils/logger';
import LoadingIndicator from './components/common/LoadingIndicator';
import { SPACING } from './theme/spacing';

// Lazy load view components to reduce initial bundle size
const CompanyView = lazy(() => import('./components/views/CompanyView/CompanyView'));
const DirectoryView = lazy(() => import('./components/views/DirectoryView/DirectoryView'));
const IndividualView = lazy(() => import('./components/views/IndividualView/IndividualView'));
const EmploymentView = lazy(() => import('./components/views/EmploymentView/EmploymentView'));

function App() {
  const [token, setToken] = useState<string>('');
  const [data, setData] = useState<FinchData | null>(null);
  const [introspectData, setIntrospectData] = useState<FinchIntrospectResponse | null>(null);
  const [batchIndividualData, setBatchIndividualData] = useState<BatchIndividualResponse[]>([]);
  const [batchEmploymentData, setBatchEmploymentData] = useState<BatchEmploymentResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Handler for token submission
  const handleTokenSubmit = async (submittedToken: string) => {
    if (!submittedToken) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Fetch introspect data first to get payroll_provider_id
      const introspect = await fetchIntrospectData(submittedToken);
      setIntrospectData(introspect);
      
      // Fetch main Finch data
      const finchData = await fetchFinchData(submittedToken);
      setData(finchData);
      setToken(submittedToken);
      
      // If we have employees, fetch batch data for them
      if (finchData.employees && finchData.employees.length > 0) {
        const individualIds = finchData.employees.map(employee => employee.id);
        
        // Fetch batch individual data
        const { fetchBatchIndividualData } = await import('./services/endpoints/individualService');
        const individualData = await fetchBatchIndividualData(submittedToken, individualIds);
        setBatchIndividualData(individualData);
        
        // Fetch batch employment data
        const { fetchBatchEmploymentData } = await import('./services/endpoints/employmentService');
        const employmentData = await fetchBatchEmploymentData(submittedToken, individualIds);
        setBatchEmploymentData(employmentData);
      }
    } catch (error) {
      logger.error('Error fetching data', { error });
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  // Component for loading fallback
  const LoadingFallback = () => (
    <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
      <LoadingIndicator message="Loading view..." size="small" />
    </Box>
  );

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh', 
      bgcolor: 'background.default'
    }}>
      <Header />
      <Box 
        component="main" 
        sx={{ 
          px: {
            xs: SPACING.SM,
            sm: SPACING.MD,
            md: SPACING.LG
          }, 
          py: SPACING.LG, 
          maxWidth: '100%',
          width: '100%',
          mx: 'auto', 
          flex: 1
        }}
      >
        <ErrorBoundary>
          {loading ? (
            <LoadingIndicator message="Loading Finch data..." />
          ) : error ? (
            <Alert severity="error" sx={{ mb: SPACING.MD }}>
              {error}
            </Alert>
          ) : !token ? (
            <TokenInput onSubmit={handleTokenSubmit} />
          ) : (
            <>
              {/* Display Payroll Provider ID */}
              {introspectData && (
                <Box sx={{ 
                  mb: SPACING.MD, 
                  p: SPACING.MD, 
                  bgcolor: 'background.paper', 
                  borderRadius: 1,
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: 1
                }}>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 2,
                    mb: 1
                  }}>
                    <Typography 
                      variant="subtitle1" 
                      sx={{ 
                        fontWeight: 600,
                        color: 'text.primary'
                      }}
                    >
                      Payroll Provider ID:
                    </Typography>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        fontFamily: 'monospace',
                        color: 'text.primary',
                        fontWeight: 500,
                        bgcolor: 'grey.100',
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: 'grey.300'
                      }}
                    >
                      {introspectData.payroll_provider_id || 'Not available'}
                    </Typography>
                  </Box>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: 'text.secondary',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}
                  >
                    <span style={{ fontWeight: 500 }}>Connection Status:</span>
                    <Chip 
                      label={introspectData.connection_status.status}
                      size="small"
                      color={
                        introspectData.connection_status.status === 'connected' ? 'success' :
                        introspectData.connection_status.status === 'pending' ? 'warning' : 'error'
                      }
                      variant="outlined"
                    />
                  </Typography>
                </Box>
              )}
              
              <Routes>
                <Route 
                  path="/company" 
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <CompanyView company={data?.company} />
                    </Suspense>
                  } 
                />
                <Route 
                  path="/directory" 
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <DirectoryView employees={data?.employees} />
                    </Suspense>
                  } 
                />
                
                <Route 
                  path="/individuals" 
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      {data?.employees && data.employees.length > 0 ? (
                        <IndividualView
                          data={batchIndividualData}
                          isBatchData={true}
                        />
                      ) : (
                        <Box sx={{ p: SPACING.MD, textAlign: 'center', color: 'text.secondary' }}>
                          No individual data available
                        </Box>
                      )}
                    </Suspense>
                  } 
                />
                
                <Route 
                  path="/employment" 
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      {data?.employees && data.employees.length > 0 ? (
                        <EmploymentView
                          data={batchEmploymentData}
                          isBatchData={true}
                        />
                      ) : (
                        <Box sx={{ p: SPACING.MD, textAlign: 'center', color: 'text.secondary' }}>
                          No employment data available
                        </Box>
                      )}
                    </Suspense>
                  } 
                />
                
                <Route path="/" element={<Navigate to="/company" replace />} />
              </Routes>
            </>
          )}
        </ErrorBoundary>
      </Box>
    </Box>
  );
}

export default App;