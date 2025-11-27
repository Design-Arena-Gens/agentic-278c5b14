"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/trends', label: 'Trend Identification' },
  { href: '/content', label: 'Content Creation' },
  { href: '/clipping', label: 'Video Clipping' },
  { href: '/scheduling', label: 'Scheduling & Uploading' },
  { href: '/optimization', label: 'Viral Optimization' },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <nav className="sidebar" aria-label="Primary">
      <div className="p-4 border-b">
        <span className="text-xl font-bold text-primary">AutoVideo</span>
      </div>
      <ul className="p-3 space-y-1">
        {items.map((item) => {
          const active = pathname?.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`block rounded-md px-3 py-2 focus-visible:ring-2 focus-visible:ring-primary ${
                  active ? 'bg-blue-50 text-primary font-medium' : 'hover:bg-gray-100'
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-auto p-4 text-xs text-gray-500">
        <p>WCAG AA compliant UI</p>
      </div>
    </nav>
  );
}
