import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { isAllowedEmail, createToken } from '@/lib/auth';
import { getPasswordHash, setPasswordHash } from '@/lib/edge-config';

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
  }

  if (!isAllowedEmail(email)) {
    return NextResponse.json({ error: 'Email not authorized' }, { status: 403 });
  }

  const existing = process.env.PASSWORD_HASH || await getPasswordHash();
  if (existing) {
    return NextResponse.json({ error: 'Password already configured' }, { status: 400 });
  }

  const hash = await bcrypt.hash(password, 12);
  const stored = await setPasswordHash(hash);
  if (!stored) {
    return NextResponse.json({ error: 'Failed to save password' }, { status: 500 });
  }

  const token = await createToken(email);
  const response = NextResponse.json({ success: true });
  response.cookies.set('auth_token', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60,
    path: '/',
  });

  return response;
}
