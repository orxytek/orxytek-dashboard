'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/leads', label: 'Leads' },
  { href: '/settings', label: 'Settings' },
];

export default function Sidebar(){
  const pathname = usePathname();
  return (
    <aside className="w-60 shrink-0 border-r bg-white/80 backdrop-blur sticky top-0 h-screen hidden md:flex flex-col">
      <div className="px-5 py-6 text-2xl font-semibold">
        <span className="text-orx-orange">Orxy</span><span>tek</span>
      </div>
      <nav className="px-3 space-y-1">
        {items.map(i => (
          <Link key={i.href} href={i.href} className={`block px-4 py-2 rounded-lg transition
            ${pathname===i.href ? 'bg-orx-gray text-orx-dark font-medium' : 'hover:bg-orx-gray/60'}`}>
            {i.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto p-4 text-xs text-gray-500">
        © {new Date().getFullYear()} Orxytek
      </div>
    </aside>
  );
}