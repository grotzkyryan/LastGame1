import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Users from '../users';
import { useQuery } from '@tanstack/react-query';

// Mock modules before imports
jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn()
}));

jest.mock('../../utils/trpc', () => ({
  useTRPC: () => ({
    getUsers: {
      queryOptions: () => ({
        queryKey: ['getUsers'],
        queryFn: jest.fn()
      })
    }
  })
}));




// Get the mocked implementation
const mockUseQuery = useQuery as jest.Mock;

describe('Users component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders users page title', () => {
    // Mock query result with loading state
    mockUseQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false
    });

    render(<Users />);
    
    expect(screen.getByText('Users')).toBeInTheDocument();
  });

  test('renders list of users when data is loaded', () => {
    // Mock query result with sample data
    const mockUsers = [
      { id: '1', username: 'user1' },
      { id: '2', username: 'user2' },
      { id: '3', username: 'user3' }
    ];
    
    mockUseQuery.mockReturnValue({
      data: mockUsers,
      isLoading: false,
      isError: false
    });

    render(<Users />);
    
    // Check that user items are rendered
    expect(screen.getByText('user1')).toBeInTheDocument();
    expect(screen.getByText('user2')).toBeInTheDocument();
    expect(screen.getByText('user3')).toBeInTheDocument();
  });

  test('renders empty list when no users exist', () => {
    // Mock query result with empty array
    mockUseQuery.mockReturnValue({
      data: [],
      isLoading: false,
      isError: false
    });

    render(<Users />);
    
    // The ordered list should exist but be empty
    const listElement = screen.getByRole('list');
    expect(listElement).toBeInTheDocument();
    expect(listElement.children.length).toBe(0);
  });

  test('handles undefined data gracefully', () => {
    // Mock query result with undefined data
    mockUseQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: false
    });

    render(<Users />);
    
    // The list should exist but have no items
    const listElement = screen.getByRole('list');
    expect(listElement).toBeInTheDocument();
    expect(listElement.children.length).toBe(0);
  });
});

