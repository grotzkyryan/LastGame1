import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import { DiceIcon } from '../../components/DiceIcon';

// Mock console.log to prevent it from cluttering test output
const originalConsoleLog = console.log;
beforeAll(() => {
  console.log = jest.fn();
});

afterAll(() => {
  console.log = originalConsoleLog;
});

describe('DiceIcon component', () => {
  test('renders the dice icon svg element', () => {
    const { container } = render(<DiceIcon color="text-red-500" />);
    
    // Check if the SVG element exists
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement?.tagName.toLowerCase()).toBe('svg');
  });

  test('applies the color class from props', () => {
    const { container } = render(<DiceIcon color="text-yellow-300" />);
    
    const svgElement = container.querySelector('svg');
    expect(svgElement).not.toBeNull();
    expect(svgElement).toHaveClass('text-yellow-300');
  });

  test('applies the animation class for dice rolling effect', () => {
    const { container } = render(<DiceIcon color="text-blue-500" />);
    
    const svgElement = container.querySelector('svg');
    expect(svgElement).not.toBeNull();
    expect(svgElement).toHaveClass('animate-spin');
  });

  test('logs the dice icon color to console', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    
    render(<DiceIcon color="text-green-500" />);
    
    expect(consoleSpy).toHaveBeenCalledWith("Diceicon color:", "text-green-500");
  });

  test('renders with the correct dimensions', () => {
    const { container } = render(<DiceIcon color="text-purple-500" />);
    
    const svgElement = container.querySelector('svg');
    expect(svgElement).not.toBeNull();
    expect(svgElement).toHaveClass('w-24');
    expect(svgElement).toHaveClass('h-24');
  });

  test('renders with correct viewBox and namespace', () => {
    const { container } = render(<DiceIcon color="text-gray-500" />);
    
    const svgElement = container.querySelector('svg');
    expect(svgElement).not.toBeNull();
    expect(svgElement).toHaveAttribute('viewBox', '0 0 12000 12000');
    expect(svgElement).toHaveAttribute('xmlns', 'http://www.w3.org/2000/svg');
  });
});
