import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import GameSettings from '../Settings';
import * as ThemeContextModule from '../../ThemeContext';

// Mock react-router-dom before importing component
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate
}));

// Mock the ThemeContext
const mockSetTheme = jest.fn();
const mockThemeContextValue = { theme: 'light' as 'light' | 'dark', setTheme: mockSetTheme };
jest.spyOn(ThemeContextModule, 'useTheme').mockImplementation(() => mockThemeContextValue);

describe('GameSettings component', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    mockNavigate.mockClear();
    mockSetTheme.mockClear();
    
    // Reset theme to light by default for tests
    mockThemeContextValue.theme = 'light' as 'light' | 'dark';
  });

  test('renders the settings title', () => {
    render(<GameSettings />);
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  test('renders the theme options', () => {
    render(<GameSettings />);
    
    expect(screen.getByText('Theme')).toBeInTheDocument();
    expect(screen.getByText('Light')).toBeInTheDocument();
    expect(screen.getByText('Dark')).toBeInTheDocument();
  });

  test('back button navigates to main menu', () => {
    render(<GameSettings />);
    
    // Find the back button (the first button in the component)
    const backButton = screen.getAllByRole('button')[0];
    expect(backButton).toBeInTheDocument();
    
    fireEvent.click(backButton);
    expect(mockNavigate).toHaveBeenCalledWith('/main_menu');
  });
  
  test('clicking light button calls setTheme with light', () => {
    // Set initial theme to dark to test switching to light
    mockThemeContextValue.theme = 'dark' as 'light' | 'dark';
    
    render(<GameSettings />);
    
    const lightButton = screen.getByText('Light');
    fireEvent.click(lightButton);
    
    expect(mockSetTheme).toHaveBeenCalledWith('light');
  });
  
  test('clicking dark button calls setTheme with dark', () => {
    render(<GameSettings />);
    
    const darkButton = screen.getByText('Dark');
    fireEvent.click(darkButton);
    
    expect(mockSetTheme).toHaveBeenCalledWith('dark');
  });
});
