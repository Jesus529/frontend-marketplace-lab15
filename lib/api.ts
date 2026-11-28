import type { ApiResponse } from '@/types/product';
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
export async function getData<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { cache: 'no-store' });
  const data: ApiResponse<T> = await res.json();
  if (!res.ok || !data.success) throw new Error(data.message || 'No se pudo conectar con el backend');
  return data.data;
}
