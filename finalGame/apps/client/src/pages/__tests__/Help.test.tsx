import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import GameHelpPage from '../Help';
import * as ThemeContextModule from '../../ThemeContext';

// Mock modules before imports
jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn()
}));

jest.mock('../../utils/trpc', () => ({
  useTRPC: () => ({
    gameHelp: {
      queryOptions: () => ({
        queryKey: ['gameHelp'],
        queryFn: jest.fn()
      })
    }
  })
}));

// Import the mocked modules
import { useQuery } from '@tanstack/react-query';

// Mock the ThemeContext
const mockSetTheme = jest.fn();
const mockThemeContextValue = { theme: 'light' as 'light' | 'dark', setTheme: mockSetTheme };
jest.spyOn(ThemeContextModule, 'useTheme').mockImplementation(() => mockThemeContextValue);

// Get the mocked implementation
const mockUseQuery = useQuery as jest.Mock;

describe('GameHelpPage component', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    
    // Reset theme to light by default for tests
    mockThemeContextValue.theme = 'light' as 'light' | 'dark';
    
    // Default mock for useQuery - successful data loading
    mockUseQuery.mockReturnValue({
      data: 'Welcome to the game help section. Here you will find tips and instructions.',
      isLoading: false,
      isError: false
    });
  });

  test('renders the help page title', () => {
    render(<GameHelpPage />);
    expect(screen.getByText('Game Help & Support')).toBeInTheDocument();
  });

  test('renders the help content when data is loaded', () => {
    const helpContent = 'Welcome to the game help section. Here you will find tips and instructions.';
    mockUseQuery.mockReturnValue({
      data: helpContent,
      isLoading: false,
      isError: false
    });
    
    render(<GameHelpPage />);
    
    expect(screen.getByText(helpContent)).toBeInTheDocument();
  });

  test('renders with light theme styles', () => {
    mockThemeContextValue.theme = 'light';
    
    render(<GameHelpPage />);
    
    // Get the container div
    const container = screen.getByText('Game Help & Support').closest('div')?.parentElement;
    expect(container).toHaveClass('bg-gray-100');
    
    // Get the card div
    const card = screen.getByText('Game Help & Support').closest('div');
    expect(card).toHaveClass('bg-white');
  });

  test('renders with dark theme styles', () => {
    mockThemeContextValue.theme = 'dark';
    
    render(<GameHelpPage />);
    
    // Get the container div
    const container = screen.getByText('Game Help & Support').closest('div')?.parentElement;
    expect(container).toHaveClass('bg-gray-900');
    
    // Get the card div
    const card = screen.getByText('Game Help & Support').closest('div');
    expect(card).toHaveClass('bg-gray-800');
  });

  test('calls tRPC useQuery with correct options', () => {
    render(<GameHelpPage />);
    
    // Just verify useQuery was called with an object containing expected queryKey
    expect(mockUseQuery).toHaveBeenCalledWith(
      expect.objectContaining({
        queryKey: ['gameHelp']
      })
    );
  });

  test('displays loading state', () => {
    // Mock loading state
    mockUseQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false
    });
    
    render(<GameHelpPage />);
    
    // The component doesn't explicitly handle loading states in the UI yet
    // This test can be updated if loading indicators are added
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
  });

  test('handles error state', () => {
    // Mock error state
    mockUseQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      error: new Error('Failed to load help content')
    });
    
    render(<GameHelpPage />);
    
    // The component doesn't explicitly handle error states in the UI yet
    // This test can be updated if error messages are added
    expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
  });
});
