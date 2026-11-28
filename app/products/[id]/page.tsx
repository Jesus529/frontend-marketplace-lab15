import Link from 'next/link';
import {notFound} from 'next/navigation';
import {API_URL} from '@/lib/api';
import {getSession} from '@/lib/session';
import type {Product,ApiResponse} from '@/types/product';
import ProductImage from '@/components/ProductImage';
import Icon from '@/components/Icon';
export default async function ProductDetailPage({params}:{params:Promise<{id:string}>}){
 const {id}=await params;if(!/^\d+$/.test(id))notFound();
 const res=await fetch(`${API_URL}/products/${id}`,{cache:'no-store'});if(res.status===404)notFound();if(!res.ok)throw new Error('No se pudo obtener el producto');
 const data:ApiResponse<Product>=await res.json();const product=data.data;const session=await getSession();
 return <div className="shell detail-page"><nav className="breadcrumbs" aria-label="Ruta de navegación"><Link href="/">Catálogo</Link><Icon name="chevron"/><Link href={`/?category=${product.CategoryId}`}>{product.Category?.nombre||'Productos'}</Link><Icon name="chevron"/><span>{product.nombre}</span></nav><div className="detail-grid"><div className="detail-gallery"><span className="detail-gallery-label">PRODUCTSTORE</span><ProductImage src={product.ImageUrl} name={product.nombre} priority/><p>Imagen referencial del modelo. La presentación puede variar según la configuración.</p></div><div className="detail-info"><span className="category-tag">{product.Category?.nombre||'Tecnología'}</span><h1>{product.nombre}</h1><span className="detail-reference">Referencia del catálogo · #{product.id.toString().padStart(3,'0')}</span><div className="detail-price"><span>Precio del producto</span><strong><small>S/</small> {Number(product.precio).toFixed(2)}</strong></div><div className="detail-description"><h2>Conoce tu próxima elección</h2><p>{product.descripcion||'Consulta los datos disponibles en este catálogo.'}</p></div><div className="detail-facts"><div><Icon name="grid"/><span>Categoría<strong>{product.Category?.nombre||'Sin categoría'}</strong></span></div><div><Icon name="bag"/><span>Moneda<strong>Soles peruanos (S/)</strong></span></div></div><Link href="/#catalogo" className="button button-cyan">Seguir explorando</Link>{session?.role==='ADMIN'&&<Link href="/admin" className="detail-admin"><Icon name="edit"/>Administrar productos</Link>}</div></div></div>;
}
