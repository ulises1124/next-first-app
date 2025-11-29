import NavBar from '@/components/navBar/NavBar';

export default function GeneralLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavBar />
      <main className='font-sans dark:bg-yellow-600 border-2 border-yellow-500'>
        <h2 className='text-2xl font-bold text-center p-4'>
          Main Layout general para todas las paginas del root layout - estas son
          las paginas que se encuentran dentro de la carpeta (general) y pasan
          por este layout
        </h2>
        {children}
      </main>
    </>
  );
}
