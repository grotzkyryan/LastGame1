import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CampaignListPage from '../showCampaigns';
import * as ThemeContextModule from '../../ThemeContext';
import { useQuery } from '@tanstack/react-query';

// Mock react-router-dom
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  Link: ({ children, to }: { children: React.ReactNode, to: string }) => <a href={to}>{children}</a>,
  useNavigate: () => mockNavigate,
}));

// Mock modules before imports
jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn()
}));

jest.mock('../../utils/trpc', () => ({
  useTRPC: () => ({
    getCampaigns: {
      queryOptions: () => ({
        queryKey: ['getCampaigns'],
        queryFn: jest.fn()
      })
    }
  })
}));




// Mock the ThemeContext
const mockSetTheme = jest.fn();
const mockThemeContextValue = { theme: 'light' as 'light' | 'dark', setTheme: mockSetTheme };
jest.spyOn(ThemeContextModule, 'useTheme').mockImplementation(() => mockThemeContextValue);

// Get the mocked implementation
const mockUseQuery = useQuery as jest.Mock;

describe('CampaignListPage component', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    
    // Reset theme to light by default for tests
    mockThemeContextValue.theme = 'light' as 'light' | 'dark';
    
    // Default mock for useQuery - successful data loading with empty campaigns
    mockUseQuery.mockReturnValue({
      data: [],
      isLoading: false,
      isError: false
    });
  });

  test('renders the campaigns page title', () => {
    render(<CampaignListPage />);
    expect(screen.getByText('My Campaigns')).toBeInTheDocument();
  });

  test('renders the back button', () => {
    render(<CampaignListPage />);
    const backButton = screen.getByText(/Back to Main Menu/i);
    expect(backButton).toBeInTheDocument();
  });

  test('navigates back to main menu when back button is clicked', () => {
    render(<CampaignListPage />);
    const backButton = screen.getByText(/Back to Main Menu/i);
    
    fireEvent.click(backButton);
    
    expect(mockNavigate).toHaveBeenCalledWith('/main_menu');
  });

  test('displays loading message when loading campaigns', () => {
    mockUseQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false
    });
    
    render(<CampaignListPage />);
    
    expect(screen.getByText('Loading campaigns...')).toBeInTheDocument();
  });

  test('displays error message when there is an error', () => {
    mockUseQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      error: new Error('Failed to load campaigns')
    });
    
    render(<CampaignListPage />);
    
    expect(screen.getByText('Error occurred while fetching campaigns.')).toBeInTheDocument();
    expect(screen.getByText('Return to Menu')).toBeInTheDocument();
  });

  test('displays message when no campaigns exist', () => {
    mockUseQuery.mockReturnValue({
      data: [],
      isLoading: false,
      isError: false
    });
    
    render(<CampaignListPage />);
    
    expect(screen.getByText('You have no campaigns yet.')).toBeInTheDocument();
  });

  test('renders list of campaigns when data is loaded', () => {
    const mockCampaigns = [
      { 
        id: '1', 
        name: 'Campaign 1', 
        setting: 'Fantasy', 
        character: 'Warrior',
        characterModel: null,
        createdAt: '2025-04-10T10:00:00Z'
      },
      { 
        id: '2', 
        name: 'Campaign 2', 
        setting: 'Sci-Fi', 
        character: null,
        characterModel: { name: 'Space Explorer' },
        createdAt: '2025-04-11T11:00:00Z'
      }
    ];
    
    mockUseQuery.mockReturnValue({
      data: mockCampaigns,
      isLoading: false,
      isError: false
    });
    
    render(<CampaignListPage />);
    
    // Check that campaign items are rendered
    expect(screen.getByText('Campaign 1')).toBeInTheDocument();
    expect(screen.getByText('Campaign 2')).toBeInTheDocument();
    expect(screen.getByText('Fantasy')).toBeInTheDocument();
    expect(screen.getByText('Sci-Fi')).toBeInTheDocument();
    expect(screen.getByText('Warrior')).toBeInTheDocument();
    expect(screen.getByText('Space Explorer')).toBeInTheDocument();
  });

  test('navigates to game page when campaign is clicked', () => {
    const mockCampaign = { 
      id: '1', 
      name: 'Campaign 1', 
      setting: 'Fantasy', 
      character: 'Warrior',
      characterModel: null,
      createdAt: '2025-04-10T10:00:00Z'
    };
    
    mockUseQuery.mockReturnValue({
      data: [mockCampaign],
      isLoading: false,
      isError: false
    });
    
    render(<CampaignListPage />);
    
    const campaignDiv = screen.getByText('Campaign 1').closest('div');
    fireEvent.click(campaignDiv!);
    
    expect(mockNavigate).toHaveBeenCalledWith('/new_game', {
      state: {
        campaignId: '1',
        name: 'Campaign 1',
        character: 'Warrior',
        setting: 'Fantasy',
        characterModel: null,
      }
    });
  });

  test('renders with light theme styles', () => {
    mockThemeContextValue.theme = 'light';
    
    render(<CampaignListPage />);
    
    const container = screen.getByText('My Campaigns').closest('div')?.parentElement;
    expect(container).toHaveClass('bg-gray-100');
  });

  test('renders with dark theme styles', () => {
    mockThemeContextValue.theme = 'dark';
    
    render(<CampaignListPage />);
    
    const container = screen.getByText('My Campaigns').closest('div')?.parentElement;
    expect(container).toHaveClass('bg-gray-900');
  });

  test('calls tRPC useQuery with correct options', () => {
    render(<CampaignListPage />);
    
    expect(mockUseQuery).toHaveBeenCalledWith(
      expect.objectContaining({
        queryKey: ['getCampaigns']
      })
    );
  });
});
