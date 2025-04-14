import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CreateAccountPage from '../createAccount';
import * as ThemeContextModule from '../../ThemeContext';

// Mock react-router-dom
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate
}));

// Mock the ThemeContext
const mockSetTheme = jest.fn();
const mockThemeContextValue = { theme: 'light' as 'light' | 'dark', setTheme: mockSetTheme };
jest.spyOn(ThemeContextModule, 'useTheme').mockImplementation(() => mockThemeContextValue);

// Mock fetch API
global.fetch = jest.fn();
const mockFetch = global.fetch as jest.Mock;

describe('CreateAccountPage component', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    mockNavigate.mockClear();
    mockFetch.mockClear();
    
    // Reset theme to light by default for tests
    mockThemeContextValue.theme = 'light' as 'light' | 'dark';
    
    // Setup default mock for fetch responses
    mockFetch.mockImplementation(async (url) => {
      if (url === '/api/register' || url === '/api/login') {
        return {
          ok: true,
          json: async () => ({})
        };
      }
      throw new Error(`Unhandled fetch URL: ${url}`);
    });
  });

  test('renders the create account form', () => {
    render(<CreateAccountPage />);
    
    // Check heading (using a more specific selector)
    expect(screen.getByRole('heading', { name: 'Create Account' })).toBeInTheDocument();
    
    // Check form fields
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Confirm Password')).toBeInTheDocument();
    
    // Check submit button
    expect(screen.getByRole('button', { name: 'Create Account' })).toBeInTheDocument();
  });

  test('updates form values on input change', () => {
    render(<CreateAccountPage />);
    
    const usernameInput = screen.getByLabelText('Username') as HTMLInputElement;
    const emailInput = screen.getByLabelText('Email') as HTMLInputElement;
    const passwordInput = screen.getByLabelText('Password') as HTMLInputElement;
    const confirmPasswordInput = screen.getByLabelText('Confirm Password') as HTMLInputElement;
    
    // Enter values
    fireEvent.change(usernameInput, { target: { value: 'testuser' } });
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } });
    
    // Check values were updated
    expect(usernameInput.value).toBe('testuser');
    expect(emailInput.value).toBe('test@example.com');
    expect(passwordInput.value).toBe('password123');
    expect(confirmPasswordInput.value).toBe('password123');
  });

  test('shows alert when passwords do not match', async () => {
    // Mock window.alert
    const alertMock = jest.spyOn(window, 'alert').mockImplementation();
    
    render(<CreateAccountPage />);
    
    // Fill form with non-matching passwords
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText('Confirm Password'), { target: { value: 'differentpassword' } });
    
    // Submit form
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));
    
    // Check alert was shown
    expect(alertMock).toHaveBeenCalledWith('Passwords do not match!');
    
    // Check fetch was not called
    expect(mockFetch).not.toHaveBeenCalled();
    
    // Cleanup
    alertMock.mockRestore();
  });

  test('submits form and navigates on successful registration and login', async () => {
    render(<CreateAccountPage />);
    
    // Fill form
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText('Confirm Password'), { target: { value: 'password123' } });
    
    // Submit form
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));
    
    // Wait for async operations
    await waitFor(() => {
      // Check register API was called with correct data
      expect(mockFetch).toHaveBeenCalledWith('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: 'testuser',
          email: 'test@example.com',
          password: 'password123',
          confirmPassword: 'password123',
        }),
      });
      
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

  test('shows alert on registration failure', async () => {    
    // Mock failed registration response
    mockFetch.mockImplementationOnce(async () => ({
      ok: false,
      json: async () => ({ message: 'Username already taken' })
    }));
    
    // Mock window.alert
    const alertMock = jest.spyOn(window, 'alert').mockImplementation();
    const consoleMock = jest.spyOn(console, 'error').mockImplementation();
    
    render(<CreateAccountPage />);
    
    // Fill and submit form
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText('Confirm Password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));
    
    // Wait for async operations
    await waitFor(() => {
      // Check alert was shown with error message
      expect(alertMock).toHaveBeenCalledWith('Username already taken');
      expect(consoleMock).toHaveBeenCalled();
      
      // Check login wasn't called
      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockNavigate).not.toHaveBeenCalled();
    });
    
    // Cleanup
    alertMock.mockRestore();
    consoleMock.mockRestore();
  });
  
  test('renders with dark theme styles', () => {
    // Set theme to dark
    mockThemeContextValue.theme = 'dark';
    
    // Render once with a reference to the container
    const { container } = render(<CreateAccountPage />);
    
    // Check that the bg-black class exists in the container
    expect(container.innerHTML).toContain('bg-black');
    
    // Check the heading renders
    const heading = screen.getByRole('heading', { name: 'Create Account' });
    expect(heading).toBeInTheDocument();
  });
});
