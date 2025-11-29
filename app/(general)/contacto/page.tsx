import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Esta es la pagina de contacto',
  keywords: ['contacto', 'formulario', 'contacto', 'contacto'],
};

export default function ContactoPage() {
  return (
    <div className='flex min-h-screen items-center justify-center dark:bg-green-700'>
      <h2 className='text-5xl font-bold'>Pagina de contacto</h2>
    </div>
  );
}
