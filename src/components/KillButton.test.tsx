import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { KillButton } from './KillButton';

describe('KillButton', () => {
  it('renders kill button text', () => {
    render(<KillButton onClick={() => {}} />);
    expect(screen.getByText('Kill')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<KillButton onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('shows terminating state when isKilling is true', () => {
    render(<KillButton onClick={() => {}} isKilling />);
    expect(screen.getByText('Terminating...')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is true', () => {
    render(<KillButton onClick={() => {}} disabled />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('is disabled when isKilling is true', () => {
    render(<KillButton onClick={() => {}} isKilling />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('has accessible label', () => {
    render(<KillButton onClick={() => {}} />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Kill integration');
  });
});
