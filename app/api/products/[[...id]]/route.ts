import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { API_URL } from '@/lib/api';
import { getSession } from '@/lib/session';
async function handle(req: NextRequest, { params }: { params: Promise<{ id?: string[] }> }) {
  if (!req.headers.get('origin') || new URL(req.headers.get('origin')!).host !== req.headers.get('host')) return NextResponse.json({ message: 'Origen inválido' }, { status: 403 });
  const session = await getSession();
  if (!session) return NextResponse.json({ message: 'Inicia sesión' }, { status: 401 });
  if (session.role !== 'ADMIN') return NextResponse.json({ message: 'Acceso exclusivo para ADMIN' }, { status: 403 });
  const { id } = await params;
  if (id && (id.length !== 1 || !/^\d+$/.test(id[0]))) return NextResponse.json({ message: 'ID inválido' }, { status: 400 });
  try {
    const token = (await cookies()).get('session')?.value;
    const res = await fetch(`${API_URL}/products${id ? `/${id[0]}` : ''}`, { method: req.method, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, ...(req.method !== 'DELETE' ? { body: JSON.stringify(await req.json()) } : {}), cache: 'no-store' });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch { return NextResponse.json({ message: 'No se pudo conectar al servidor' }, { status: 502 }); }
}
export { handle as POST, handle as PUT, handle as DELETE };
