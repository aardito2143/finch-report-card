import axios from 'axios';
import { fetchFinchData } from './finchService';
import { fetchCompanyData } from './endpoints/companyService';
import { fetchDirectoryData } from './endpoints/directoryService';

// Mock the imported services, not axios
jest.mock('./endpoints/companyService');
jest.mock('./endpoints/directoryService');

// TypeScript type assertions for the mocked functions
const mockedFetchCompanyData = fetchCompanyData as jest.MockedFunction<typeof fetchCompanyData>;
const mockedFetchDirectoryData = fetchDirectoryData as jest.MockedFunction<typeof fetchDirectoryData>;

describe('Finch Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  
  test('fetches data from Finch API successfully', async () => {
    // Setup mocks to return test data
    mockedFetchCompanyData.mockResolvedValue({
      id: 'company-123',
      legal_name: 'Test Company',
      entity: { type: 'corporation', subtype: 'llc' },
      ein: '123456789',
      primary_email: 'test@example.com',
      primary_phone_number: '555-1234',
      departments: [],
      locations: [],
      accounts: []
    });
    
    mockedFetchDirectoryData.mockResolvedValue([
      { id: 'emp-1', first_name: 'John', last_name: 'Smith', is_active: true }
    ]);
    
    const result = await fetchFinchData('test-token');
    
    // Check that mocked functions were called with the token
    expect(mockedFetchCompanyData).toHaveBeenCalledWith('test-token');
    expect(mockedFetchDirectoryData).toHaveBeenCalledWith('test-token');
    
    // Check the returned data structure
    expect(result).toEqual({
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
      employees: [
        { id: 'emp-1', first_name: 'John', last_name: 'Smith', is_active: true }
      ]
    });
  });
  
  test('handles API errors properly', async () => {
    // Mock the company fetch to throw an API error
    mockedFetchCompanyData.mockRejectedValue(
      new Error('API Error: 401 - Invalid token')
    );
    
    // Expect the fetchFinchData to throw an error
    await expect(fetchFinchData('invalid-token')).rejects.toThrow('API Error: 401 - Invalid token');
  });
  
  test('handles non-axios errors', async () => {
    // Mock to throw a general error
    mockedFetchCompanyData.mockRejectedValue(
      new Error('Failed to fetch data from Finch API')
    );
    
    // Test with a token that will cause a general error
    await expect(fetchFinchData('network-error')).rejects.toThrow('Failed to fetch data from Finch API');
  });
});