import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../Header';

describe('Header', () => {
  it('renders a heading', () => {
    render(<Header session={null} />);

    const heading = screen.getByText(/Buy me a coffee/i);

    expect(heading).toBeInTheDocument();
  });

  it('renders login and sign up buttons when not logged in', () => {
    render(<Header session={null} />);

    const loginButton = screen.getByText(/Login/i);
    const signUpButton = screen.getByText(/Sign up/i);

    expect(loginButton).toBeInTheDocument();
    expect(signUpButton).toBeInTheDocument();
  });

  it('renders the user\'s profile when logged in', () => {
    const session = {
      user: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        image: 'https://pichere.com/avatar.png',
      },
      expires: '1',
    };
    render(<Header session={session} />);

    const profileLink = screen.getByText(/John/i);
    const avatar = screen.getByAltText(/avatar/i);

    expect(profileLink).toBeInTheDocument();
    expect(avatar).toBeInTheDocument();
  });
});
