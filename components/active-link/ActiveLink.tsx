'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
  path: string;
  name: string;
};

export default function ActiveLink({ path, name }: Props) {
  const pathname = usePathname();

  return (
    <Link
      href={path}
      className={`px-4 hover:text-blue-600 transition-all ${pathname === path ? 'text-blue-600' : 'text-white'}`}
    >
      {name}
    </Link>
  );
}
