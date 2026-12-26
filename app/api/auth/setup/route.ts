import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    { error: 'Password is configured via environment variables' },
    { status: 400 }
  );
}
