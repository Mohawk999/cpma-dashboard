'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Mail, Database, HelpCircle, Briefcase } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Quick Lookup', icon: Search },
  { href: '/email-writer', label: 'Email Writer', icon: Mail },
  { href: '/explorer', label: 'Segment Explorer', icon: Database },
  { href: '/help', label: 'Help', icon: HelpCircle },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-[#0f1117] text-white z-50 flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <Briefcase className="w-8 h-8 text-violet-500" />
          <div>
            <h1 className="text-lg font-bold">CPMA Convention</h1>
            <p className="text-xs text-gray-400">Dashboard</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative ${
                    isActive
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-0 bottom-0 w-1 bg-violet-500 rounded-r" />
                  )}
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-800">
        <p className="text-xs text-gray-500">CPMA Convention 2024</p>
      </div>
    </aside>
  );
}
