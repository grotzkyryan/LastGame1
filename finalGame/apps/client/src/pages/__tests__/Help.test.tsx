import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import GameHelpPage from '../Help';
import * as ThemeContextModule from '../../ThemeContext';

// Mock react-router-dom
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));

// Mock the ThemeContext
const mockSetTheme = jest.fn();
const mockThemeContextValue = { theme: 'light' as 'light' | 'dark', setTheme: mockSetTheme };
jest.spyOn(ThemeContextModule, 'useTheme').mockImplementation(() => mockThemeContextValue);

describe('GameHelpPage component', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    
    // Reset theme to light by default for tests
    mockThemeContextValue.theme = 'light' as 'light' | 'dark';
  });

  test('renders the help page title', () => {
    render(<GameHelpPage />);
    expect(screen.getByText('Game Help & Support')).toBeInTheDocument();
  });

  test('renders all navigation sections', () => {
    render(<GameHelpPage />);
    
    // Check that all section buttons are present in the navigation
    const navButtons = screen.getAllByRole('button');
    // The first button is the back button, then the 6 section buttons
    expect(navButtons[1]).toHaveTextContent('Game Overview');
    expect(navButtons[2]).toHaveTextContent('Getting Started');
    expect(navButtons[3]).toHaveTextContent('Gameplay');
    expect(navButtons[4]).toHaveTextContent('Leveling & Stats');
    expect(navButtons[5]).toHaveTextContent('Troubleshooting');
    expect(navButtons[6]).toHaveTextContent('FAQs');
  });

  test('shows correct initial content section', () => {
    render(<GameHelpPage />);
    
    // Check that the default 'overview' section content is visible
    const headings = screen.getAllByText('Game Overview');
    expect(headings.length).toBeGreaterThanOrEqual(1); // At least one heading with this text
    
    // Check for specific content in the overview section
    expect(screen.getByText(/The Ultimate Last Game is an infinite adventure RPG/)).toBeInTheDocument();
    expect(screen.getByText(/No previous D&D experience required/)).toBeInTheDocument();
  });

  test('changes content when navigation tabs are clicked', () => {
    render(<GameHelpPage />);
    
    // Click on the Getting Started tab (the second button after back button)
    const navButtons = screen.getAllByRole('button');
    fireEvent.click(navButtons[2]); // Getting Started button
    
    // Check for content specific to Getting Started section
    expect(screen.getByText('Main Menu')).toBeInTheDocument();
    expect(screen.getByText(/After logging in, you'll see these options/)).toBeInTheDocument();
    expect(screen.getByText('Creating a Campaign')).toBeInTheDocument();
    
    // Click on the Gameplay tab
    fireEvent.click(navButtons[3]); // Gameplay button
    
    // Check for Gameplay heading - there are multiple elements with this text
    const gameplayHeadings = screen.getAllByText('Gameplay');
    expect(gameplayHeadings.length).toBeGreaterThanOrEqual(1);
    
    // Click on the FAQs tab
    fireEvent.click(navButtons[6]); // FAQs button
    expect(screen.getByText('Frequently Asked Questions')).toBeInTheDocument();
    expect(screen.getByText('Can I play offline?')).toBeInTheDocument();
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

  test('back button navigates to main menu', () => {
    render(<GameHelpPage />);
    
    // Find the back button (it's the first button with the SVG icon in the top-left)
    const backButton = screen.getAllByRole('button')[0];
    fireEvent.click(backButton);
    
    // Check that navigate was called with the correct path
    expect(mockNavigate).toHaveBeenCalledWith('/main_menu');
  });
  
  test('contact email link exists in FAQs section', () => {
    render(<GameHelpPage />);
    
    // Navigate to FAQs section
    fireEvent.click(screen.getByText('FAQs'));
    
    // Check that the email link exists
    const emailLink = screen.getByText('zanebennion@gmail.com');
    expect(emailLink).toBeInTheDocument();
    expect(emailLink.tagName).toBe('A');
    expect(emailLink).toHaveAttribute('href', 'mailto:zanebennion@gmail.com');
  });
});
