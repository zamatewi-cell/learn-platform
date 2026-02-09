import { render, screen } from '@testing-library/react';
import NeonButton from '../NeonButton';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';

describe('NeonButton', () => {
  it('renders with children text', () => {
    render(<NeonButton>Click Me</NeonButton>);
    expect(screen.getByText('Click Me')).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    render(<NeonButton variant="pink">Pink Button</NeonButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('border-neon-pink');
  });

  it('handles click events', async () => {
    const handleClick = vi.fn();
    render(<NeonButton onClick={handleClick}>Click Me</NeonButton>);
    
    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
