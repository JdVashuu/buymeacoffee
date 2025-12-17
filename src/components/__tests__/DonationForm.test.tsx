import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import DonationForm from '../DonationForm';
import { createDonation } from '@/actions/donationActions';

jest.mock('@/actions/donationActions', () => ({
  createDonation: jest.fn(),
}));

describe('DonationForm', () => {
  const email = 'test@example.com';

  it('renders the form with all fields', () => {
    render(<DonationForm email={email} />);

    expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Say something nice')).toBeInTheDocument();
    expect(screen.getByText('BTC')).toBeInTheDocument();
    expect(screen.getByText('ETH')).toBeInTheDocument();
    expect(screen.getByText('LTC')).toBeInTheDocument();
    expect(screen.getByText('Support $5')).toBeInTheDocument();
  });

  it('updates the amount when a preset button is clicked', () => {
    render(<DonationForm email={email} />);

    const button3 = screen.getByText('3');
    fireEvent.click(button3);

    expect(screen.getByText('Support $15')).toBeInTheDocument();
  });

  it('updates the crypto when a crypto button is clicked', () => {
    render(<DonationForm email={email} />);

    const ethButton = screen.getByText('ETH');
    fireEvent.click(ethButton);

    expect(ethButton.parentElement).toHaveClass('active');
  });

  it('updates the amount when a custom amount is entered', () => {
    render(<DonationForm email={email} />);

    const numberInput = screen.getByPlaceholderText('10');
    fireEvent.change(numberInput, { target: { value: '10' } });

    expect(screen.getByText('Support $50')).toBeInTheDocument();
  });
});
