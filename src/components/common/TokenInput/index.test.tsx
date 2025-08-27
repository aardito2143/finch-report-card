import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TokenInput from '.';

describe('TokenInput Component', () => {
  const mockSubmit = jest.fn();
  
  beforeEach(() => {
    mockSubmit.mockClear();
  });

  test('renders the token input form', () => {
    render(<TokenInput onSubmit={mockSubmit} />);
    
    expect(screen.getByText('Enter Finch Access Token')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your Finch access token')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /fetch data/i })).toBeInTheDocument();
  });

  test('submit button is disabled when input is empty', () => {
    render(<TokenInput onSubmit={mockSubmit} />);
    
    const submitButton = screen.getByRole('button', { name: /fetch data/i });
    expect(submitButton).toBeDisabled();
  });

  test('submit button is enabled when input has text', async () => {
    render(<TokenInput onSubmit={mockSubmit} />);
    
    const input = screen.getByPlaceholderText('Enter your Finch access token');
    await userEvent.type(input, 'test-token');
    
    const submitButton = screen.getByRole('button', { name: /fetch data/i });
    expect(submitButton).not.toBeDisabled();
  });

  test('calls onSubmit with token when form is submitted', async () => {
    render(<TokenInput onSubmit={mockSubmit} />);
    
    const input = screen.getByPlaceholderText('Enter your Finch access token');
    await userEvent.type(input, 'test-token');
    
    const submitButton = screen.getByRole('button', { name: /fetch data/i });
    fireEvent.click(submitButton);
    
    expect(mockSubmit).toHaveBeenCalledWith('test-token');
  });

  test('trims whitespace from token before submitting', async () => {
    render(<TokenInput onSubmit={mockSubmit} />);
    
    const input = screen.getByPlaceholderText('Enter your Finch access token');
    await userEvent.type(input, '  test-token  ');
    
    const submitButton = screen.getByRole('button', { name: /fetch data/i });
    fireEvent.click(submitButton);
    
    expect(mockSubmit).toHaveBeenCalledWith('test-token');
  });
});