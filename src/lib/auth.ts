import { cookies } from 'next/headers';
import { db } from './db';
import { Role } from '@prisma/client';

export interface UserSession {
  userId: string;
  email: string;
  name: string;
  role: Role;
}

export async function getSession(): Promise<UserSession | null> {
  const cookieStore = cookies();
  const token = cookieStore.get('session_token')?.value;

  if (!token) return null;

  const session = await db.session.findUnique({
    where: { token },
    include: {
      user: true,
    },
  });

  if (!session || session.expiresAt < new Date()) {
    return null;
  }

  return {
    userId: session.user.id,
    email: session.user.email,
    name: session.user.name || '',
    role: session.user.role,
  };
}

export async function endSession() {
  const cookieStore = cookies();
  const token = cookieStore.get('session_token')?.value;

  if (token) {
    await db.session.deleteMany({
      where: { token },
    });
    cookieStore.delete('session_token');
  }
}
