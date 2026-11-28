import { NextRequest, NextResponse } from 'next/server';
import { API_URL } from '@/lib/api';
export async function POST(req: NextRequest, { params }: { params: Promise<{ action: string }> }) {
  const { action } = await params;
  if (!req.headers.get('origin') || new URL(req.headers.get('origin')!).host !== req.headers.get('host')) return NextResponse.json({ message: 'Origen inválido' }, { status: 403 });
  if (action === 'logout') { const res = NextResponse.redirect(new URL('/login', req.url), 303); res.cookies.set('session', '', { maxAge: 0, path: '/' }); return res; }
  if (!['login', 'register'].includes(action)) return NextResponse.json({ message: 'Ruta no encontrada' }, { status: 404 });
  try {
    const result = await fetch(`${API_URL}/auth/${action}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(await req.json()), cache: 'no-store' });
    const data = await result.json();
    const res = NextResponse.json({ success: data.success, message: data.message, data: data.data ? { user: data.data.user } : null }, { status: result.status });
    if (result.ok && data.data?.token) res.cookies.set('session', data.data.token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 7200, path: '/' });
    return res;
  } catch { return NextResponse.json({ success: false, message: 'No se pudo conectar al servidor' }, { status: 502 }); }
}
