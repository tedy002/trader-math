const EDGE_CONFIG_ID = process.env.EDGE_CONFIG_ID!;
const EDGE_CONFIG_TOKEN = process.env.EDGE_CONFIG_TOKEN!;
const VERCEL_WRITE_TOKEN = process.env.VERCEL_WRITE_TOKEN;
const VERCEL_TEAM_ID = process.env.VERCEL_TEAM_ID;

export async function getPasswordHash(): Promise<string | null> {
  try {
    const res = await fetch(
      `https://edge-config.vercel.com/${EDGE_CONFIG_ID}/item/password_hash?token=${EDGE_CONFIG_TOKEN}`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const value = await res.json();
    return typeof value === 'string' ? value : null;
  } catch {
    return null;
  }
}

export async function setPasswordHash(hash: string): Promise<boolean> {
  if (!VERCEL_WRITE_TOKEN) return false;
  const url = `https://api.vercel.com/v1/edge-config/${EDGE_CONFIG_ID}/items${VERCEL_TEAM_ID ? `?teamId=${VERCEL_TEAM_ID}` : ''}`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${VERCEL_WRITE_TOKEN}`,
    },
    body: JSON.stringify({
      items: [{ operation: 'upsert', key: 'password_hash', value: hash }],
    }),
  });
  return res.ok;
}
