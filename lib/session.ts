import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
export async function getSession() {
  const token = (await cookies()).get('session')?.value;
  if (!token || !process.env.JWT_SECRET) return null;
  try { return (await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET), { algorithms: ['HS256'], issuer: 'productstore', audience: 'productstore-web' })).payload; } catch { return null; }
}
