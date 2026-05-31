// ========================================
// AGREON — Mock Auth Data
// ========================================
import type { User } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Yassine El Amrani',
    email: 'yassine@agreon.ai',
    role: 'farmer',
    avatar: undefined,
    farmName: 'Green Valley Farm',
    location: 'Meknes, Morocco',
    joinedAt: '2025-06-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Admin AGREON',
    email: 'admin@agreon.ai',
    role: 'admin',
    avatar: undefined,
    farmName: 'AGREON HQ',
    location: 'Rabat, Morocco',
    joinedAt: '2025-01-01T00:00:00Z',
  },
];
