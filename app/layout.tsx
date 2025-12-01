export const metadata = {
  title: 'Hola ? Bienvenido',
  description: 'Una app m?nima en Next.js desplegada en Vercel.'
};

import './globals.css';
import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="site-header">
          <div className="container">
            <a className="brand" href="/">Agentic</a>
            <nav className="nav">
              <a href="https://vercel.com" target="_blank" rel="noreferrer">Vercel</a>
              <a href="https://nextjs.org" target="_blank" rel="noreferrer">Next.js</a>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <span>? {new Date().getFullYear()} Agentic</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

