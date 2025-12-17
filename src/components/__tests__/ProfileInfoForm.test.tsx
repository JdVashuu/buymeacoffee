import React from 'react';
import { render, screen } from '@testing-library/react';
import ProfileInfoForm from '../ProfileInfoForm';
import { saveProfile } from '@/actions/profileInfoActions';

jest.mock('@/actions/profileInfoActions', () => ({
  saveProfile: jest.fn(),
}));

// Mock the UploadButton component
jest.mock('../UploadButton', () => () => <button>Upload</button>);

describe('ProfileInfoForm', () => {
  const profileInfo = {
    email: 'test@example.com',
    username: 'testuser',
    displayName: 'Test User',
    bio: 'This is a test bio',
    avatarUrl: 'https://pichere.com/avatar.png',
    coverUrl: 'https://pichere.com/cover.png',
  };

  it('renders the form with all fields', () => {
    render(<ProfileInfoForm profileInfo={profileInfo} />);

    expect(screen.getByLabelText('username')).toBeInTheDocument();
    expect(screen.getByLabelText('display name')).toBeInTheDocument();
    expect(screen.getByLabelText('bio')).toBeInTheDocument();
    expect(screen.getByText('Save profile')).toBeInTheDocument();
    expect(screen.getByText('Logout')).toBeInTheDocument();
  });

  it('pre-fills the input fields with the profileInfo prop', () => {
    render(<ProfileInfoForm profileInfo={profileInfo} />);

    expect(screen.getByLabelText('username')).toHaveValue(profileInfo.username);
    expect(screen.getByLabelText('display name')).toHaveValue(profileInfo.displayName);
    expect(screen.getByLabelText('bio')).toHaveValue(profileInfo.bio);
  });
});
