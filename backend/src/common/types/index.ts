import { UserRole } from '@prisma/client';

export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
}

export interface AuthenticatedUser {
  id: string;
  email: string;
  role: UserRole;
}

export const BCRYPT_ROUNDS = 12;
