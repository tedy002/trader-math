import { NextResponse } from 'next/server';
import { getPasswordHash } from '@/lib/edge-config';

export async function GET() {
  if (process.env.PASSWORD_HASH) {
    return NextResponse.json({ hasPassword: true });
  }
  const hash = await getPasswordHash();
  return NextResponse.json({ hasPassword: !!hash });
}
