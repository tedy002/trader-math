import { NextResponse } from 'next/server';
import { head } from '@vercel/blob';

export async function GET() {
  try {
    await head('password-hash.txt');
    return NextResponse.json({ hasPassword: true });
  } catch {
    return NextResponse.json({ hasPassword: false });
  }
}
