import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Servicios',
  description: 'Esta es la pagina de servicios',
};

export default function ServiciosPage() {
  return (
    <div className='flex min-h-screen items-center justify-center dark:bg-green-700'>
      <h2 className='text-5xl font-bold'>Pagina de servicios</h2>
    </div>
  );
}
