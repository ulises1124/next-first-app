import Link from 'next/link';
import { HomeIcon } from '@primer/octicons-react';
import ActiveLink from '@/components/active-link/ActiveLink';

const navItems = [
  {
    path: '/servicios',
    name: 'Servicios',
  },
  {
    path: '/paquetes',
    name: 'Paquetes',
  },
  {
    path: '/contacto',
    name: 'Contacto',
  },
];

export default function NavBar() {
  return (
    <nav className='flex bg-blue-950 p-4 m-4 rounded-lg'>
      <Link href='/' className='flex items-center space-x-2'>
        <HomeIcon size={16} />
        <span>Home</span>
      </Link>

      <div className='flex flex-1 space-x-4'></div>

      {navItems.map(item => (
        <ActiveLink key={item.path} path={item.path} name={item.name} />
      ))}
    </nav>
  );
}
