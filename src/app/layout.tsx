
import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/lib/store';
import { MobileNav } from '@/components/mobile-nav';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'StylePulse - Venta y Donación de Ropa',
  description: 'StylePulse: Tu destino para moda moderna, sostenible y solidaria.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-accent/30 bg-background text-foreground min-h-screen pb-20">
        <AppProvider>
          <div className="mx-auto max-w-md min-h-screen bg-white relative shadow-2xl">
            {children}
            <MobileNav />
          </div>
          <Toaster />
        </AppProvider>
      </body>
    </html>
  );
}
