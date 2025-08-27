import React from 'react';
import { render, screen } from '@testing-library/react';
import Table from './index';

describe('Table Component', () => {
  const sampleHeaders = ['ID', 'Name', 'Email'];
  const sampleRawHeaders = ['id', 'name', 'email'];
  const sampleRows = [
    { id: '1', name: 'John Doe', email: 'john@example.com' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com' }
  ];

  test('renders table with headers', () => {
    render(<Table headers={sampleHeaders} rawHeaders={sampleRawHeaders} rows={sampleRows} />);
    
    sampleHeaders.forEach(header => {
      expect(screen.getByText(header)).toBeInTheDocument();
    });
  });

  test('renders table with row data', () => {
    render(<Table headers={sampleHeaders} rawHeaders={sampleRawHeaders} rows={sampleRows} />);
    
    // Check all cell values are rendered
    sampleRows.forEach(row => {
      Object.values(row).forEach(value => {
        expect(screen.getByText(value)).toBeInTheDocument();
      });
    });
  });

  test('handles missing data in rows', () => {
    const rowsWithMissingData = [
      { id: '1', name: 'John Doe' }, // missing email
      { id: '2', email: 'jane@example.com' } // missing name
    ];
    
    render(<Table headers={sampleHeaders} rawHeaders={sampleRawHeaders} rows={rowsWithMissingData} />);
    
    // The table should still render without errors
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('jane@example.com')).toBeInTheDocument();
    
    // Count table cells - should have 6 cells (2 rows × 3 columns)
    const cells = screen.getAllByRole('cell');
    expect(cells).toHaveLength(6);
  });

  test('renders empty table when no data is provided', () => {
    render(<Table headers={[]} rawHeaders={[]} rows={[]} />);
    
    // Table should render but without any data
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });
});