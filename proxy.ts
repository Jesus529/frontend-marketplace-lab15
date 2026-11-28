import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
export async function proxy(req: NextRequest) {
  const token = req.cookies.get('session')?.value;
  let role: unknown;
  try { if (!token || !process.env.JWT_SECRET) throw new Error(); role = (await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET), { algorithms: ['HS256'], issuer: 'productstore', audience: 'productstore-web' })).payload.role; } catch { const url = new URL('/login', req.url); url.searchParams.set('next', req.nextUrl.pathname); return NextResponse.redirect(url); }
  if (!['CUSTOMER', 'ADMIN'].includes(String(role))) return NextResponse.redirect(new URL('/login', req.url));
  if (req.nextUrl.pathname.startsWith('/admin') && role !== 'ADMIN') return NextResponse.redirect(new URL('/forbidden', req.url));
  return NextResponse.next();
}
export const config = { matcher: ['/', '/products/:path*', '/admin/:path*'] };
