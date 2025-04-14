import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import GameHelpPage from '../Help';
import * as ThemeContextModule from '../../ThemeContext';

// Mock modules before imports
jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn()
}));

// Mock react-router-dom
jest.mock('react-router-dom', () => ({
  useNavigate: () => jest.fn(),
  Link: ({ children, ...props }: any) => <a {...props}>{children}</a>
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
    
    const { container } = render(<GameHelpPage />);
    
    // Just check that the background class exists somewhere in the container
    expect(container.innerHTML).toContain('bg-gray-100');
    
    // Check the heading has the expected styling
    const heading = screen.getByText('Game Help & Support');
    expect(heading).toBeInTheDocument();
    expect(heading.tagName).toBe('H1');
  });

  test('renders with dark theme styles', () => {
    mockThemeContextValue.theme = 'dark';
    
    const { container } = render(<GameHelpPage />);
    
    // Just check that the background class exists somewhere in the container
    expect(container.innerHTML).toContain('bg-black');
    
    // And that there's a semi-transparent card somewhere
    expect(container.innerHTML).toContain('bg-gray-900/60');
    
    // Check the heading has the expected styling
    const heading = screen.getByText('Game Help & Support');
    expect(heading).toBeInTheDocument();
    expect(heading.tagName).toBe('H1');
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
    
    // Check for loading indicator
    expect(screen.getByText(/Loading help content/i)).toBeInTheDocument();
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
    
    // Check for error message
    expect(screen.getByText(/Error loading help content/i)).toBeInTheDocument();
  });
});
