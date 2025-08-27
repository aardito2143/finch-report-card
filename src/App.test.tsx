import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { fetchFinchData } from './services/finchService';

// Mock finchService directly rather than relying on the axios mock
jest.mock('./services/finchService');
const mockFetchFinchData = fetchFinchData as jest.MockedFunction<typeof fetchFinchData>;

// We don't need to mock DataGrid since we're not using screen.getByTestId('data-grid')
// Instead, we'll look for actual content that should appear

describe('App Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders the header and token input form', () => {
    render(<App />);
    
    expect(screen.getByText('Finch Data Explorer')).toBeInTheDocument();
    expect(screen.getByText('Enter Finch Access Token')).toBeInTheDocument();
  });

  test('shows loading state when fetching data', async () => {
    // Setup the mock to delay the response
    mockFetchFinchData.mockImplementation(() => {
      return new Promise(resolve => {
        setTimeout(() => resolve({
          company: {
            id: 'company-123',
            legal_name: 'Test Company',
            entity: { type: 'corporation', subtype: 'llc' },
            ein: '123456789',
            primary_email: 'info@test.com',
            primary_phone_number: '123-456-7890',
            departments: [],
            locations: [],
            accounts: []
          },
          employees: []
        }), 100);
      });
    });
    
    render(<App />);
    
    // Enter a token and submit the form
    const input = screen.getByPlaceholderText('Enter your Finch access token');
    await userEvent.type(input, 'test-token');
    fireEvent.click(screen.getByRole('button', { name: /fetch data/i }));
    
    // Loading indicator should be visible
    expect(screen.getByText('Loading data...')).toBeInTheDocument();
    
    // Wait for the data to be loaded
    await waitFor(() => {
      expect(screen.queryByText('Loading data...')).not.toBeInTheDocument();
    });
  });

  test('displays error message when API call fails', async () => {
    // Setup the mock to reject with an error
    mockFetchFinchData.mockRejectedValue(new Error('API Error'));
    
    render(<App />);
    
    // Enter a token and submit the form
    const input = screen.getByPlaceholderText('Enter your Finch access token');
    await userEvent.type(input, 'invalid-token');
    fireEvent.click(screen.getByRole('button', { name: /fetch data/i }));
    
    // Error message should be displayed
    await waitFor(() => {
      expect(screen.getByText('Error: API Error')).toBeInTheDocument();
    });
  });

  test('renders data component when data is loaded', async () => {
    // Setup properly typed mock data
    const mockData = {
      company: {
        id: 'company-123',
        legal_name: 'Test Company',
        entity: { type: 'corporation', subtype: 'llc' },
        ein: '123456789',
        primary_email: 'test@example.com',
        primary_phone_number: '555-1234',
        departments: [],
        locations: [],
        accounts: []
      },
      employees: [{ 
        id: '1', 
        first_name: 'Test', 
        last_name: 'Employee',
        is_active: true
      }]
    };
    
    mockFetchFinchData.mockResolvedValue(mockData);
    
    render(<App />);
    
    // Enter a token and submit the form
    const input = screen.getByPlaceholderText('Enter your Finch access token');
    await userEvent.type(input, 'test-token');
    fireEvent.click(screen.getByRole('button', { name: /fetch data/i }));
    
    // Wait for the Company Information to appear instead of looking for data-grid
    await waitFor(() => {
      expect(screen.getByText('Company Information')).toBeInTheDocument();
    });

    // Check if the data appears in the table
    expect(screen.getByText('Test Company')).toBeInTheDocument();
  });
});
