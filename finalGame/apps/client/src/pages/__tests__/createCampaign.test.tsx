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
// Mock DiceIcon component
jest.mock('../../components/DiceIcon', () => ({
  DiceIcon: (props: any) => <div data-testid="mock-dice-icon" data-color={props.color}>Mock Dice</div>
}));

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
      status: 'idle',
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
    expect(screen.getByLabelText('Campaign Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Setting / Locale')).toBeInTheDocument();
    
    // Check character section fields
    expect(screen.getByText('Character Details')).toBeInTheDocument();
    
    // Check submit button
    expect(screen.getByRole('button', { name: 'Create Campaign & Character' })).toBeInTheDocument();
  });

  test('updates form values when inputs change', () => {
    render(<CreateCampaignAndCharacterPage />);
    
    // Campaign fields
    const campaignNameInput = screen.getByLabelText('Campaign Name');
    const settingInput = screen.getByLabelText('Setting / Locale');
    
    // Set campaign values
    fireEvent.change(campaignNameInput, { target: { value: 'New Adventure' } });
    fireEvent.change(settingInput, { target: { value: 'Medieval Fantasy' } });
    
    // Check values were updated
    expect(campaignNameInput).toHaveValue('New Adventure');
    expect(settingInput).toHaveValue('Medieval Fantasy');
    
    // Character stats - test using button clicks for strength
    const strengthValue = screen.getByText('Strength').closest('div')?.parentElement?.querySelector('div[class*="text-center"]');
    const strengthPlusButton = screen.getByText('Strength').closest('div')?.parentElement?.querySelectorAll('button')[1];
    
    // Initial value should be 8
    expect(strengthValue).toHaveTextContent('8');
    
    // Click the + button to increase strength
    fireEvent.click(strengthPlusButton!);
    
    // Check value was updated
    expect(strengthValue).toHaveTextContent('9');
  });

  test('handles form submission correctly', async () => {
    render(<CreateCampaignAndCharacterPage />);
    
    // Fill form
    fireEvent.change(screen.getByLabelText('Campaign Name'), { 
      target: { value: 'Epic Campaign' } 
    });
    fireEvent.change(screen.getByLabelText('Setting / Locale'), { 
      target: { value: 'Fantasy World' } 
    });
    
    // Character fields - minimal set to test submission
    const characterNameInput = screen.getByLabelText('Name');
    fireEvent.change(characterNameInput, { 
      target: { value: 'Aragorn' } 
    });
    
    // Character description
    const descriptionInput = screen.getByLabelText('Description');
    fireEvent.change(descriptionInput, {
      target: { value: 'A noble ranger from the North.' }
    });
    
    // Submit the form
    const submitButton = screen.getByRole('button', { name: /Create Campaign & Character/ });
    fireEvent.click(submitButton);
    
    // Wait for async operations
    await waitFor(() => {
      // Verify the mutation was called
      expect(mockMutateAsync).toHaveBeenCalled();
      
      // Get the actual call arguments
      const callArg = mockMutateAsync.mock.calls[0][0];
      
      // Verify the campaign data
      expect(callArg.name).toBe('Epic Campaign');
      expect(callArg.setting).toBe('Fantasy World');
      
      // Verify character data
      expect(callArg.characterDetails.name).toBe('Aragorn');
      expect(callArg.characterDetails.description).toBe('A noble ranger from the North.');
      
      // Verify stats exist but don't check specific values since they're controlled by buttons now
      expect(callArg.characterDetails.stats).toBeDefined();
      
      // Check navigation after successful creation
      expect(mockNavigate).toHaveBeenCalledWith('/campaign_list');
    });
  });

  test('handles stat allocation correctly', () => {
    render(<CreateCampaignAndCharacterPage />);
    
    // Get the stat values from the display 
    const strengthValue = screen.getByText('Strength').closest('div')?.parentElement?.querySelector('div[class*="text-center"]');
    const dexterityValue = screen.getByText('Dexterity').closest('div')?.parentElement?.querySelector('div[class*="text-center"]');
    
    // Initial values should be 8
    expect(strengthValue).toHaveTextContent('8');
    expect(dexterityValue).toHaveTextContent('8');
    
    // Find and click the '+' button for strength twice
    const strengthPlusButton = screen.getByText('Strength').closest('div')?.parentElement?.querySelectorAll('button')[1];
    fireEvent.click(strengthPlusButton!);
    fireEvent.click(strengthPlusButton!);
    
    // Check strength updated
    expect(strengthValue).toHaveTextContent('10');
    
    // Try to increase dexterity beyond available points
    const dexterityPlusButton = screen.getByText('Dexterity').closest('div')?.parentElement?.querySelectorAll('button')[1];
    // Click many times to try to exceed points
    for (let i = 0; i < 30; i++) {
      fireEvent.click(dexterityPlusButton!);
    }
    
    // Check that dexterity has increased but was limited by available points
    const remainingPoints = 27 - 2; // 27 starting points minus 2 for strength
    const expectedDexterity = 8 + remainingPoints;
    expect(dexterityValue?.textContent).toBe(expectedDexterity.toString());
  });

  test('renders with light theme styles', () => {
    mockThemeContextValue.theme = 'light';
    
    render(<CreateCampaignAndCharacterPage />);
    
    const container = screen.getByRole('heading', { name: 'Create Campaign & Character' }).closest('div')?.parentElement;
    expect(container).toHaveClass('bg-gray-100');
    
    // Also verify dice icons are present
    const diceIcons = document.querySelectorAll('[data-testid="mock-dice-icon"]');
    expect(diceIcons.length).toBeGreaterThan(0);
  });

  test('renders with dark theme styles', () => {
    mockThemeContextValue.theme = 'dark';
    
    render(<CreateCampaignAndCharacterPage />);
    
    const container = screen.getByRole('heading', { name: 'Create Campaign & Character' }).closest('div')?.parentElement;
    expect(container).toHaveClass('bg-black');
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
