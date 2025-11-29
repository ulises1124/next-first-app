import Link from 'next/link';

export default function Home() {
  return (
    <main className='min-h-screen flex flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black'>
      <h1 className='text-3xl font-bold'>Hola Ulises</h1>
      <Link href='/servicios'>Servicios</Link>
    </main>
  );
}
