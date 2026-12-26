import { NextResponse } from 'next/server';
import { head } from '@vercel/blob';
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

  let hashBlob;
  try {
    hashBlob = await head('password-hash.txt');
  } catch {
    return NextResponse.json({ error: 'No password set. Use setup first.' }, { status: 400 });
  }

  const hashResponse = await fetch(hashBlob.url);
  const hash = await hashResponse.text();
  const valid = await bcrypt.compare(password, hash);

  if (!valid) {
    return NextResponse.json({ error: 'Wrong password' }, { status: 401 });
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
