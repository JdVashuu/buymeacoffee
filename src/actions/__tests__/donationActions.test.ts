import { createDonation } from '../donationActions';
import { DonationModel } from '@/models/Donation';
import { ProfileInfoModel } from '@/models/ProfileInfo';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock('@/models/Donation', () => ({
  DonationModel: {
    create: jest.fn().mockResolvedValue({ _id: 'mock-id' }),
  },
}));

jest.mock('@/models/ProfileInfo', () => ({
  ProfileInfoModel: {
    findOne: jest.fn().mockResolvedValue({ username: 'testuser' }),
  },
}));

describe('createDonation', () => {
  it('should sanitize the input and create a donation', async () => {
    mockedAxios.post.mockResolvedValue({ data: { result: { url: 'http://example.com' } } });

    const formData = new FormData();
    formData.append('amount', '5');
    formData.append('name', 'Test<script>alert("xss")</script>');
    formData.append('message', 'Test message<script>alert("xss")</script>');
    formData.append('crypto', 'btc');
    formData.append('email', 'test@example.com');

    await createDonation(formData);

    expect(DonationModel.create).toHaveBeenCalledWith({
      amount: '5',
      name: 'Test',
      message: 'Test message',
      crypto: 'btc',
      email: 'test@example.com',
    });
  });
});
