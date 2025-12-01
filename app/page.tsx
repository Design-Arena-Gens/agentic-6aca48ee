'use client';

import { useEffect, useState } from 'react';

export default function HomePage() {
  const [now, setNow] = useState<string>('');
  useEffect(() => {
    const update = () =>
      setNow(new Date().toLocaleString('es-ES', { hour12: false }));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero">
      <h1>?Hola! ??</h1>
      <p className="lead">
        Bienvenido a tu nueva app en <strong>Next.js</strong> desplegada en{' '}
        <strong>Vercel</strong>.
      </p>
      <div className="card">
        <div className="card-title">Hora actual (ES)</div>
        <div className="clock">{now}</div>
      </div>
      <div className="cta-row">
        <a className="button primary" href="https://agentic-6aca48ee.vercel.app" target="_blank" rel="noreferrer">
          Abrir producci?n
        </a>
        <a className="button" href="https://nextjs.org/docs" target="_blank" rel="noreferrer">
          Docs de Next.js
        </a>
      </div>
    </section>
  );
}

