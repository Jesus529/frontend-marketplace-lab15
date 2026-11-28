import Link from 'next/link';
export default function Forbidden() { return <div className="max-w-4xl mx-auto p-12"><h1 className="text-3xl font-bold mb-4">Acceso restringido</h1><p className="mb-6">La administración de productos está disponible solo para el rol ADMIN.</p><Link href="/" className="primary">Volver al catálogo</Link></div>; }
