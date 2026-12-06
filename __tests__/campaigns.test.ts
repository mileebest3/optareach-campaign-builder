import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../pages/index';


describe('Home Page', () => {
  it('renders welcome message', () => {
    render(<Home />);
    const heading = screen.getByText(/Welcome to the OptaReach Campaign Builder/i);
    expect(heading).toBeInTheDocument();
  });
  it('renders loading state', () => {
    render(<Home />);
    const loading = screen.getByText(/Loading.../i);
    expect(loading).toBeInTheDocument();
  });
  it('renders error state', () => {
    render(<Home />);
    const error = screen.getByText(/Error loading data/i);
    expect(error).toBeInTheDocument();
  });
  it('renders no data state', () => {
    render(<Home />);
    const noData = screen.getByText(/No data available/i);
    expect(noData).toBeInTheDocument();
  });
  // Valid regex that passes TypeScript
  it('should match regex for hello', () => {
    const regex = /hello/;
    expect('hello').toMatch(regex);
  });
});