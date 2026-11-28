import Link from 'next/link';
import { notFound } from 'next/navigation';
import { API_URL } from '@/lib/api';
import type { Product, ApiResponse } from '@/types/product';
import ProductImage from '@/components/ProductImage';
export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const res = await fetch(`${API_URL}/products/${id}`, { cache: 'no-store' });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error('No se pudo obtener el producto');
  const data: ApiResponse<Product> = await res.json(); const product = data.data;
  return <div className="max-w-4xl mx-auto px-4 py-12"><Link href="/" className="inline-block mb-6 text-gray-600">Volver a productos</Link><div className="bg-white border border-gray-200 rounded-lg p-8"><ProductImage src={product.ImageUrl} name={product.nombre} /><h1 className="text-4xl font-bold mb-4">{product.nombre}</h1><p className="text-gray-500 mb-3">{product.Category?.nombre}</p><div className="text-3xl font-bold mb-6">S/ {Number(product.precio).toFixed(2)}</div><h2 className="text-lg font-semibold mb-2">Descripción</h2><p className="text-gray-600 leading-relaxed mb-6">{product.descripcion || 'Sin descripción'}</p><div className="pt-6 border-t border-gray-200 text-sm text-gray-500">ID del producto: {product.id}</div></div></div>;
}
