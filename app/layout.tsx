import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Mi primer pagina en Next.js',
  description: 'Esta es mi primer proyecto en Next.js',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='es'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}

        <footer className='bg-zinc-800 text-white p-4 text-center'>
          <p>Derechos reservados &copy; {new Date().getFullYear()}</p>
        </footer>
      </body>
    </html>
  );
}
// comentario de prueba para ver si se actualiza el commit