import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the AccessDecay header', () => {
    render(<App />);
    expect(screen.getByText('AccessDecay')).toBeInTheDocument();
  });

  it('renders the tagline', () => {
    render(<App />);
    expect(screen.getByText(/Kill dormant integrations/i)).toBeInTheDocument();
  });

  it('displays the attack surface counter', () => {
    render(<App />);
    expect(screen.getByText(/Attack Surface/i)).toBeInTheDocument();
  });

  it('shows keyboard shortcuts section', () => {
    render(<App />);
    expect(screen.getByText(/Keyboard Shortcuts/i)).toBeInTheDocument();
  });

  it('renders filter buttons for risk tiers', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /critical/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /high/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /medium/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /low/i })).toBeInTheDocument();
  });

  it('has a search input', () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/Search integrations/i)).toBeInTheDocument();
  });
});
