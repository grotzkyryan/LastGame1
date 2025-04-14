import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import * as ThemeContextModule from '../../ThemeContext';

// Mock image import to prevent Jest errors
jest.mock('../../assets/LastGameLogo.png', () => 'mocked-logo.png');

// Now import the component after the mock is set up
import IndexPage from '../index';

// Mock modules before imports
jest.mock('react-router-dom', () => {
  const originalModule = jest.requireActual('react-router-dom');
  return {
    ...originalModule,
    useNavigate: () => mockNavigate,
    Link: ({ children, to, className }: any) => (
      <a href={to} className={className} data-testid={`link-to-${to}`}>
        {children}
      </a>
    )
  };
});

// Mock the DiceIcon component
jest.mock('../../components/DiceIcon', () => ({
  DiceIcon: ({ color }: { color: string }) => (
    <div data-testid="dice-icon" data-color={color}>Dice Icon</div>
  )
}));

// Define mocks
const mockNavigate = jest.fn();
const mockSetTheme = jest.fn();
const mockThemeContextValue = { theme: 'light' as 'light' | 'dark', setTheme: mockSetTheme };

// Mock the ThemeContext
jest.spyOn(ThemeContextModule, 'useTheme').mockImplementation(() => mockThemeContextValue);

// Mock fetch API
global.fetch = jest.fn();
const mockFetch = global.fetch as jest.Mock;

describe('IndexPage component', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    mockNavigate.mockClear();
    mockFetch.mockClear();
    
    // Reset theme to light by default for tests
    mockThemeContextValue.theme = 'light' as 'light' | 'dark';
    
    // Setup default mock for fetch response
    mockFetch.mockImplementation(async () => ({
      ok: true,
      json: async () => ({})
    }));
  });

  test('renders the login page title', () => {
    render(<IndexPage />);
    expect(screen.getByText('The Ultimate Last Game')).toBeInTheDocument();
  });

  test('renders login form with username and password fields', () => {
    render(<IndexPage />);
    
    expect(screen.getByText('Username')).toBeInTheDocument();
    expect(screen.getByText('Password')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
  });

  test('updates form values on input change', () => {
    render(<IndexPage />);
    
    const usernameInput = screen.getByPlaceholderText('Enter username') as HTMLInputElement;
    const passwordInput = screen.getByPlaceholderText('Enter password') as HTMLInputElement;
    
    fireEvent.change(usernameInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    
    expect(usernameInput.value).toBe('testuser');
    expect(passwordInput.value).toBe('password123');
  });

  test('submits form and navigates on successful login', async () => {
    render(<IndexPage />);
    
    // Fill form
    fireEvent.change(screen.getByPlaceholderText('Enter username'), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByPlaceholderText('Enter password'), { target: { value: 'password123' } });
    
    // Submit form
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));
    
    // Wait for async operations
    await waitFor(() => {
      // Check login API was called with correct data
      expect(mockFetch).toHaveBeenCalledWith('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: 'testuser',
          password: 'password123',
        }),
      });
      
      // Check navigation occurred
      expect(mockNavigate).toHaveBeenCalledWith('/main_menu');
    });
  });

  test('shows error message on login failure', async () => {
    // Mock failed login response
    mockFetch.mockImplementationOnce(async () => ({
      ok: false,
      json: async () => ({ message: 'Invalid username or password' })
    }));
    
    const consoleMock = jest.spyOn(console, 'error').mockImplementation();
    
    render(<IndexPage />);
    
    // Fill and submit form
    fireEvent.change(screen.getByPlaceholderText('Enter username'), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByPlaceholderText('Enter password'), { target: { value: 'wrongpassword' } });
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));
    
    // Wait for error message to appear
    await waitFor(() => {
      // Check error message is displayed in the UI
      const errorMessage = screen.getByText('Invalid username or password');
      expect(errorMessage).toBeInTheDocument();
      expect(consoleMock).toHaveBeenCalled();
      
      // Check error message container has appropriate classes
      const errorContainer = errorMessage.closest('div');
      expect(errorContainer).toHaveClass('animate-shake');
      
      // Check navigation didn't occur
      expect(mockNavigate).not.toHaveBeenCalled();
    });
    
    // Cleanup
    consoleMock.mockRestore();
  });
  
  test('renders with dark theme styles', () => {
    // Set theme to dark
    mockThemeContextValue.theme = 'dark';
    
    render(<IndexPage />);
    
    // Check container has dark theme classes
    const container = screen.getByText('The Ultimate Last Game').closest('div')?.parentElement;
    expect(container).toHaveClass('bg-black');
    
    // Check dice icons have dark theme color
    const diceIcons = screen.getAllByTestId('dice-icon');
    expect(diceIcons[0]).toHaveAttribute('data-color', 'text-yellow-500');
  });
  
  test('has a link to create account page', () => {
    render(<IndexPage />);
    
    const createAccountLink = screen.getByText(/Don't have an account/i);
    expect(createAccountLink).toBeInTheDocument();
    expect(createAccountLink.closest('a')).toHaveAttribute('href', '/create_account');
  });
});
