'use client';
export default function ProductImage({ src, name }: { src?: string; name: string }) {
  return src ? <img src={src} alt={name} className="w-full h-48 object-contain bg-gray-50 rounded-md mb-4" onError={e => { e.currentTarget.style.display = 'none'; }} /> : null;
}
