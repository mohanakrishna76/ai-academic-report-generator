import type { User } from '~/types';

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Dr. Sarah Chen',
    email: 'admin@academia.edu',
    role: 'admin',
    createdAt: '2024-01-10T08:00:00Z',
  },
  {
    id: 'u2',
    name: 'James Okonkwo',
    email: 'james@academia.edu',
    role: 'user',
    createdAt: '2024-02-14T09:30:00Z',
  },
  {
    id: 'u3',
    name: 'Priya Sharma',
    email: 'priya@academia.edu',
    role: 'user',
    createdAt: '2024-03-01T11:00:00Z',
  },
];

// Credentials map: email → password
export const CREDENTIALS: Record<string, string> = {
  'admin@academia.edu': 'admin123',
  'james@academia.edu': 'user123',
  'priya@academia.edu': 'user123',
};
