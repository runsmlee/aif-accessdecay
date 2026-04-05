import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { RiskBadge } from './RiskBadge';

describe('RiskBadge', () => {
  it('renders critical tier correctly', () => {
    render(<RiskBadge tier="critical" />);
    expect(screen.getByText('Critical')).toBeInTheDocument();
  });

  it('renders high tier correctly', () => {
    render(<RiskBadge tier="high" />);
    expect(screen.getByText('High')).toBeInTheDocument();
  });

  it('renders medium tier correctly', () => {
    render(<RiskBadge tier="medium" />);
    expect(screen.getByText('Medium')).toBeInTheDocument();
  });

  it('renders low tier correctly', () => {
    render(<RiskBadge tier="low" />);
    expect(screen.getByText('Low')).toBeInTheDocument();
  });

  it('has accessible role', () => {
    render(<RiskBadge tier="critical" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('applies different sizes', () => {
    const { rerender } = render(<RiskBadge tier="critical" size="sm" />);
    expect(screen.getByText('Critical')).toBeInTheDocument();

    rerender(<RiskBadge tier="critical" size="lg" />);
    expect(screen.getByText('Critical')).toBeInTheDocument();
  });
});
