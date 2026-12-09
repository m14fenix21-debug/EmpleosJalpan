'use client';

import { RefreshCw } from 'lucide-react';
import { useEffect } from 'react';

export default function Reintentar() {
  // Recarga sola en cuanto vuelve la conexión.
  useEffect(() => {
    const volver = () => location.reload();
    window.addEventListener('online', volver);
    return () => window.removeEventListener('online', volver);
  }, []);
  return (
    <button type="button" onClick={() => location.reload()} className="btn btn-primary mt-8">
      <RefreshCw size={17} />Reintentar
    </button>
  );
}
