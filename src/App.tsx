/**
 * Main App Component
 *
 * Entry point and primary container for the Finch Data Review application.
 * Manages authentication, data fetching, and view selection.
 */
import React, { useState, lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { FinchData } from './types';
import { fetchFinchData } from './services/finchService';
import TokenInput from './components/common/TokenInput';
import ErrorBoundary from './components/common/ErrorBoundary/ErrorBoundary';
import { Box, Alert } from '@mui/material';
import Header from './components/common/Header/Header';
import { BatchIndividualResponse } from './types/models/individual';
import { BatchEmploymentResponse } from './types/models/employment';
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
          maxWidth: '100%',  // Was previously 1200px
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
          )}
        </ErrorBoundary>
      </Box>
    </Box>
  );
}

export default App;