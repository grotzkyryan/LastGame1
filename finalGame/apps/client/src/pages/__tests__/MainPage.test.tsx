import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import MainMenuPage from '../MainPage';
import * as ThemeContextModule from '../../ThemeContext';

// Mock modules before imports
jest.mock('react-router-dom', () => ({
  Link: ({ children, to, className }: any) => (
    <a href={to} className={className} data-testid={`link-to-${to}`}>
      {children}
    </a>
  ),
  useNavigate: () => mockNavigate
}));

// Mock image import to prevent Jest errors
jest.mock('../../assets/LastGameLogo.png', () => 'mocked-logo.png');

// Define mocks
const mockNavigate = jest.fn();
const mockSetTheme = jest.fn();
const mockThemeContextValue = { theme: 'light' as 'light' | 'dark', setTheme: mockSetTheme };

// Mock the ThemeContext
jest.spyOn(ThemeContextModule, 'useTheme').mockImplementation(() => mockThemeContextValue);

// Mock fetch API
global.fetch = jest.fn();
const mockFetch = global.fetch as jest.Mock;

// Mock window.alert
const mockAlert = jest.fn();
window.alert = mockAlert;

describe('MainMenuPage component', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    mockNavigate.mockClear();
    mockFetch.mockClear();
    mockAlert.mockClear();
    
    // Reset theme to light by default for tests
    mockThemeContextValue.theme = 'light';
    
    // Setup default mock for fetch responses
    mockFetch.mockImplementation(async () => ({
      ok: true,
      json: async () => ({})
    }));
  });

  test('renders the main menu title', () => {
    render(<MainMenuPage />);
    
    expect(screen.getByText('The Ultimate Last Game')).toBeInTheDocument();
  });

  test('renders the logo', () => {
    render(<MainMenuPage />);
    
    const logo = screen.getByAltText('Logo');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('src', 'mocked-logo.png');
  });

  test('renders all menu items', () => {
    render(<MainMenuPage />);
    
    expect(screen.getByText('New Game')).toBeInTheDocument();
    expect(screen.getByText('Load Game')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
    expect(screen.getByText('Help')).toBeInTheDocument();
    expect(screen.getByText('Quit')).toBeInTheDocument();
  });

  test('menu items have correct links', () => {
    render(<MainMenuPage />);
    
    expect(screen.getByTestId('link-to-/create_campaign')).toHaveTextContent('New Game');
    expect(screen.getByTestId('link-to-/campaign_list')).toHaveTextContent('Load Game');
    expect(screen.getByTestId('link-to-/settings')).toHaveTextContent('Settings');
    expect(screen.getByTestId('link-to-/help')).toHaveTextContent('Help');
  });

  test('renders with light theme styles', () => {
    mockThemeContextValue.theme = 'light';
    
    render(<MainMenuPage />);
    
    const container = screen.getByText('The Ultimate Last Game').closest('div')?.parentElement?.parentElement;
    expect(container).toHaveClass('bg-gray-100');
  });

  test('renders with dark theme styles', () => {
    mockThemeContextValue.theme = 'dark';
    
    render(<MainMenuPage />);
    
    const container = screen.getByText('The Ultimate Last Game').closest('div')?.parentElement?.parentElement;
    expect(container).toHaveClass('bg-black');
  });

  test('clicking Quit button calls handleLogout', async () => {
    render(<MainMenuPage />);
    
    fireEvent.click(screen.getByText('Quit'));
    
    expect(mockFetch).toHaveBeenCalledWith('/api/logout', {
      method: 'GET',
      credentials: 'include',
    });
  });

  test('successful logout shows alert and navigates to home page', async () => {
    mockFetch.mockImplementationOnce(async () => ({
      ok: true,
      json: async () => ({})
    }));
    
    render(<MainMenuPage />);
    
    fireEvent.click(screen.getByText('Quit'));
    
    await waitFor(() => {
      expect(mockAlert).toHaveBeenCalledWith('Successfully logged out!');
      expect(mockNavigate).toHaveBeenCalledWith('/', { replace: true });
    });
  });

  test('failed logout shows error alert', async () => {
    // Mock failed logout response
    mockFetch.mockImplementationOnce(async () => ({
      ok: false,
      json: async () => ({ message: 'Logout failed' })
    }));
    
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    
    render(<MainMenuPage />);
    
    fireEvent.click(screen.getByText('Quit'));
    
    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
      expect(mockAlert).toHaveBeenCalledWith('Failed to logout. Please try again.');
      expect(mockNavigate).not.toHaveBeenCalled();
    });
    
    consoleSpy.mockRestore();
  });

  test('handles network errors during logout', async () => {
    // Mock network error
    mockFetch.mockImplementationOnce(async () => {
      throw new Error('Network error');
    });
    
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    
    render(<MainMenuPage />);
    
    fireEvent.click(screen.getByText('Quit'));
    
    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
      expect(mockAlert).toHaveBeenCalledWith('Failed to logout. Please try again.');
    });
    
    consoleSpy.mockRestore();
  });

  test('menu items have correct styling', () => {
    render(<MainMenuPage />);
    
    const menuItems = screen.getAllByRole('listitem');
    expect(menuItems.length).toBe(5);
    
    // Check first menu item styling
    const firstLink = screen.getByTestId('link-to-/create_campaign');
    expect(firstLink).toHaveClass('bg-yellow-500');
    expect(firstLink).toHaveClass('text-red-700');
    expect(firstLink).toHaveClass('rounded');
  });
});
