import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Paquetes',
  description: 'Esta es la pagina de paquetes',
};

export default function PaquetesPage() {
  return (
    <div className='flex min-h-screen items-center justify-center dark:bg-green-700'>
      <h2 className='text-5xl font-bold'>Pagina de paquetes</h2>
    </div>
  );
}
