import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CreateCampaignAndCharacterPage from '../createCampaign';
import * as ThemeContextModule from '../../ThemeContext';
import { useMutation } from '@tanstack/react-query';

// Mock react-router-dom
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));

// Mock @tanstack/react-query
jest.mock('@tanstack/react-query', () => ({
  useMutation: jest.fn()
}));

// Mock tRPC
jest.mock('../../utils/trpc', () => ({
  useTRPC: () => ({
    makeCampaign: {
      mutationOptions: () => ({
        mutationKey: ['makeCampaign'],
        mutationFn: jest.fn()
      })
    }
  })
}));

// Mock the ThemeContext
const mockSetTheme = jest.fn();
const mockThemeContextValue = { theme: 'light' as 'light' | 'dark', setTheme: mockSetTheme };
jest.spyOn(ThemeContextModule, 'useTheme').mockImplementation(() => mockThemeContextValue);

// Get the mocked implementation of useMutation
const mockUseMutation = useMutation as jest.Mock;
const mockMutateAsync = jest.fn();

describe('CreateCampaignAndCharacterPage component', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    
    // Reset theme to light by default for tests
    mockThemeContextValue.theme = 'light' as 'light' | 'dark';
    
    // Default mock for useMutation
    mockUseMutation.mockReturnValue({
      mutateAsync: mockMutateAsync,
      isLoading: false,
      isError: false,
      error: null
    });
    
    // Setup successful mutation by default
    mockMutateAsync.mockResolvedValue({ id: 'new-campaign-id' });
  });

  test('renders the create campaign form', () => {
    render(<CreateCampaignAndCharacterPage />);
    
    // Check form title is rendered
    expect(screen.getByRole('heading', { name: 'Create Campaign & Character' })).toBeInTheDocument();
    
    // Check campaign section fields
    expect(screen.getByText('Campaign Details')).toBeInTheDocument();
    expect(screen.getByLabelText('Campaign Name (optional)')).toBeInTheDocument();
    expect(screen.getByLabelText('Setting / Locale')).toBeInTheDocument();
    
    // Check character section fields
    expect(screen.getByText('Character Details')).toBeInTheDocument();
    
    // Check submit button
    expect(screen.getByRole('button', { name: 'Create Campaign & Character' })).toBeInTheDocument();
  });

  test('updates form values when inputs change', () => {
    render(<CreateCampaignAndCharacterPage />);
    
    // Campaign fields
    const campaignNameInput = screen.getByLabelText('Campaign Name (optional)');
    const settingInput = screen.getByLabelText('Setting / Locale');
    
    // Set campaign values
    fireEvent.change(campaignNameInput, { target: { value: 'New Adventure' } });
    fireEvent.change(settingInput, { target: { value: 'Medieval Fantasy' } });
    
    // Check values were updated
    expect(campaignNameInput).toHaveValue('New Adventure');
    expect(settingInput).toHaveValue('Medieval Fantasy');
    
    // Character stats fields - just testing one as example
    const strengthInput = screen.getByPlaceholderText('Character Strength');
    
    // Change strength value
    fireEvent.change(strengthInput, { target: { value: '12' } });
    
    // Check value was updated
    expect(strengthInput).toHaveValue(12);
  });

  test('handles form submission correctly', async () => {
    render(<CreateCampaignAndCharacterPage />);
    
    // Fill form
    fireEvent.change(screen.getByLabelText('Campaign Name (optional)'), { 
      target: { value: 'Epic Campaign' } 
    });
    fireEvent.change(screen.getByLabelText('Setting / Locale'), { 
      target: { value: 'Fantasy World' } 
    });
    
    // Character fields - minimal set to test submission
    const characterNameInput = screen.getByPlaceholderText('Character Name');
    fireEvent.change(characterNameInput, { 
      target: { value: 'Aragorn' } 
    });
    
    // Submit form
    fireEvent.submit(screen.getByRole('button', { name: 'Create Campaign & Character' }));
    
    // Wait for async operations
    await waitFor(() => {
      // Check that mutation was called with the expected data
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Epic Campaign',
          setting: 'Fantasy World',
          characterDetails: expect.objectContaining({
            name: 'Aragorn',
          })
        })
      );
      
      // Check navigation after successful creation
      expect(mockNavigate).toHaveBeenCalledWith('/campaign_list');
    });
  });

  test('handles stat allocation correctly', () => {
    render(<CreateCampaignAndCharacterPage />);
    
    // Get stat inputs
    const strengthInput = screen.getByPlaceholderText('Character Strength');
    const dexterityInput = screen.getByPlaceholderText('Character Dexterity');
    
    // Initial values should be 8
    expect(strengthInput).toHaveValue(8);
    expect(dexterityInput).toHaveValue(8);
    
    // Change strength to 10 (using 2 points)
    fireEvent.change(strengthInput, { target: { value: '10' } });
    
    // Check strength updated
    expect(strengthInput).toHaveValue(10);
    
    // Try to set dexterity too high to exceed available points
    fireEvent.change(dexterityInput, { target: { value: '100' } });
    
    // Dexterity should stay at 8 because of point limitations
    expect(dexterityInput).toHaveValue(8);
  });

  test('renders with light theme styles', () => {
    mockThemeContextValue.theme = 'light';
    
    render(<CreateCampaignAndCharacterPage />);
    
    const container = screen.getByRole('heading', { name: 'Create Campaign & Character' }).closest('div')?.parentElement;
    expect(container).toHaveClass('bg-gray-100');
  });

  test('renders with dark theme styles', () => {
    mockThemeContextValue.theme = 'dark';
    
    render(<CreateCampaignAndCharacterPage />);
    
    const container = screen.getByRole('heading', { name: 'Create Campaign & Character' }).closest('div')?.parentElement;
    expect(container).toHaveClass('bg-gray-900');
  });

  test('handles form submission errors', async () => {
    // Mock console.error to prevent test output noise
    const originalConsoleError = console.error;
    console.error = jest.fn();
    
    // Setup mutation to fail
    const testError = new Error('Failed to create campaign');
    mockMutateAsync.mockRejectedValue(testError);
    
    render(<CreateCampaignAndCharacterPage />);
    
    // Fill out minimal required fields
    fireEvent.change(screen.getByLabelText('Setting / Locale'), { 
      target: { value: 'Fantasy World' } 
    });
    
    // Submit form
    fireEvent.submit(screen.getByRole('button', { name: 'Create Campaign & Character' }));
    
    // Wait for async operations
    await waitFor(() => {
      // Check that error was logged
      expect(console.error).toHaveBeenCalledWith(
        'Error creating campaign and character:', 
        expect.any(Error)
      );
      
      // Verify we didn't navigate
      expect(mockNavigate).not.toHaveBeenCalled();
    });
    
    // Restore console.error
    console.error = originalConsoleError;
  });
});
