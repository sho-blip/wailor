'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-slate-200 bg-white px-2 py-2 lg:hidden">
      <MobileNavItem href="/map" label="Map" active={pathname.startsWith('/map')} />
      <MobileNavItem href="/resources" label="Resources" active={pathname.startsWith('/resources')} />
    </nav>
  );
}

function MobileNavItem({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        'flex flex-col items-center gap-1 rounded-lg px-4 py-1.5 text-xs font-medium transition-colors',
        active ? 'text-blue-800' : 'text-slate-500'
      )}
    >
      <div className={cn('h-1 w-6 rounded-full', active ? 'bg-blue-800' : 'bg-transparent')} />
      {label}
    </Link>
  );
}
