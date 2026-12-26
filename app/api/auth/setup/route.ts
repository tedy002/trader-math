import { NextResponse } from 'next/server';
import { put, head } from '@vercel/blob';
import bcrypt from 'bcryptjs';
import { isAllowedEmail, createToken } from '@/lib/auth';

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
  }

  if (!isAllowedEmail(email)) {
    return NextResponse.json({ error: 'Email not authorized' }, { status: 403 });
  }

  try {
    await head('password-hash.txt');
    return NextResponse.json({ error: 'Password already set. Use login.' }, { status: 400 });
  } catch {
    // no password yet
  }

  const hash = await bcrypt.hash(password, 12);
  await put('password-hash.txt', hash, { access: 'public', addRandomSuffix: false });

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
