import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import DataGrid from './index';

// Mock the Table component
jest.mock('../common/Table', () => {
  return function MockTable({ headers, rows }: { headers: string[], rows: any[], rawHeaders?: string[] }) {
    return (
      <div data-testid="mock-table">
        <div data-testid="headers">{JSON.stringify(headers)}</div>
        <div data-testid="rows">{JSON.stringify(rows)}</div>
      </div>
    );
  };
});

describe('DataGrid Component', () => {
  const mockCompanyData = {
    id: 'company-123',
    legal_name: 'Test Company Inc.',
    entity: { type: 'corporation', subtype: 'llc' },
    ein: '123456789',
    primary_email: 'test@example.com',
    primary_phone_number: '555-1234',
    departments: [],
    locations: [],
    accounts: []
  };
  
  const mockEmployeesData = [
    { id: 'emp-1', first_name: 'John', last_name: 'Doe', is_active: true },
    { id: 'emp-2', first_name: 'Jane', last_name: 'Smith', is_active: true }
  ];
  
  const mockData = {
    company: mockCompanyData,
    employees: mockEmployeesData
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders with company data tab selected by default', () => {
    render(<DataGrid data={mockData} />);
    
    // Check that the company tab is active
    const companyTab = screen.getByText('Company');
    expect(companyTab).toHaveClass('active');
    
    // Employee tab should not be active
    const employeeTab = screen.getByText(/Employees/);
    expect(employeeTab).not.toHaveClass('active');
    
    // Check for company information is displayed
    expect(screen.getByText('Company Information')).toBeInTheDocument();
  });

  test('switches to employee data when employees tab is clicked', () => {
    render(<DataGrid data={mockData} />);
    
    // Click on the employees tab
    fireEvent.click(screen.getByText(/Employees/));
    
    // Now the employees tab should be active
    expect(screen.getByText(/Employees/)).toHaveClass('active');
    expect(screen.getByText('Company')).not.toHaveClass('active');
    
    // Check that employee directory is displayed
    expect(screen.getByText('Employee Directory')).toBeInTheDocument();
    // Check for the search input
    expect(screen.getByPlaceholderText('Search employees by name, ID, or department...')).toBeInTheDocument();
  });

  test('handles empty data gracefully', () => {
    render(<DataGrid data={{}} />);
    
    // Should show "No company data available" message
    expect(screen.getByText('No company data available')).toBeInTheDocument();
    
    // Click on employees tab
    fireEvent.click(screen.getByText(/Employees/));
    
    // Should show "No employee data available" message
    expect(screen.getByText('No employee data available')).toBeInTheDocument();
  });
});