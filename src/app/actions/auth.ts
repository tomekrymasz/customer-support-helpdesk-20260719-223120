'use server';

import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import * as bcrypt from 'bcryptjs';
import { Role } from '@prisma/client';

export async function loginAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) return;

  const user = await db.user.findUnique({
    where: { email },
  });

  if (!user || !user.passwordHash) {
    throw new Error('Invalid email or password');
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    throw new Error('Invalid email or password');
  }

  const sessionToken = Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24 Hours

  await db.session.create({
    data: {
      userId: user.id,
      token: sessionToken,
      expiresAt,
    },
  });

  cookies().set('session_token', sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
  });

  if (user.role === Role.CUSTOMER) {
    redirect('/dashboard/customer');
  } else {
    redirect('/dashboard/agent');
  }
}

export async function signupAction(formData: FormData) {
  const email = formData.get('email') as string;
  const name = formData.get('name') as string;
  const password = formData.get('password') as string;

  if (!email || !name || !password) return;

  const exists = await db.user.findUnique({ where: { email } });
  if (exists) {
    throw new Error('User already exists');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  // Auto assign role based on email domain or default to Agent for demo flow convenience
  const isOmniDeskMail = email.endsWith('@omnidesk.com');
  const role = isOmniDeskMail ? Role.AGENT : Role.CUSTOMER;

  const user = await db.user.create({
    data: {
      email,
      name,
      passwordHash,
      role,
    },
  });

  const sessionToken = Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24);

  await db.session.create({
    data: {
      userId: user.id,
      token: sessionToken,
      expiresAt,
    },
  });

  cookies().set('session_token', sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
  });

  if (role === Role.CUSTOMER) {
    redirect('/dashboard/customer');
  } else {
    redirect('/dashboard/agent');
  }
}

export async function logoutAction() {
  const token = cookies().get('session_token')?.value;
  if (token) {
    await db.session.deleteMany({ where: { token } });
  }
  cookies().delete('session_token');
  redirect('/');
}
