'use client';
export default function ErrorPage({ reset }: { reset: () => void }) { return <div className="max-w-4xl mx-auto p-12"><h1 className="text-2xl font-bold mb-4">No pudimos cargar la página</h1><p className="mb-4">Comprueba la conexión con el backend.</p><button className="primary" onClick={reset}>Reintentar</button></div>; }
