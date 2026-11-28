import Link from 'next/link';
import { getSession } from '@/lib/session';
export default async function Navbar() {
  const session = await getSession();
  return <nav className="bg-white border-b border-gray-200"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex justify-between min-h-16 items-center gap-4 flex-wrap py-3"><Link href="/" className="text-xl font-semibold text-gray-900">ProductStore</Link><div className="flex gap-6 items-center"><Link href="/" className="text-gray-600 hover:text-gray-900">Productos</Link>{session?.role === 'ADMIN' && <Link href="/admin">Admin</Link>}{session ? <form action="/api/auth/logout" method="post"><button type="submit" className="text-gray-600">Cerrar sesión</button></form> : <><Link href="/login">Iniciar sesión</Link><Link href="/register">Registrarse</Link></>}</div></div></div></nav>;
}
